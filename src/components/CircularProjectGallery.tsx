import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import {
  Camera,
  Mesh,
  Plane,
  Program,
  Renderer,
  Texture,
  Transform,
  type OGLRenderingContext,
} from 'ogl';
import type { Language } from '../types/portfolio';
import { useIsDark } from '../hooks/useIsDark';

export interface GallerySlideItem {
  id: string;
  projectId: string;
  image: string;
  title: string;
  subtitle: string;
  category: string;
}

interface CircularProjectGalleryProps {
  items: readonly GallerySlideItem[];
  currentLang?: Language;
  onSelectProject?: (projectId: string) => void;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function drawTextCanvas(
  text: string,
  fontSize: number,
  fontFamily: string,
  color: string
): { canvas: HTMLCanvasElement; width: number; height: number } {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const fontSpec = `700 ${fontSize}px ${fontFamily}`;
  if (!ctx) {
    canvas.width = 240;
    canvas.height = Math.ceil(fontSize * 1.5);
    return { canvas, width: 240, height: canvas.height };
  }

  ctx.font = fontSpec;
  const metrics = ctx.measureText(text);
  const textWidth = Math.ceil(metrics.width);
  const textHeight = Math.ceil(fontSize * 1.45);

  canvas.width = Math.max(textWidth + 36, 120);
  canvas.height = Math.max(textHeight + 12, 54);

  ctx.font = fontSpec;
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  return { canvas, width: canvas.width, height: canvas.height };
}

interface ScreenSize {
  width: number;
  height: number;
}

interface ViewportSize {
  width: number;
  height: number;
}

interface ScrollState {
  ease: number;
  current: number;
  target: number;
  last: number;
  position: number;
}

class SlideTitle {
  mesh: Mesh;
  texture: Texture;
  aspect: number;
  text: string;
  fontSize: number;
  fontFamily: string;

  constructor(params: {
    gl: OGLRenderingContext;
    plane: Mesh;
    text: string;
    textColor: string;
    fontSize: number;
    fontFamily: string;
  }) {
    const { gl, plane, text, textColor, fontSize, fontFamily } = params;
    this.text = text;
    this.fontSize = fontSize;
    this.fontFamily = fontFamily;

    const { canvas, width, height } = drawTextCanvas(text, fontSize, fontFamily, textColor);
    this.aspect = width / Math.max(height, 1);
    this.texture = new Texture(gl, { generateMipmaps: false });
    this.texture.image = canvas;

    const geometry = new Plane(gl);
    const program = new Program(gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.06) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: this.texture } },
      transparent: true,
    });

    this.mesh = new Mesh(gl, { geometry, program });
    this.mesh.setParent(plane);
    this.syncLayout(plane);
  }

  setColor(textColor: string, plane: Mesh) {
    const { canvas, width, height } = drawTextCanvas(
      this.text,
      this.fontSize,
      this.fontFamily,
      textColor
    );
    this.aspect = width / Math.max(height, 1);
    this.texture.image = canvas;
    this.texture.needsUpdate = true;
    this.syncLayout(plane);
  }

  // Plane child coordinates span [-0.5, +0.5], scaled by plane.scale.x / plane.scale.y
  syncLayout(plane: Mesh) {
    const localHeight = 0.135;
    const worldHeight = localHeight * plane.scale.y;
    const worldWidth = worldHeight * this.aspect;
    const localWidth = worldWidth / Math.max(plane.scale.x, 0.001);
    this.mesh.scale.set(localWidth, localHeight, 1);
    this.mesh.position.set(0, -0.5 - localHeight * 0.5 - 0.07, 0.02);
  }
}

class GalleryMedia {
  gl: OGLRenderingContext;
  geometry: Plane;
  scene: Transform;
  screen: ScreenSize;
  viewport: ViewportSize;
  bend: number;
  borderRadius: number;
  text: string;
  textColor: string;
  font: string;
  index: number;
  length: number;
  program!: Program;
  plane!: Mesh;
  title!: SlideTitle;
  widthTotal = 0;
  width = 0;
  x = 0;
  padding = 1.65;
  speed = 0;

  constructor(params: {
    geometry: Plane;
    gl: OGLRenderingContext;
    image: string;
    index: number;
    length: number;
    scene: Transform;
    screen: ScreenSize;
    text: string;
    viewport: ViewportSize;
    bend: number;
    textColor: string;
    borderRadius: number;
    font: string;
    isDark: boolean;
  }) {
    this.geometry = params.geometry;
    this.gl = params.gl;
    this.scene = params.scene;
    this.screen = params.screen;
    this.viewport = params.viewport;
    this.bend = params.bend;
    this.borderRadius = params.borderRadius;
    this.text = params.text;
    this.textColor = params.textColor;
    this.font = params.font;
    this.index = params.index;
    this.length = params.length;

    this.createShader(params.image, params.isDark);
    this.createMesh();
    this.onResize();
    this.title = new SlideTitle({
      gl: this.gl,
      plane: this.plane,
      text: this.text,
      textColor: this.textColor,
      fontSize: 44,
      fontFamily: this.font,
    });
  }

  private createShader(imageSrc: string, isDark: boolean) {
    const texture = new Texture(this.gl, { generateMipmaps: true });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        uniform float uMotion;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float waveAmp = (0.055 + clamp(abs(uSpeed), 0.0, 2.2) * 0.45) * uMotion;
          p.z = (sin(p.x * 3.8 + uTime) * 1.35 + cos(p.y * 2.2 + uTime) * 1.15) * waveAmp;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        uniform float uDark;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.62
          );
          vec4 texColor = texture2D(tMap, uv);

          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.0028;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);

          float borderBand = smoothstep(-0.009, -0.003, d) * (1.0 - smoothstep(-0.002, 0.002, d));
          vec3 rimColor = mix(vec3(0.08, 0.07, 0.06), vec3(0.96, 0.94, 0.92), uDark);
          vec3 finalColor = mix(texColor.rgb, rimColor, borderBand * mix(0.24, 0.22, uDark));

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [1, 1] },
        uImageSizes: { value: [16, 10] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uMotion: { value: 1 },
        uBorderRadius: { value: this.borderRadius },
        uDark: { value: isDark ? 1 : 0 },
      },
      transparent: true,
    });

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [
        img.naturalWidth || 1280,
        img.naturalHeight || 800,
      ];
    };
    img.src = imageSrc;
  }

  private createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program,
    });
    this.plane.setParent(this.scene);
  }

  setTheme(isDark: boolean) {
    this.program.uniforms.uDark.value = isDark ? 1 : 0;
    const nextColor = isDark ? '#F4F1EA' : '#141210';
    this.textColor = nextColor;
    if (this.title) {
      this.title.setColor(nextColor, this.plane);
    }
  }

  update(scroll: ScrollState, reducedMotion: boolean) {
    // Symmetric modular wrap so both left and right flanks are populated from frame 0
    const halfTotal = this.widthTotal / 2;
    let wrappedX = ((this.x - scroll.current + halfTotal) % this.widthTotal + this.widthTotal) % this.widthTotal - halfTotal;
    if (!Number.isFinite(wrappedX)) wrappedX = 0;
    this.plane.position.x = wrappedX;

    const x = wrappedX;
    const H = this.viewport.width / 2;

    if (this.bend === 0) {
      this.plane.position.y = 0.45;
      this.plane.rotation.z = 0;
    } else {
      const bAbs = Math.abs(this.bend);
      const R = (H * H + bAbs * bAbs) / (2 * bAbs);
      const effectiveX = Math.min(Math.abs(x), H);
      const arc = R - Math.sqrt(Math.max(0, R * R - effectiveX * effectiveX));

      if (this.bend > 0) {
        this.plane.position.y = -arc + 0.58;
        this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
      } else {
        this.plane.position.y = arc - 0.58;
        this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
      }
    }

    this.speed = scroll.current - scroll.last;
    this.program.uniforms.uMotion.value = reducedMotion ? 0 : 1;
    if (!reducedMotion) {
      this.program.uniforms.uTime.value += 0.032;
    }
    this.program.uniforms.uSpeed.value = this.speed;
  }

  onResize(sizes?: { screen?: ScreenSize; viewport?: ViewportSize }) {
    if (sizes?.screen) this.screen = sizes.screen;
    if (sizes?.viewport) this.viewport = sizes.viewport;

    const isNarrow = this.screen.width < 640;
    const scaleBase = this.screen.height / 1080;
    const cardHeightPx = isNarrow ? 470 * scaleBase : 570 * scaleBase;
    const cardWidthPx = cardHeightPx * (isNarrow ? 1.32 : 1.48);

    this.plane.scale.y = (this.viewport.height * cardHeightPx) / Math.max(this.screen.height, 1);
    this.plane.scale.x = (this.viewport.width * cardWidthPx) / Math.max(this.screen.width, 1);
    this.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];

    this.padding = isNarrow ? 1.15 : 1.7;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;

    if (this.title) {
      this.title.syncLayout(this.plane);
    }
  }
}

interface GalleryController {
  stepBy: (deltaSlides: number) => void;
  setTheme: (isDark: boolean) => void;
}

export const CircularProjectGallery: React.FC<CircularProjectGalleryProps> = ({
  items,
  currentLang = 'id',
  onSelectProject,
}) => {
  const isId = currentLang === 'id';
  const isDark = useIsDark();
  const isDarkRef = useRef(isDark);
  const stageRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<GalleryController | null>(null);
  const selectCallbackRef = useRef(onSelectProject);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    selectCallbackRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    isDarkRef.current = isDark;
    controllerRef.current?.setTheme(isDark);
  }, [isDark]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container || items.length === 0) return;

    let renderer: Renderer;
    let gl: OGLRenderingContext;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.75),
      });
      gl = renderer.gl;
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.display = 'block';
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(gl.canvas);

    const camera = new Camera(gl);
    camera.fov = 45;
    camera.position.z = 20;

    const scene = new Transform();
    const planeGeometry = new Plane(gl, {
      heightSegments: 36,
      widthSegments: 64,
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let screen: ScreenSize = {
      width: container.clientWidth || 960,
      height: container.clientHeight || 460,
    };

    const computeViewport = (s: ScreenSize): ViewportSize => {
      renderer.setSize(s.width, s.height);
      camera.perspective({ aspect: s.width / Math.max(s.height, 1) });
      const fov = (camera.fov * Math.PI) / 180;
      const height = 2 * Math.tan(fov / 2) * camera.position.z;
      return { width: height * camera.aspect, height };
    };

    let viewport = computeViewport(screen);

    const initialDark = isDarkRef.current;
    const textColor = initialDark ? '#F4F1EA' : '#141210';
    const font = '"Space Grotesk", "Plus Jakarta Sans", sans-serif';

    const medias = items.map(
      (item, idx) =>
        new GalleryMedia({
          geometry: planeGeometry,
          gl,
          image: item.image,
          index: idx,
          length: items.length,
          scene,
          screen,
          text: item.title,
          viewport,
          bend: 2.25,
          textColor,
          borderRadius: 0.06,
          font,
          isDark: initialDark,
        })
    );

    const initialOffset = (medias[0]?.width ?? 0) * activeIndexRef.current;
    const scroll: ScrollState = {
      ease: 0.065,
      current: initialOffset,
      target: initialOffset,
      last: initialOffset,
      position: initialOffset,
    };

    let rafId = 0;
    let isVisible = true;
    let isHovering = false;
    let isDown = false;
    let startX = 0;
    let startY = 0;
    let dragDistance = 0;
    let lockedHorizontal: boolean | null = null;
    let snapTimeout: number | undefined;
    let lastReportedIndex = activeIndexRef.current;
    let lastInteractionAt = performance.now();

    const snapToNearest = () => {
      if (!medias[0]) return;
      const width = medias[0].width;
      const itemIdx = Math.round(scroll.target / width);
      scroll.target = itemIdx * width;
    };

    const scheduleSnap = () => {
      if (snapTimeout !== undefined) window.clearTimeout(snapTimeout);
      snapTimeout = window.setTimeout(snapToNearest, 180);
    };

    const getCenteredIndex = (): number => {
      if (!medias[0]) return 0;
      const raw = Math.round(scroll.current / medias[0].width);
      return ((raw % items.length) + items.length) % items.length;
    };

    const updateLoop = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      if (!prefersReducedMotion && !isDown && !isHovering && now - lastInteractionAt > 2400) {
        scroll.target += 0.0085;
      }

      scroll.current = lerp(scroll.current, scroll.target, scroll.ease);

      for (const media of medias) {
        media.update(scroll, prefersReducedMotion);
      }

      renderer.render({ scene, camera });
      scroll.last = scroll.current;

      const centered = getCenteredIndex();
      if (centered !== lastReportedIndex) {
        lastReportedIndex = centered;
        activeIndexRef.current = centered;
        setActiveIndex(centered);
      }

      rafId = window.requestAnimationFrame(updateLoop);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(updateLoop);
      }
    };

    const onResize = () => {
      const prevWidth = medias[0]?.width || 1;
      const currentRatio = scroll.current / prevWidth;
      const targetRatio = scroll.target / prevWidth;

      screen = {
        width: container.clientWidth || 960,
        height: container.clientHeight || 460,
      };
      viewport = computeViewport(screen);
      for (const media of medias) {
        media.onResize({ screen, viewport });
      }

      const nextWidth = medias[0]?.width || 1;
      scroll.current = currentRatio * nextWidth;
      scroll.target = targetRatio * nextWidth;
      scroll.last = scroll.current;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDown = true;
      lockedHorizontal = e.pointerType === 'mouse' ? true : null;
      scroll.position = scroll.current;
      startX = e.clientX;
      startY = e.clientY;
      dragDistance = 0;
      lastInteractionAt = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = startX - e.clientX;
      const dy = startY - e.clientY;
      dragDistance = Math.max(dragDistance, Math.hypot(dx, dy));

      if (lockedHorizontal === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        lockedHorizontal = Math.abs(dx) >= Math.abs(dy);
      }
      if (!lockedHorizontal) return;

      scroll.target = scroll.position + dx * 0.036;
      lastInteractionAt = performance.now();
    };

    const onPointerUp = () => {
      if (!isDown) return;
      const wasTap = dragDistance < 7;
      isDown = false;
      lockedHorizontal = null;
      lastInteractionAt = performance.now();

      if (wasTap) {
        const currentSlide = items[getCenteredIndex()];
        if (currentSlide && selectCallbackRef.current) {
          selectCallbackRef.current(currentSlide.projectId);
        }
      } else {
        snapToNearest();
      }
    };

    const onWheel = (e: WheelEvent) => {
      const isHorizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalIntent) return;
      e.preventDefault();
      const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      scroll.target += rawDelta * 0.015;
      lastInteractionAt = performance.now();
      scheduleSnap();
    };

    const onMouseEnter = () => {
      isHovering = true;
    };

    const onMouseLeave = () => {
      isHovering = false;
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        startLoop();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.04 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('mouseenter', onMouseEnter);
    container.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    controllerRef.current = {
      stepBy: (deltaSlides: number) => {
        if (!medias[0]) return;
        const width = medias[0].width;
        const currentNearest = Math.round(scroll.target / width);
        scroll.target = (currentNearest + deltaSlides) * width;
        lastInteractionAt = performance.now();
        startLoop();
      },
      setTheme: (nextDark: boolean) => {
        for (const media of medias) {
          media.setTheme(nextDark);
        }
        renderer.render({ scene, camera });
      },
    };

    startLoop();

    return () => {
      controllerRef.current = null;
      if (snapTimeout !== undefined) window.clearTimeout(snapTimeout);
      if (rafId) window.cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [items]);

  const activeSlide = items[activeIndex % items.length] || items[0];

  if (webglFailed) {
    return (
      <div className="mb-14 rounded-3xl border border-neutral-200 dark:border-white/15 bg-white/80 dark:bg-ink-panel p-5 sm:p-6">
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
          {items.map((slide) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectProject?.(slide.projectId)}
              className="group relative shrink-0 w-[280px] sm:w-[360px] aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/15 bg-ink-deep text-left snap-center cursor-pointer"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute bottom-3 left-3.5 right-3.5 font-display text-sm font-bold text-white truncate">
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative mb-14 sm:mb-20 rounded-[32px] border border-neutral-200 dark:border-white/15 bg-white/80 dark:bg-ink-panel overflow-hidden transition-colors">
      {/* Subtle warm editorial glow behind the curved 3D arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-56 max-w-2xl rounded-full bg-amber-600/10 dark:bg-amber-500/10 blur-[90px]"
      />

      {/* Top Stage Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 pt-5 pb-2 border-b border-neutral-200/70 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-3 w-0.5 rounded-full bg-amber-600 dark:bg-amber-500" />
          <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] text-neutral-700 dark:text-bone">
            {isId ? 'Galeri Arsip 3D Interaktif' : 'Interactive 3D Archive Stage'}
          </span>
          <span className="font-mono text-[10.5px] font-bold text-amber-600 dark:text-amber-500">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] font-sans text-neutral-600 dark:text-neutral-400">
          <MoveHorizontal className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
          <span>
            {isId ? 'Geser horizontal atau klik layar untuk lihat detail' : 'Drag horizontally or tap center frame to inspect'}
          </span>
        </div>
      </div>

      {/* Curved WebGL Stage */}
      <div className="relative h-[340px] sm:h-[420px] lg:h-[460px] w-full">
        {/* Soft horizontal edge vignettes matching canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-white/90 dark:from-ink-panel to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-white/90 dark:from-ink-panel to-transparent"
        />

        <div
          ref={stageRef}
          role="region"
          aria-label={isId ? 'Galeri 3D melengkung tangkapan layar proyek' : 'Curved 3D project screenshot gallery'}
          className="h-full w-full touch-pan-y select-none cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Live Active Frame Readout + Accessible Prev/Next Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 border-t border-neutral-200/80 dark:border-white/10 bg-neutral-50/70 dark:bg-ink-inset/70">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-600/10 dark:bg-amber-500/15 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">
              {activeSlide.category}
            </span>
            <h3 className="font-display font-bold text-sm sm:text-base text-[#141210] dark:text-[#F4F1EA] truncate">
              {activeSlide.title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 truncate">
            {activeSlide.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => controllerRef.current?.stepBy(-1)}
            aria-label={isId ? 'Layar proyek sebelumnya' : 'Previous project frame'}
            className="w-10 h-10 rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised text-[#141210] dark:text-[#F4F1EA] hover:border-black dark:hover:border-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => controllerRef.current?.stepBy(1)}
            aria-label={isId ? 'Layar proyek berikutnya' : 'Next project frame'}
            className="w-10 h-10 rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-ink-raised text-[#141210] dark:text-[#F4F1EA] hover:border-black dark:hover:border-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectProject?.(activeSlide.projectId)}
            className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full bg-black text-white dark:bg-white dark:text-black font-sans text-[11px] font-semibold uppercase tracking-[0.08em] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>{isId ? 'Lihat Detail' : 'Inspect Case'}</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CircularProjectGallery;

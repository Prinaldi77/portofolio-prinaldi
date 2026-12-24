import React, { useEffect, useRef, useState } from 'react';
import { useIsDark } from '../hooks/useIsDark';

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dark;
uniform vec2 u_pointer;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);

  // Subtle pointer drift without jitter
  vec2 drift = (u_pointer - 0.5) * 0.14;
  vec2 st = (uv - 0.5) * vec2(aspect, 1.0) + drift * 0.35;

  float t = u_time * 0.075;

  // Domain-warped organic smoke plumes
  vec2 q = vec2(
    fbm(st * 1.15 + vec2(t * 0.8, -t * 0.45)),
    fbm(st * 1.15 + vec2(-t * 0.55 + 4.3, t * 0.65 + 1.8))
  );

  vec2 r = vec2(
    fbm(st * 1.45 + 1.85 * q + vec2(1.7 - t * 0.4, 9.2 + t * 0.3)),
    fbm(st * 1.45 + 1.85 * q + vec2(8.3 + t * 0.35, 2.8 - t * 0.5))
  );

  float flow = fbm(st * 1.25 + 1.65 * r);

  // Asymmetric directional anchors so center headline stays razor-legible
  float leftSweep = smoothstep(0.95, 0.05, length((uv - vec2(0.14, 0.38)) * vec2(1.15, 0.85)));
  float rightWarmth = smoothstep(0.95, 0.08, length((uv - vec2(0.88, 0.22)) * vec2(1.05, 1.1)));
  float topMist = smoothstep(0.75, 0.0, length((uv - vec2(0.22, 0.88)) * vec2(1.0, 1.3)));

  // Soft clearing around the focal typography zone
  float centerQuiet = smoothstep(0.15, 0.62, length((uv - vec2(0.5, 0.52)) * vec2(0.95, 1.15)));

  float smokeMask = clamp(flow * 0.85 + topMist * 0.35, 0.0, 1.0);
  float emberMask = clamp(
    smoothstep(0.36, 0.86, flow + leftSweep * 0.42 + rightWarmth * 0.24 - 0.12) *
      (0.38 + 0.62 * centerQuiet),
    0.0,
    1.0
  );

  // Dark theme: Warm Ink (#0B0A09) + charcoal umber + muted burnt amber
  vec3 darkBase = vec3(0.043, 0.039, 0.035);
  vec3 darkSmoke = vec3(0.135, 0.114, 0.098);
  vec3 darkEmber = vec3(0.68, 0.24, 0.08);
  vec3 darkHighlight = vec3(0.98, 0.38, 0.15);

  vec3 darkColor = mix(darkBase, darkSmoke, smoothstep(0.25, 0.82, smokeMask) * 0.85);
  darkColor = mix(darkColor, darkEmber, emberMask * 0.44);
  darkColor += darkHighlight * pow(emberMask, 2.6) * leftSweep * 0.16;

  // Light theme: Warm Paper (#F7F5F0) + stone mist + sunlit terracotta wash
  vec3 lightBase = vec3(0.969, 0.961, 0.941);
  vec3 lightSmoke = vec3(0.878, 0.847, 0.808);
  vec3 lightEmber = vec3(0.89, 0.52, 0.33);
  vec3 lightAccent = vec3(0.82, 0.35, 0.16);

  vec3 lightColor = mix(lightBase, lightSmoke, smoothstep(0.28, 0.82, smokeMask) * 0.72);
  lightColor = mix(lightColor, lightEmber, emberMask * 0.42);
  lightColor = mix(lightColor, lightAccent, pow(emberMask, 2.3) * leftSweep * 0.24);

  vec3 color = mix(lightColor, darkColor, u_dark);

  // Smooth fade at very bottom edge into canvas background
  float bottomFade = smoothstep(0.0, 0.14, uv.y);
  vec3 edgeTarget = mix(lightBase, darkBase, u_dark);
  color = mix(edgeTarget, color, bottomFade);

  // Tactile photographic film grain (static-anchored + tiny micro-shimmer)
  vec2 grainCoord = floor(gl_FragCoord.xy);
  float grain = hash21(grainCoord + fract(u_time * 0.15) * 19.0) - 0.5;
  float grainStrength = mix(0.042, 0.052, u_dark);
  color += grain * grainStrength;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const compileShader = (
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export const HeroAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = useIsDark();
  const isDarkRef = useRef(isDark);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: true,
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const darkLoc = gl.getUniformLocation(program, 'u_dark');
    const pointerLoc = gl.getUniformLocation(program, 'u_pointer');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let darkMix = isDarkRef.current ? 1 : 0;
    let targetX = 0.5;
    let targetY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;
    let startTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : window.innerWidth;
      const height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.floor(width * dpr));
      const nextH = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        gl.viewport(0, 0, nextW, nextH);
      }
    };

    const drawFrame = (timeSeconds: number) => {
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, timeSeconds);
      gl.uniform1f(darkLoc, darkMix);
      gl.uniform2f(pointerLoc, currentX, currentY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      const targetDark = isDarkRef.current ? 1 : 0;
      darkMix += (targetDark - darkMix) * 0.08;
      if (Math.abs(targetDark - darkMix) < 0.002) {
        darkMix = targetDark;
      }

      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;

      if (!prefersReducedMotion) {
        elapsed = (now - startTime) * 0.001;
      }

      drawFrame(elapsed);

      if (prefersReducedMotion && darkMix === targetDark) {
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        startTime = performance.now() - elapsed * 1000;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      targetX = Math.min(1, Math.max(0, e.clientX / Math.max(window.innerWidth, 1)));
      targetY = 1 - Math.min(1, Math.max(0, e.clientY / Math.max(window.innerHeight, 1)));
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        startLoop();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const themeObserver = new MutationObserver(() => {
      startLoop();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    resize();
    drawFrame(0);
    if (!prefersReducedMotion) {
      startLoop();
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-1/3 h-[520px] w-[520px] rounded-full bg-amber-600/20 dark:bg-amber-500/15 blur-[120px]" />
        <div className="absolute -right-24 top-12 h-[420px] w-[420px] rounded-full bg-neutral-400/25 dark:bg-amber-900/20 blur-[110px]" />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
};

export default HeroAtmosphere;

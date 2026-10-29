import Particles from '../Particles';
import useIsDark from '../../hooks/useIsDark';
import useMediaQuery from '../../hooks/useMediaQuery';

const NODE_TINTS = ['#FAFAFA', '#A3A3A3'];

export const ParticleField = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isDark = useIsDark();

  if (!isDesktop) return null;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <Particles
        particleColors={NODE_TINTS}
        particleCount={120}
        particleSpread={10}
        particleBaseSize={54}
        sizeRandomness={0.6}
        cameraDistance={20}
        speed={0}
        twinkle={0}
        glow={0.3}
        drift="none"
        disableRotation
        intro={false}
        connections
        connectionDistance={132}
        clickBurst={false}
        moveParticlesOnHover
        hoverEffect="parallax"
        particleHoverFactor={1.2}
        opacity={isDark ? 0.5 : 0.34}
        lightMode={!isDark}
      />
    </div>
  );
};

export default ParticleField;

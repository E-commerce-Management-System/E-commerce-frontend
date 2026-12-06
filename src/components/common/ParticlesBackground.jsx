import { useMemo } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

// Defined once at module scope so the reference is stable across
// every mount — ParticlesProvider requires a stable `init` callback.
async function initEngine(engine) {
  await loadSlim(engine);
}

export default function ParticlesBackground({ className = '' }) {
  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      particles: {
        number: { value: 60, density: { enable: true, area: 900 } },
        color: { value: '#94a3b8' },
        opacity: { value: { min: 0.2, max: 0.55 } },
        size: { value: { min: 1, max: 3 } },
        links: {
          enable: true,
          color: '#94a3b8',
          distance: 130,
          opacity: 0.2,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          outModes: { default: 'out' },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          resize: { enable: true },
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.3 } },
        },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        id="auth-particles"
        className={`absolute inset-0 ${className}`}
        options={options}
      />
    </ParticlesProvider>
  );
}
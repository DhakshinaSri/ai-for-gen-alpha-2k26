import Particles from "@tsparticles/react";

export default function BackgroundParticles() {
  return (
    <Particles
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 40 },
          color: { value: "#8b5cf6" }, // purple theme
          size: { value: 2 },
          move: {
            enable: true,
            speed: 1,
          },
          opacity: { value: 0.5 },
        },
      }}
      className="absolute inset-0 z-0"
    />
  );
}
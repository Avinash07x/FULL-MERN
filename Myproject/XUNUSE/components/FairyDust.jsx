import React, { useState, useEffect } from "react";

const FairyDust = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newParticle = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 1000 + 500,
        color: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3"][
          Math.floor(Math.random() * 4)
        ],
      };

      setParticles((prev) => [...prev.slice(-20), newParticle]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, newParticle.duration);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-ping"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            animation: `ping ${particle.duration}ms cubic-bezier(0, 0, 0.2, 1)`,
          }}
        />
      ))}
    </div>
  );
};

export default FairyDust;

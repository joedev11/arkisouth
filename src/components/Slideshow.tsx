"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
    alt: "Minimalist interior",
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80",
    alt: "Architectural space",
  },
  {
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1600&q=80",
    alt: "Minimal architecture",
  },
  {
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=80",
    alt: "White interior",
  },
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
    alt: "Clean space",
  },
];

export default function Slideshow() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  const next = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setVisible(true);
    }, 600);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const goTo = (index: number) => {
    if (index === current) return;
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, 600);
  };

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Current slide */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        <Image
          src={slides[current].src}
          alt={slides[current].alt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          zIndex: 10,
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            style={{
              width: index === current ? "16px" : "4px",
              height: "4px",
              borderRadius: "2px",
              backgroundColor: "rgba(255,255,255,0.8)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "width 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

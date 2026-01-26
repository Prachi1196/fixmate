import { useEffect, useState } from "react";

const AnimatedBackground = () => {
  const [supportsAnimation, setSupportsAnimation] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    // Check for animation support (basic check)
    const testEl = document.createElement("div");
    setSupportsAnimation("animation" in testEl.style);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const shouldAnimate = supportsAnimation && !prefersReducedMotion;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient layer - static */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-background via-[hsl(225,30%,10%)] to-[hsl(260,25%,12%)]"
        aria-hidden="true"
      />

      {/* Animated fabric layers */}
      {shouldAnimate ? (
        <>
          {/* Layer 1 - Deepest, slowest movement */}
          <div 
            className="absolute inset-0 opacity-30 animate-fabric-slow"
            style={{
              background: `
                radial-gradient(ellipse 80% 50% at 20% 30%, hsl(245, 75%, 20%) 0%, transparent 50%),
                radial-gradient(ellipse 60% 40% at 80% 70%, hsl(260, 70%, 18%) 0%, transparent 45%)
              `,
            }}
            aria-hidden="true"
          />

          {/* Layer 2 - Mid depth, medium speed */}
          <div 
            className="absolute inset-0 opacity-20 animate-fabric-medium"
            style={{
              background: `
                radial-gradient(ellipse 70% 60% at 60% 20%, hsl(225, 85%, 22%) 0%, transparent 55%),
                radial-gradient(ellipse 50% 45% at 30% 80%, hsl(245, 75%, 25%) 0%, transparent 50%)
              `,
            }}
            aria-hidden="true"
          />

          {/* Layer 3 - Front, subtle shimmer */}
          <div 
            className="absolute inset-0 opacity-10 animate-fabric-shimmer"
            style={{
              background: `
                radial-gradient(ellipse 40% 30% at 50% 50%, hsl(260, 70%, 30%) 0%, transparent 60%)
              `,
            }}
            aria-hidden="true"
          />

          {/* Soft wave overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03] animate-wave-drift"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 100px,
                  hsl(245, 75%, 40%) 100px,
                  hsl(245, 75%, 40%) 102px
                )
              `,
              backgroundSize: "200% 200%",
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        /* Static fallback for reduced motion or unsupported devices */
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 20% 30%, hsl(245, 75%, 18%) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 80% 70%, hsl(260, 70%, 15%) 0%, transparent 45%),
              radial-gradient(ellipse 70% 60% at 60% 20%, hsl(225, 85%, 18%) 0%, transparent 55%)
            `,
            opacity: 0.4,
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle vignette for depth */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, hsl(225, 30%, 8%) 100%)`,
          opacity: 0.4,
        }}
        aria-hidden="true"
      />
    </div>
  );
};

export default AnimatedBackground;

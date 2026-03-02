import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImage from "@/assets/car-top-view.png";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "58%", label: "Increase in pick up point use" },
  { value: "23%", label: "Decreased in customer phone calls" },
  { value: "27%", label: "Increase in pick up point use" },
  { value: "40%", label: "Decreased in customer phone calls" },
];

const headline = "WELCOME ITZFIZZ";

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline staggered reveal
      const chars = headlineRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.fromTo(
          chars,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.04,
            ease: "power3.out",
            delay: 0.3,
          }
        );
      }

      // Stats staggered reveal
      const statEls = statsRef.current?.querySelectorAll(".stat-item");
      if (statEls) {
        gsap.fromTo(
          statEls,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            delay: 1,
          }
        );
      }

      // Scroll-based car animation
      if (carRef.current && sectionRef.current) {
        gsap.fromTo(
          carRef.current,
          { x: "-15%" },
          {
            x: "calc(100vw - 100%)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
              pin: true,
              anticipatePin: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-background">
      {/* Headline */}
      <div className="flex flex-col items-center justify-center pt-[12vh]">
        <h1
          ref={headlineRef}
          className="headline-spaced text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground select-none"
        >
          {headline.split("").map((char, i) => (
            <span key={i} className="char inline-block" style={{ opacity: 0 }}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
      </div>

      {/* Stats */}
      <div
        ref={statsRef}
        className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 px-6 md:grid-cols-4 md:gap-8"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="stat-item flex flex-col items-center text-center"
            style={{ opacity: 0 }}
          >
            <span className="stat-number text-3xl md:text-4xl lg:text-5xl">
              {stat.value}
            </span>
            <span className="mt-2 text-sm text-muted-foreground leading-tight">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Road + Car */}
      <div className="absolute bottom-[15%] left-0 w-full">
        {/* Road strip */}
        <div className="road-strip relative h-[160px] w-full flex items-center">
          {/* Dashed center line */}
          <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex gap-4 px-4">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="h-[3px] w-12 flex-shrink-0 bg-road-line opacity-40"
              />
            ))}
          </div>

          {/* Car */}
          <img
            ref={carRef}
            src={carImage}
            alt="McLaren 720S top view"
            className="relative z-10 h-[140px] w-auto"
            style={{ transform: "translateX(-15%)" }}
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

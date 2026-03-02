import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImage from "@/assets/car-top-view.png";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { id: "box1", value: "58%", label: "Increase in pick up point use", position: "top-[5%] right-[30%]" },
  { id: "box2", value: "23%", label: "Decreased in customer phone calls", position: "bottom-[5%] right-[35%]" },
  { id: "box3", value: "27%", label: "Increase in pick up point use", position: "top-[5%] right-[10%]" },
  { id: "box4", value: "40%", label: "Decreased in customer phone calls", position: "bottom-[5%] right-[12.5%]" },
];

const headline = "WELCOME ITZFIZZ";

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const car = carRef.current;
      const trail = trailRef.current;
      if (!track || !car || !trail) return;

      const letters = track.querySelectorAll(".value-letter");
      const boxes = track.querySelectorAll(".text-box");

      // Main scroll-driven timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.5,
          pin: track,
          anticipatePin: 1,
        },
      });

      // Car moves from left to right across the viewport
      tl.to(car, {
        x: () => window.innerWidth - car.offsetWidth - 20,
        ease: "none",
        duration: 1,
      }, 0);

      // Trail (green bar) grows behind the car
      tl.to(trail, {
        width: () => window.innerWidth,
        ease: "none",
        duration: 1,
      }, 0);

      // Letters fade in staggered during first half of scroll
      letters.forEach((letter, i) => {
        tl.to(letter, {
          opacity: 1,
          duration: 0.03,
        }, i * 0.03);
      });

      // Stat boxes fade in during second half of scroll
      boxes.forEach((box, i) => {
        tl.to(box, {
          opacity: 1,
          duration: 0.15,
        }, 0.4 + i * 0.1);
      });

      // Invalidate on resize so positions recalculate
      ScrollTrigger.addEventListener("refreshInit", () => {
        gsap.set(car, { x: 0 });
        gsap.set(trail, { width: 75 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full overflow-hidden bg-background">
      {/* Track — this gets pinned */}
      <div ref={trackRef} className="relative h-screen w-full overflow-hidden">
        {/* Road */}
        <div className="absolute left-0 w-full road-strip flex items-center" style={{ top: "40%", height: "200px" }}>
          {/* Green trail */}
          <div
            ref={trailRef}
            className="absolute left-0 top-0 h-full z-[1]"
            style={{ width: 75, backgroundColor: "hsl(var(--accent))" }}
          />

          {/* Car */}
          <img
            ref={carRef}
            src={carImage}
            alt="McLaren 720S top view"
            className="relative z-10 h-[180px] w-auto"
          />

          {/* Headline text on the road */}
          <div className="value-add absolute top-[30%] left-0 w-full flex justify-center gap-1 z-[5] pointer-events-none">
            {headline.split("").map((char, i) => (
              <span
                key={i}
                className="value-letter text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold headline-spaced text-foreground select-none"
                style={{ opacity: 0 }}
              >
                {char === " " ? "\u00A0\u00A0" : char}
              </span>
            ))}
          </div>
        </div>

        {/* Stat boxes — positioned absolutely around the track */}
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`text-box absolute ${stat.position} max-w-[200px] text-sm text-foreground`}
            style={{ opacity: 0 }}
          >
            <span className="stat-number text-2xl md:text-3xl font-bold block">{stat.value}</span>
            <span className="text-muted-foreground leading-tight">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;

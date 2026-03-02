import HeroSection from "@/components/HeroSection";

const Index = () => {
  return (
    <main>
      <HeroSection />
      {/* Extra scroll space for the scroll-triggered animation */}
      <section className="h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-lg font-display headline-spaced">
          SCROLL UP TO REPLAY
        </p>
      </section>
    </main>
  );
};

export default Index;

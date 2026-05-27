import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gym-hero.jpg"
          alt="Kuldeep Singh Life Fitness Gym Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-accent text-accent"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">4.9</span>
            <span className="text-sm text-muted-foreground">(391 Reviews)</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6 text-balance">
            Transform Your Body,{" "}
            <span className="text-accent">Elevate Your Life</span>
          </h1>

          <p className="text-lg text-background/80 leading-relaxed mb-8 max-w-xl">
            Experience premium fitness at Bikramganj&apos;s most trusted gym. Modern equipment, 
            expert trainers, and a welcoming environment for everyone.
          </p>

          {/* Info Tags */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 text-background/70">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Sasaram Rd, Bikramganj</span>
            </div>
            <div className="flex items-center gap-2 text-background/70">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Opens at 4 PM</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
            >
              Start Your Journey
            </Button>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              View Gallery
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-background/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-background/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}

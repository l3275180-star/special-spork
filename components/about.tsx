import Image from "next/image";
import { Users, Dumbbell, Heart, Award } from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description: "Top-notch equipment for cardio, weight training, and calisthenics.",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    description: "Knowledgeable coaches providing excellent guidance and training tips.",
  },
  {
    icon: Heart,
    title: "Friendly Environment",
    description: "Clean, well-maintained facility with a supportive atmosphere.",
  },
  {
    icon: Award,
    title: "Proven Results",
    description: "Trusted by 391+ members with a 4.9-star rating.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/trainer.jpg"
                    alt="Expert trainer at Kuldeep Singh Gym"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                  <p className="font-serif text-3xl font-bold">14+</p>
                  <p className="text-sm opacity-80">Years of Excellence</p>
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="bg-accent rounded-2xl p-6 text-accent-foreground">
                  <p className="font-serif text-3xl font-bold">391+</p>
                  <p className="text-sm opacity-80">Happy Members</p>
                </div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/weights.jpg"
                    alt="Weight training area"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
              About Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Bikramganj&apos;s Premier Fitness Destination
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Since our establishment, Kuldeep Singh Life Fitness Gym has been dedicated to 
              transforming lives through fitness. Located beside Jeevandeep Hospital on Sasaram Road, 
              we offer a comprehensive fitness experience for both men and women.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Our commitment to quality equipment, expert guidance, and a welcoming atmosphere 
              has made us the most trusted gym in Bikramganj, earning us an outstanding 4.9-star 
              rating from our valued members.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

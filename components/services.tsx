import { Dumbbell, Heart, Activity, Scale, Apple, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Dumbbell,
    title: "Weight Training",
    description: "Build strength and muscle with our comprehensive weight training equipment and expert guidance.",
    highlight: true,
  },
  {
    icon: Heart,
    title: "Cardio Zone",
    description: "State-of-the-art treadmills, ellipticals, and cycling machines for optimal cardiovascular health.",
    highlight: false,
  },
  {
    icon: Activity,
    title: "Calisthenics",
    description: "Master bodyweight exercises in our dedicated calisthenics area with proper equipment.",
    highlight: false,
  },
  {
    icon: Scale,
    title: "Weight Loss Programs",
    description: "Personalized programs designed to help you achieve your weight loss goals effectively.",
    highlight: true,
  },
  {
    icon: Apple,
    title: "Diet Planning",
    description: "Get customized diet plans from our experts to complement your fitness journey.",
    highlight: false,
  },
  {
    icon: Users,
    title: "Personal Training",
    description: "One-on-one sessions with our experienced trainers for focused results.",
    highlight: false,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
            Our Services
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
            Everything You Need for Your Fitness Journey
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From weight training to personalized diet plans, we offer comprehensive 
            fitness solutions tailored to your goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className={`border-0 shadow-none transition-all duration-300 hover:-translate-y-1 ${
                service.highlight
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:shadow-lg"
              }`}
            >
              <CardContent className="p-8">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    service.highlight
                      ? "bg-primary-foreground/10"
                      : "bg-secondary"
                  }`}
                >
                  <service.icon
                    className={`w-7 h-7 ${
                      service.highlight ? "text-primary-foreground" : "text-primary"
                    }`}
                  />
                </div>
                <h3
                  className={`font-semibold text-xl mb-3 ${
                    service.highlight ? "text-primary-foreground" : "text-foreground"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`leading-relaxed ${
                    service.highlight
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

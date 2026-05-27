import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "085410 66299",
    href: "tel:08541066299",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Sasaram Rd, Beside Jeevandeep Hospital, Bikramganj, Bihar 802212",
    href: "https://maps.google.com/?q=Kuldeep+Singh+life+fitness+gym+Bikramganj",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Opens at 4 PM daily",
    href: null,
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@kslifefitness.com",
    href: "mailto:info@kslifefitness.com",
  },
];

const timings = [
  { day: "Monday - Friday", hours: "4:00 PM - 10:00 PM" },
  { day: "Saturday", hours: "4:00 PM - 9:00 PM" },
  { day: "Sunday", hours: "4:00 PM - 8:00 PM" },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Start Your Fitness Journey Today
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Visit us to experience Bikramganj&apos;s best fitness facility. Our friendly 
              team is ready to help you achieve your fitness goals.
            </p>

            {/* Contact Items */}
            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-foreground hover:text-accent transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Timings */}
            <div className="bg-secondary rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Opening Hours</h3>
              <div className="space-y-3">
                {timings.map((timing) => (
                  <div
                    key={timing.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{timing.day}</span>
                    <span className="text-foreground font-medium">{timing.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map & CTA */}
          <div>
            {/* Map Embed */}
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.7844678891!2d84.2389!3d25.2123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDEyJzQ0LjMiTiA4NMKwMTQnMjAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kuldeep Singh Life Fitness Gym Location"
                className="absolute inset-0"
              />
            </div>

            {/* CTA Card */}
            <div className="bg-primary rounded-2xl p-8 text-primary-foreground">
              <h3 className="font-serif text-2xl font-bold mb-4">
                Ready to Transform?
              </h3>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                Join our fitness family today. Visit us for a tour or call to 
                learn about our membership plans.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Join Now
                </Button>
                <Button
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  asChild
                >
                  <a href="tel:08541066299">Call Us</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

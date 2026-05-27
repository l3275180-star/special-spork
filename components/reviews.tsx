import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Sameer Akhtar",
    rating: 5,
    text: "I feel much better exercise and best equipment. The gym has a helpful and disciplined trainer.",
    date: "1 year ago",
  },
  {
    name: "Rahul Kumar",
    rating: 5,
    text: "GOOD environment, good space, friendly trainers, good quality equipment. Highly recommend!",
    date: "8 months ago",
  },
  {
    name: "Priya Singh",
    rating: 5,
    text: "This is the best gym in Bikramganj. The atmosphere and service is amazing. Clean and well-maintained.",
    date: "6 months ago",
  },
  {
    name: "Amit Verma",
    rating: 5,
    text: "Modern equipment and knowledgeable coaches. Kuldeep sir provides excellent guidance and diet plans.",
    date: "10 months ago",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
            What Our Members Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Join 391+ satisfied members who have transformed their lives at our gym.
          </p>
        </div>

        {/* Rating Summary */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 p-8 bg-card rounded-3xl">
          <div className="text-center">
            <p className="font-serif text-6xl font-bold text-foreground">4.9</p>
            <div className="flex items-center justify-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-2">Based on 391 reviews</p>
          </div>
          <div className="h-16 w-px bg-border hidden sm:block" />
          <div className="text-center sm:text-left">
            <p className="text-muted-foreground leading-relaxed max-w-md">
              People say this gym features modern, top-notch equipment for various training types, 
              including cardio, weight training, and calisthenics.
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="border-0 bg-card shadow-none">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-accent/30 mb-4" />
                <p className="text-foreground leading-relaxed mb-6">
                  {`"${review.text}"`}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-medium text-sm">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://g.co/kgs/example"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
          >
            See all reviews on Google
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-serif text-lg font-bold">KS</span>
              </div>
              <div>
                <h3 className="font-serif font-semibold text-background">Kuldeep Singh</h3>
                <p className="text-xs text-background/60 uppercase tracking-wide">Life Fitness Gym</p>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Bikramganj&apos;s premier unisex gym. Transforming lives through 
              fitness since 14+ years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#about" className="text-sm text-background/70 hover:text-background transition-colors">
                About Us
              </Link>
              <Link href="#services" className="text-sm text-background/70 hover:text-background transition-colors">
                Services
              </Link>
              <Link href="#gallery" className="text-sm text-background/70 hover:text-background transition-colors">
                Gallery
              </Link>
              <Link href="#reviews" className="text-sm text-background/70 hover:text-background transition-colors">
                Reviews
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-background mb-4">Services</h4>
            <nav className="flex flex-col gap-3">
              <span className="text-sm text-background/70">Weight Training</span>
              <span className="text-sm text-background/70">Cardio Zone</span>
              <span className="text-sm text-background/70">Personal Training</span>
              <span className="text-sm text-background/70">Diet Planning</span>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-background mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:08541066299" className="text-sm text-background/70 hover:text-background transition-colors">
                085410 66299
              </a>
              <p className="text-sm text-background/70">
                Sasaram Rd, Bikramganj,<br />Bihar 802212
              </p>
              <p className="text-sm text-background/70">Opens at 4 PM daily</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Kuldeep Singh Life Fitness Gym. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.facebook.com/KuldeepSinghLifeFitnessGymUnisex"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/50 hover:text-background transition-colors text-sm"
            >
              Facebook
            </a>
            <a
              href="https://www.justdial.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/50 hover:text-background transition-colors text-sm"
            >
              Justdial
            </a>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/50 hover:text-background transition-colors text-sm"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

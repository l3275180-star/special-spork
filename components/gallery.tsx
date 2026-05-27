"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  {
    src: "/images/gym-hero.jpg",
    alt: "Gym main area with modern equipment",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/trainer.jpg",
    alt: "Expert trainer with client",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/cardio.jpg",
    alt: "Cardio equipment zone",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/weights.jpg",
    alt: "Weight training area",
    span: "col-span-2 row-span-1",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
            Gallery
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
            Take a Look Inside Our Facility
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Explore our modern, clean, and well-equipped gym space designed 
            to inspire your fitness journey.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${image.span}`}
              onClick={() => setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-background hover:text-background/70 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl max-h-[80vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Gallery image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

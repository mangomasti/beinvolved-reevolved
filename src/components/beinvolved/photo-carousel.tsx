import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "./image-placeholder";
export function PhotoCarousel() {
  const [slide, setSlide] = useState(0);
  return (
    <div
      className="photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Club photos"
    >
      <div className="carousel-image" aria-live="polite">
        <ImagePlaceholder label={`Club photo ${slide + 1}`} />
      </div>
      <div className="carousel-controls">
        <Button
          variant="secondary"
          size="icon"
          aria-label="Previous photo"
          title="Previous photo"
          onClick={() => setSlide((current) => (current + 4) % 5)}
        >
          <ArrowLeft />
        </Button>
        <div className="carousel-indicators">
          {Array.from({ length: 5 }, (_, index) => (
            <Button
              key={index}
              variant="ghost"
              size="icon"
              className="carousel-dot-button"
              aria-label={`Show club photo ${index + 1}`}
              aria-pressed={slide === index}
              onClick={() => setSlide(index)}
            >
              <span className="carousel-dot" />
            </Button>
          ))}
        </div>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Next photo"
          title="Next photo"
          onClick={() => setSlide((current) => (current + 1) % 5)}
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}

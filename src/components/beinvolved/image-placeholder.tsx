import { Image } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  label = "Club photo",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("image-placeholder", className)} role="img" aria-label={label}>
      <Image size={32} strokeWidth={1.5} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

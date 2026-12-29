import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface WeddingImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function WeddingImage({ src, alt, title, className = '' }: WeddingImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3F6F1] via-[#FDFBF7] to-[#FCEBF0] p-8 text-center text-[#535F50] ${className}`}
      >
        <Flower2 className="h-7 w-7 text-[#C93B62]" strokeWidth={1.5} aria-hidden="true" />
        {title && (
          <span className="font-display text-lg text-[#1E261C]">{title}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}

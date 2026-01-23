import { useState } from 'react';
import Lightbox from './Lightbox';
import { cn } from '@/lib/utils';

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
}

interface GalleryGridProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}

const GalleryGrid = ({ images, columns = 3 }: GalleryGridProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  const columnClass = {
    2: 'md:columns-2',
    3: 'md:columns-2 lg:columns-3',
    4: 'md:columns-2 lg:columns-4',
  };

  return (
    <>
      <div className={cn('columns-1 gap-4 md:gap-6', columnClass[columns])}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(index)}
            className="relative w-full mb-4 md:mb-6 break-inside-avoid group cursor-pointer opacity-0 animate-fade-up"
            style={{ animationDelay: `${0.05 * (index + 1)}s` }}
          >
            <div className="image-reveal overflow-hidden bg-muted">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
            </div>
            
            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100">
              {image.category && (
                <span className="editorial-caption text-background bg-foreground/80 px-3 py-1">
                  {image.category}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        initialIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
};

export default GalleryGrid;

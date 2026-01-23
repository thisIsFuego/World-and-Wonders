import { useState } from 'react';
import GalleryGrid from '@/components/GalleryGrid';

// Import images
import heroNorway from '@/assets/hero-norway.jpg';
import morocco from '@/assets/morocco.jpg';
import japanBamboo from '@/assets/japan-bamboo.jpg';
import santorini from '@/assets/santorini.jpg';
import parisRain from '@/assets/paris-rain.jpg';
import iceland from '@/assets/iceland.jpg';

const galleryImages = [
  { src: heroNorway, alt: 'Norwegian Fjords at sunset', category: 'Landscape', caption: 'Trolltunga, Norway — Golden hour over the fjords' },
  { src: morocco, alt: 'Moroccan architecture', category: 'Architecture', caption: 'Marrakech, Morocco — Light and shadow in the medina' },
  { src: japanBamboo, alt: 'Bamboo forest in Kyoto', category: 'Nature', caption: 'Arashiyama, Japan — The serenity of bamboo' },
  { src: santorini, alt: 'Santorini sunset', category: 'Landscape', caption: 'Oia, Greece — Mediterranean dreams' },
  { src: parisRain, alt: 'Rainy Paris evening', category: 'Street', caption: 'Paris, France — City of reflections' },
  { src: iceland, alt: 'Black sand beach Iceland', category: 'Landscape', caption: 'Reynisfjara, Iceland — Where fire meets ice' },
  { src: heroNorway, alt: 'Mountain vista', category: 'Landscape', caption: 'Nordic wilderness' },
  { src: morocco, alt: 'Traditional doorway', category: 'Architecture', caption: 'Details of the medina' },
];

const categories = ['All', 'Landscape', 'Architecture', 'Street', 'Nature', 'Mode','Sports'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="editorial-container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="editorial-caption opacity-0 animate-fade-up">Portfolio</span>
          <h1 className="editorial-heading mt-4 mb-6 opacity-0 animate-fade-up stagger-1">
            Gallery
          </h1>
          <p className="editorial-body text-muted-foreground opacity-0 animate-fade-up stagger-2">
            A curated collection of moments captured across continents. Each image tells a story of light, culture, and the endless beauty of our world.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 opacity-0 animate-fade-up stagger-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <GalleryGrid images={filteredImages} columns={3} />
      </div>
    </main>
  );
};

export default Gallery;

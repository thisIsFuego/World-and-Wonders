import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  image: string;
  category: string;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
}

const HeroSection = ({ image, category, title, excerpt, slug, date }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-end pb-16 md:pb-24">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="editorial-container w-full">
        <div className="max-w-3xl animate-fade-up">
          <span className="editorial-caption block mb-4 opacity-0 animate-fade-up stagger-1">
            {category} — {date}
          </span>
          
          <h1 className="editorial-heading mb-6 opacity-0 animate-fade-up stagger-2">
            {title}
          </h1>
          
          <p className="editorial-body text-foreground/80 mb-8 max-w-xl opacity-0 animate-fade-up stagger-3">
            {excerpt}
          </p>
          
          <Link
            to={`/blog/${slug}`}
            className="inline-flex items-center gap-3 editorial-caption text-foreground hover:gap-5 transition-all duration-300 opacity-0 animate-fade-up stagger-4 group"
          >
            Read the Story
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

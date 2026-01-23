import HeroSection from '@/components/HeroSection';
import BentoGrid from '@/components/BentoGrid';


// Import images
import heroNorway from '@/assets/hero-norway.jpg';
import morocco from '@/assets/morocco.jpg';
import japanBamboo from '@/assets/japan-bamboo.jpg';
import santorini from '@/assets/santorini.jpg';
import parisRain from '@/assets/paris-rain.jpg';
import iceland from '@/assets/iceland.jpg';

const featuredPost = {
  image: heroNorway,
  category: 'Travel',
  title: 'Chasing Light in the Norwegian Fjords',
  excerpt: 'A journey through the dramatic landscapes of Norway, where ancient glaciers meet the sea and the golden hour lasts for hours.',
  slug: 'norwegian-fjords',
  date: 'January 2026',
};

const posts = [
  {
    id: '1',
    image: morocco,
    category: 'Travel',
    title: 'The Quiet Courtyards of Marrakech',
    excerpt: 'Finding peace in the hidden riads and ancient medina of Morocco\'s red city.',
    slug: 'marrakech-courtyards',
    date: 'December 2025',
  },
  {
    id: '2',
    image: japanBamboo,
    category: 'Photography',
    title: 'Stillness in Arashiyama',
    excerpt: 'Capturing the ethereal beauty of Kyoto\'s bamboo groves at dawn.',
    slug: 'arashiyama-bamboo',
    date: 'November 2025',
  },
  {
    id: '3',
    image: santorini,
    category: 'Lifestyle',
    title: 'Mediterranean Sunsets',
    excerpt: 'The art of slowing down on the Greek islands.',
    slug: 'santorini-sunsets',
    date: 'October 2025',
  },
  {
    id: '4',
    image: parisRain,
    category: 'Photography',
    title: 'Paris After Dark',
    excerpt: 'How rain transforms the city of lights into a canvas of reflections.',
    slug: 'paris-after-dark',
    date: 'September 2025',
  },
  {
    id: '5',
    image: iceland,
    category: 'Travel',
    title: 'Iceland\'s Black Shores',
    excerpt: 'The raw, untamed beauty of Reynisfjara and the legend of the trolls.',
    slug: 'iceland-black-shores',
    date: 'August 2025',
  },
];

const Index = () => {
  return (
    <main>
      <HeroSection {...featuredPost} />
      
   {/* Ajout de l'ID stories-section ici */}
      <section id="stories-section" className="py-16 md:py-24 border-t border-border">
        <div className="editorial-container mb-0">
          <p className="editorial-caption opacity-0 animate-fade-up">Featured Categories</p>
          <h2 className="editorial-subheading mt-4 opacity-0 animate-fade-up stagger-1">
            Stories from around the world
          </h2>
        </div>
      </section>
      
      <BentoGrid posts={posts} />

      {/* Newsletter Section */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="editorial-container text-center max-w-2xl mx-auto">
          <span className="editorial-caption opacity-0 animate-fade-up">Stay Connected</span>
          <h2 className="editorial-heading mt-4 mb-6 opacity-0 animate-fade-up stagger-1">
            Join the Journey
          </h2>
          <p className="editorial-body text-muted-foreground mb-8 opacity-0 animate-fade-up stagger-2">
            Subscribe to receive new stories, photography tips, and travel insights directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto opacity-0 animate-fade-up stagger-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
            />
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;

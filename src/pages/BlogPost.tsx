import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

// Import images
import heroNorway from '@/assets/hero-norway.jpg';
import morocco from '@/assets/morocco.jpg';
import japanBamboo from '@/assets/japan-bamboo.jpg';
import santorini from '@/assets/santorini.jpg';
import parisRain from '@/assets/paris-rain.jpg';
import iceland from '@/assets/iceland.jpg';

interface BlogPost {
  title: string;
  category: string;
  date: string;
  readTime: string;
  heroImage: string;
  excerpt: string;
  content: string[];
  wideImage?: string;
}

const blogPosts: Record<string, BlogPost> = {
  'norwegian-fjords': {
    title: 'Chasing Light in the Norwegian Fjords',
    category: 'Travel',
    date: 'January 15, 2026',
    readTime: '8 min read',
    heroImage: heroNorway,
    excerpt: 'A journey through the dramatic landscapes of Norway, where ancient glaciers meet the sea and the golden hour lasts for hours.',
    content: [
      'There is a quality of light in Norway that exists nowhere else on Earth. In the summer months, the sun traces a lazy arc across the sky, barely dipping below the horizon before rising again. In this eternal twilight, the fjords come alive with colors that seem impossible — soft pinks bleeding into deep purples, reflected perfectly in the still waters below.',
      'I arrived in Bergen in late June, the beginning of what the Norwegians call "midnattsol" — the midnight sun. The journey from the coast into the heart of the fjords is one of the most spectacular drives I\'ve ever taken. Roads carved into mountainsides, tunnels that emerge onto views so dramatic they make you gasp.',
      'The first fjord I visited was Geirangerfjord, a UNESCO World Heritage site that has been attracting travelers for centuries. But it was the lesser-known Nærøyfjord that truly captured my heart — narrower, more intimate, with waterfalls cascading down sheer cliff faces and abandoned farms clinging to impossible slopes.',
    ],
    //wideImage: iceland,
  },
  'marrakech-courtyards': {
    title: 'The Quiet Courtyards of Marrakech',
    category: 'Travel',
    date: 'December 8, 2025',
    readTime: '6 min read',
    heroImage: morocco,
    excerpt: 'Finding peace in the hidden riads and ancient medina of Morocco\'s red city.',
    content: [
      'The medina of Marrakech is a labyrinth of sensory overload — the call to prayer echoing off terracotta walls, the scent of mint tea and leather, the riot of colors in the souks. It can be overwhelming, intoxicating, exhausting. But hidden behind unmarked doors, another Marrakech exists.',
      'The riads of Marrakech are traditional Moroccan houses built around central courtyards, their architecture a deliberate turning inward, away from the chaos of the streets. Step through their modest wooden doors, and you enter worlds of tranquil fountains, tilework in geometric perfection, and gardens of orange trees and jasmine.',
      'I spent a week in Marrakech, waking each morning before the city stirred, photographing the play of light across courtyard tiles as the sun rose. In those quiet hours, the riad revealed its secrets — the way morning light transforms mundane spaces into something sacred.',
    ],
    //wideImage: santorini,
  },
  'arashiyama-bamboo': {
    title: 'Stillness in Arashiyama',
    category: 'Photography',
    date: 'November 22, 2025',
    readTime: '5 min read',
    heroImage: japanBamboo,
    excerpt: 'Capturing the ethereal beauty of Kyoto\'s bamboo groves at dawn.',
    content: [
      'The bamboo groves of Arashiyama are among the most photographed places in Japan. By mid-morning, the paths are thick with tourists, the air filled with the click of smartphone cameras. But arrive at dawn, and you will find something else entirely — a cathedral of green, silent except for the creak of bamboo in the wind.',
      'I visited Arashiyama three times during my month in Kyoto, each time arriving before sunrise, each time discovering something new. The light changes everything — the way it filters through the dense canopy, creating shifting patterns on the path below, the way the bamboo seems to glow from within.',
      'Japanese aesthetics speak of "ma" — the negative space, the pause between notes, the emptiness that gives meaning to form. In the early morning quiet of Arashiyama, I understood this concept in a way I never had before. The beauty was not just in the bamboo, but in the spaces between.',
    ],
    //wideImage: parisRain,
  },
  'santorini-sunsets': {
    title: 'Mediterranean Sunsets',
    category: 'Lifestyle',
    date: 'October 10, 2025',
    readTime: '4 min read',
    heroImage: santorini,
    excerpt: 'The art of slowing down on the Greek islands.',
    content: [
      'The Greeks have a word — "philoxenia" — that translates literally as "love of strangers." It is the ancient tradition of hospitality that still defines the islands. On Santorini, I experienced it in countless small moments: the taverna owner who insisted I try his grandmother\'s recipe, the fisherman who took me out at dawn to photograph his catch.',
      'Santorini is famous for its sunsets, and deservedly so. The way the light turns the white buildings gold, then pink, then deep purple as the sun sinks into the caldera. But it is the ritual of sunset-watching that I came to love even more — the evening gathering, the glass of local wine, the collective pause to witness beauty.',
      'In our rushed lives, we so rarely stop to simply observe. Santorini taught me the value of presence, of giving your full attention to a moment. The sunset happens every day, and every day it is different. Missing it is a choice.',
    ],
    //wideImage: heroNorway,
  },
  'paris-after-dark': {
    title: 'Paris After Dark',
    category: 'Photography',
    date: 'September 5, 2025',
    readTime: '7 min read',
    heroImage: parisRain,
    excerpt: 'How rain transforms the city of lights into a canvas of reflections.',
    content: [
      'Every photographer knows the magic of the "golden hour," that brief window after sunrise and before sunset when the light turns everything to gold. But in Paris, I discovered another kind of magic — the transformation that happens when rain meets cobblestones, when streetlights become stars reflected in wet pavement.',
      'I spent three weeks in Paris in autumn, chasing storms. While other tourists huddled in cafés, I wandered the empty streets with my camera, watching the city reveal itself in ways it never does in sunshine. The rain is a collaborator, a filter that softens edges and multiplies light.',
      'The best photographs often come from discomfort — from waking before dawn, from staying out in the cold, from getting wet. Paris taught me to embrace the weather, to see it not as an obstacle but as an opportunity. The city of lights shines brightest in the rain.',
    ],
    //wideImage: morocco,
  },
  'iceland-black-shores': {
    title: 'Iceland\'s Black Shores',
    category: 'Travel',
    date: 'August 18, 2025',
    readTime: '6 min read',
    heroImage: iceland,
    excerpt: 'The raw, untamed beauty of Reynisfjara and the legend of the trolls.',
    content: [
      'Iceland feels like another planet. A young land, geologically speaking, still being shaped by the forces that created it — volcanic eruptions, glacial erosion, the relentless Atlantic waves. Nowhere is this more apparent than at Reynisfjara, the black sand beach on the southern coast.',
      'The beach is named for the basalt sea stacks that rise from the ocean just offshore — Reynisdrangar. Legend has it they are trolls, caught by the sunrise as they tried to drag a ship to shore, frozen forever in stone. Standing on the black sand, watching the waves crash against their ancient forms, it\'s easy to believe.',
      'Iceland demands respect. The sneaker waves at Reynisfjara have claimed lives, the weather can change from calm to storm in minutes. But for photographers, this raw power is irresistible. The drama is in every frame — the contrast of black sand and white foam, the moody skies, the sense of standing at the edge of the world.',
    ],
    //wideImage: japanBamboo,
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  if (!post) {
    return (
      <main className="min-h-screen pt-32 pb-24">
        <div className="editorial-container text-center">
          <h1 className="editorial-heading mb-4">Story Not Found</h1>
          <p className="editorial-body text-muted-foreground mb-8">
            The story you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/" className="inline-flex items-center gap-2 editorial-caption hover:opacity-70 transition-opacity">
            <ArrowLeft size={16} />
            Back to Stories
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Hero Image with Parallax Effect */}
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${post.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Back Button */}
        <Link 
          to="/" 
          className="absolute top-28 left-6 md:left-12 inline-flex items-center gap-2 editorial-caption text-foreground/80 hover:text-foreground transition-colors z-10"
        >
          <ArrowLeft size={16} />
          Back
        </Link>
      </div>

      {/* Content */}
      <article className="editorial-container relative -mt-32 md:-mt-40 z-10">
        <div className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="flex items-center gap-6 mb-6 opacity-0 animate-fade-up">
            <span className="editorial-caption">{post.category}</span>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar size={14} />
              {post.date}
            </span>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8 opacity-0 animate-fade-up stagger-1">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="editorial-body text-xl text-muted-foreground mb-12 opacity-0 animate-fade-up stagger-2">
            {post.excerpt}
          </p>

          {/* Content Paragraphs */}
          <div className="space-y-8 opacity-0 animate-fade-up stagger-3">
            {post.content.map((paragraph, index) => (
              <p key={index} className="editorial-body text-foreground/90 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Wide Image */}
          {post.wideImage && (
            <div className="my-16 -mx-4 md:-mx-16 lg:-mx-32 opacity-0 animate-fade-up stagger-4">
              <img
                src={post.wideImage}
                alt="Featured photograph"
                className="w-full h-auto"
              />
              <p className="text-center mt-4 editorial-caption">
                From the archives — exploring light and landscape
              </p>
            </div>
          )}

          {/* Continue Reading */}
          <div className="mt-16 pt-12 border-t border-border">
            <p className="editorial-caption mb-4">Continue Exploring</p>
            <Link 
              to="/#stories-section" 
              className="font-serif text-2xl font-light hover:opacity-70 transition-opacity"
              onClick={() => {
                setTimeout(() => {
                  document.getElementById('stories-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              View All Stories →
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
};

export default BlogPost;

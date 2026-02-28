import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

// Import images
// --- Northern & Western Europe ---
import heroNorway from '@/assets/norway.jpg';
import dutchImg from '@/assets/netherland.jpg';
import swedenImg from '@/assets/sweden.jpg';
import belgiumImg from '@/assets/belgium.jpg';
import franceImg from '@/assets/france.jpg';
import swissImg from '@/assets/swiss.jpg';

// --- Southern Europe & Islands ---
import italyImg from '@/assets/italy.jpg';
import portugalImg from '@/assets/portugal.jpg';
import spainImg from '@/assets/spain.jpg';
import maltaImg from '@/assets/malte.jpg';
import monacoImg from '@/assets/monaco.jpg';
import canariesImg from '@/assets/canaries.jpg';

// --- Middle East ---
import uaeImg from '@/assets/eau.jpg';
import qatarImg from '@/assets/qatar.jpg';

// --- Africa ---
import senegalImg from '@/assets/senegal.jpg';
import ivoryImg from '@/assets/ivory-coast.jpg';

// --- Central & Eastern Europe ---
import bosniaImg from '@/assets/bosnia.jpg';
import latviaImg from '@/assets/latvia.jpg';
import austriaImg from '@/assets/austria.jpg';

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
  'norway': {
    title: 'The Silent Giants of Norway',
    category: 'Nature',
    date: 'February 15, 2026',
    readTime: '8 min read',
    heroImage: heroNorway,
    excerpt: 'Navigating the deep blue waters and snow-capped peaks of the Scandinavian soul.',
    content: [
      'There is a profound silence in the Norwegian fjords that resets your internal clock. Sailing through Geirangerfjord, the scale of the cliffs makes everything else feel insignificant.',
      'From the colorful wooden houses of Bergen to the winding Atlantic Road, Norway is a masterclass in coastal beauty. The air is the crispest I have ever breathed.',
      'My highlight? Watching the mist cling to the mountainsides at dawn, where the water is so still it acts as a perfect mirror for the sky.',
    ],
  },
  'eau': {
    title: 'Modernity in the Desert: UAE',
    category: 'Architecture',
    date: 'January 28, 2026',
    readTime: '6 min read',
    heroImage: uaeImg,
    excerpt: 'Witnessing the impossible skyline of Dubai and the cultural heart of Abu Dhabi.',
    content: [
      'The UAE is a testament to human ambition. Standing at the foot of the Burj Khalifa, you realize that here, the desert is not a barrier but a canvas.',
      'Beyond the glass and steel of Dubai, the Sheikh Zayed Grand Mosque in Abu Dhabi offers a moment of pure, white-marble serenity.',
      'The fusion of traditional souks and futuristic marinas creates an energy that is uniquely Emirati.',
    ],
  },
  'qatar': {
    title: 'The Golden Horizons of Qatar',
    category: 'Culture',
    date: 'January 10, 2026',
    readTime: '5 min read',
    heroImage: qatarImg,
    excerpt: 'A journey through the sophisticated art and desert dunes of Doha.',
    content: [
      'Doha is a city that balances its heritage with a bold future. The Museum of Islamic Art is an architectural masterpiece that guards the city’s history.',
      'Walking through Souq Waqif at night, the air is thick with the scent of spices and the sound of lively bartering, just steps away from a glowing skyline.',
      'Qatar taught me that luxury and tradition can coexist beautifully in the middle of the dunes.',
    ],
  },
  'monaco': {
    title: 'Glittering Monaco',
    category: 'Luxury',
    date: 'December 20, 2025',
    readTime: '4 min read',
    heroImage: monacoImg,
    excerpt: 'Experiencing the elegance and prestige of the Rock.',
    content: [
      'Monaco may be small, but its presence is immense. From the luxury yachts in Port Hercules to the legendary Monte Carlo Casino, elegance is everywhere.',
      'Exploring the narrow streets of the Old Town (Le Rocher) offers a different perspective—charming, historic, and overlooking the Mediterranean blue.',
      'It’s a place where every corner feels like a movie set, perfectly manicured and bathed in the Riviera sun.',
    ],
  },
  'senegal': {
    title: 'The Warmth of the Teranga: Senegal',
    category: 'Humanity',
    date: 'December 05, 2025',
    readTime: '7 min read',
    heroImage: senegalImg,
    excerpt: 'Diving into the vibrant colors and legendary hospitality of Dakar.',
    content: [
      'In Senegal, hospitality isn’t just a habit, it’s "Teranga"—a deep-rooted cultural pride in welcoming others.',
      'The pink waters of Lac Rose and the haunting history of Gorée Island provide a contrast that stays with you long after you leave.',
      'Dakar is a city of movement, music, and markets that pulse with an infectious energy.',
    ],
  },
  'france': {
    title: 'Classic Elegance in France',
    category: 'Lifestyle',
    date: 'November 22, 2025',
    readTime: '6 min read',
    heroImage: franceImg,
    excerpt: 'Beyond the lights of Paris to the heart of French art de vivre.',
    content: [
      'France is a country that has mastered the art of living. Whether it’s a café crème on a terrace or a walk through a lavender field, life slows down here.',
      'Each region tells a different story, from the rugged coasts of Brittany to the sun-soaked vineyards of Bordeaux.',
      'It is a place where history is etched into every stone and every meal is a celebration.',
    ],
  },
  'italy': {
    title: 'The Eternal Charm of Italy',
    category: 'History',
    date: 'November 10, 2025',
    readTime: '7 min read',
    heroImage: italyImg,
    excerpt: 'A love letter to Roman ruins, Renaissance art, and the perfect pasta.',
    content: [
      'Italy is a sensory overload. The smell of fresh basil, the sight of the Colosseum at sunset, and the sound of Vespas zooming through narrow alleys.',
      'From the canals of Venice to the rolling hills of Tuscany, the "Dolce Vita" is a real philosophy that you feel in every piazza.',
      'You don’t just visit Italy; you let it change the way you appreciate beauty and food.',
    ],
  },
  'portugal': {
    title: 'Portugal: The Soul of the Atlantic',
    category: 'Travel',
    date: 'October 25, 2025',
    readTime: '6 min read',
    heroImage: portugalImg,
    excerpt: 'Tiled facades, Fado music, and the rugged beauty of the coast.',
    content: [
      'Portugal has a nostalgic beauty that is hard to describe. The blue "azulejos" tiles of Porto and the yellow trams of Lisbon are iconic.',
      'Standing at the edge of the cliffs in Sagres, you feel the raw power of the Atlantic Ocean that once lured explorers into the unknown.',
      'The seafood is fresh, the wine is crisp, and the people have a genuine kindness that makes you feel at home.',
    ],
  },
  'spain': {
    title: 'The Vibrant Rhythm of Spain',
    category: 'Culture',
    date: 'October 12, 2025',
    readTime: '6 min read',
    heroImage: spainImg,
    excerpt: 'From Flamenco beats to the architectural wonders of Gaudí.',
    content: [
      'Spain is a country of intense passion. You see it in the architecture of the Sagrada Familia and you hear it in the rhythmic stomping of a Flamenco dancer.',
      'The culture of tapas turns every dinner into a social event, a wandering feast through the streets of Madrid or Seville.',
      'The diversity of the landscape, from the green hills of the north to the arid beauty of Andalusia, is endlessly surprising.',
    ],
  },
  'malta': {
    title: 'The Golden Fortress of Malta',
    category: 'History',
    date: 'September 28, 2025',
    readTime: '5 min read',
    heroImage: maltaImg,
    excerpt: 'An island of honey-colored stone floating in a turquoise sea.',
    content: [
      'Malta is a giant open-air museum. Valletta, with its steep streets and grand cathedrals, feels like a fortress frozen in time.',
      'The Blue Grotto and the crystal waters of Comino offer some of the most stunning maritime views in the Mediterranean.',
      'It’s a unique blend of British, Italian, and Arabic influences, all baked under a relentless Mediterranean sun.',
    ],
  },
  'switzerland': {
    title: 'Swiss Alpine Perfection',
    category: 'Nature',
    date: 'September 15, 2025',
    readTime: '6 min read',
    heroImage: swissImg,
    excerpt: 'Where the mountains touch the sky and the lakes reflect the clouds.',
    content: [
      'Switzerland is almost too beautiful to be real. The precision of the trains is only matched by the perfection of the mountain landscapes.',
      'Hiking near the Matterhorn or taking a boat on Lake Geneva, you are constantly surrounded by a sense of calm and luxury.',
      'It’s the ultimate destination for those seeking fresh air, high peaks, and the world’s finest chocolate.',
    ],
  },
  'bosnia-herzegovina': {
    title: 'The Heart of the Balkans: Bosnia',
    category: 'Discovery',
    date: 'September 02, 2025',
    readTime: '7 min read',
    heroImage: bosniaImg,
    excerpt: 'A land of emerald rivers and history where East meets West.',
    content: [
      'Bosnia & Herzegovina is a place of raw beauty and deep resilience. Sarajevo is a city where you can see a mosque, a church, and a synagogue on the same block.',
      'The Stari Most in Mostar is more than just a bridge; it’s a symbol of connection. Watching the divers jump into the icy Neretva river is a local rite of passage.',
      'The hospitality here is legendary, often involving thick Bosnian coffee and long conversations about life.',
    ],
  },
  'latvia': {
    title: 'Latvia: The Baltic Secret',
    category: 'Discovery',
    date: 'August 20, 2025',
    readTime: '5 min read',
    heroImage: latviaImg,
    excerpt: 'Exploring the Art Nouveau streets of Riga and the wild Baltic coast.',
    content: [
      'Riga is a hidden gem for architecture lovers. Its Art Nouveau district is one of the most impressive in the world, filled with intricate stone carvings.',
      'Beyond the capital, the white sand beaches of Jurmala and the dense pine forests offer a peaceful escape into nature.',
      'Latvia is a quiet, soulful country that rewards those who take the time to explore its myths and landscapes.',
    ],
  },
  'austria': {
    title: 'Imperial Austria',
    category: 'Culture',
    date: 'August 05, 2025',
    readTime: '6 min read',
    heroImage: austriaImg,
    excerpt: 'From the coffee houses of Vienna to the Sound of Music in Salzburg.',
    content: [
      'Austria feels like a living classical symphony. Vienna’s palaces and grand boulevards remind you of its imperial past at every turn.',
      'In the Alps, the scenery changes to emerald meadows and dramatic peaks, where the air is fresh and the villages are postcard-perfect.',
      'A slice of Sachertorte in a historic café is a mandatory ritual in this land of music and mountains.',
    ],
  },
  'netherland': {
    title: 'The Low Country: Netherlands',
    category: 'Lifestyle',
    date: 'July 22, 2025',
    readTime: '5 min read',
    heroImage: dutchImg,
    excerpt: 'Canals, bicycles, and a masterclass in modern design.',
    content: [
      'The Netherlands is a masterpiece of engineering and art. Amsterdam’s canal ring is a labyrinth of history and vibrant modern life.',
      'Cycling through the countryside, you see the iconic windmills and tulip fields that have inspired painters for centuries.',
      'It’s a country that values freedom and innovation, creating a unique atmosphere of openness.',
    ],
  },
  'sweden': {
    title: 'The Nordic Cool: Sweden',
    category: 'Design',
    date: 'July 10, 2025',
    readTime: '6 min read',
    heroImage: swedenImg,
    excerpt: 'Stockholm’s archipelago and the Swedish philosophy of Lagom.',
    content: [
      'Sweden is the definition of "cool." Stockholm, spread across 14 islands, combines medieval history with cutting-edge modern design.',
      'The concept of "Fika"—a coffee break with friends—is a reminder to slow down and enjoy the simple things.',
      'From the dense forests of the north to the sleek streets of the south, Sweden is a balance of wild nature and urban sophistication.',
    ],
  },
  'canaries-island': {
    title: 'Volcanic Canaries',
    category: 'Adventure',
    date: 'June 25, 2025',
    readTime: '5 min read',
    heroImage: canariesImg,
    excerpt: 'A journey through lunar landscapes and black sand beaches.',
    content: [
      'The Canary Islands are a world of fire and stone. The volcanic terrain of Lanzarote and Tenerife feels like walking on the moon.',
      'The contrast between the dark volcanic soil and the deep blue of the Atlantic creates a dramatic, breathtaking color palette.',
      'It is a place of eternal spring, where the sun always shines on the rugged cliffs and palm-lined valleys.',
    ],
  },
  'ivory-coast': {
    title: 'Ivory Coast: The Pearl of the Lagoons',
    category: 'Culture',
    date: 'June 10, 2025',
    readTime: '7 min read',
    heroImage: ivoryImg,
    excerpt: 'The energy of Abidjan and the peaceful traditions of Grand-Bassam.',
    content: [
      'Ivory Coast is a powerhouse of West African culture. Abidjan, the "Manhattan of Africa," pulses with a modern, high-speed energy.',
      'In Grand-Bassam, the colonial architecture and the crashing waves of the Gulf of Guinea offer a step back into a more tranquil time.',
      'The food—especially the "Alloco"—and the vibrant music scenes make this country an unforgettable sensory journey.',
    ],
  },
  'belgium': {
    title: 'The Flavors of Belgium',
    category: 'Lifestyle',
    date: 'May 20, 2025',
    readTime: '4 min read',
    heroImage: belgiumImg,
    excerpt: 'Medieval squares, world-class chocolate, and the heart of Europe.',
    content: [
      'Belgium is a land of hidden treasures. The Grand Place in Brussels is arguably the most beautiful square in Europe, dripping in gold leaf.',
      'Bruges, with its winding canals and cobblestone streets, feels like a fairytale brought to life.',
      'Whether you are there for the art, the history, or the legendary waffles, Belgium always leaves a sweet taste in your mouth.',
    ],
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

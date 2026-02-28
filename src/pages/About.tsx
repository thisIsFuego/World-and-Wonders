import SocialSidebar from '@/components/SocialSidebar';
import aboutPortrait from '@/assets/about-portrait.jpg';
import { Camera, Laptop, Backpack, Plane, MapPin } from 'lucide-react';

const About = () => {
  return (
    <main className="min-h-screen pt-32 pb-24 w-full overflow-x-hidden">
      
      {/* SECTION PRINCIPALE : TEXTE GAUCHE / PHOTO DROITE */}
      <div className="w-full px-6 md:px-12 lg:px-20 mb-24">
        {/* Header de la page */}
        <div className="mb-16">
          <span className="editorial-caption opacity-0 animate-fade-up">About</span>
          <h1 className="editorial-heading mt-4 opacity-0 animate-fade-up stagger-1">
            The Story Behind World and Wonders
          </h1>
        </div>

        {/* Grille : Texte (cols-2) et Photo (col-1) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 items-start">
          
          {/* Colonne de Gauche : Bio */}
          <div className="lg:col-span-2 prose prose-lg max-w-none space-y-8 opacity-0 animate-fade-up stagger-2">
            <p className="editorial-body text-foreground text-2xl leading-relaxed font-serif">
              Hello, I'm Kevin Sam — a travel photographer and storyteller based between Paris and wherever the light calls next.
            </p>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                My journey with photography began in the quiet moments of a solo trip through Sweden. What started as a way to document my travels became a deeper practice of seeing — of noticing the way morning light filters through bamboo, how rain transforms a city street into a canvas.
              </p>
              
              <p>
                I believe in slow travel and intentional photography. Each image in this collection represents hours of waiting, walking, and watching. There's a meditation in the patience required to capture a fleeting moment of beauty.
              </p>

              <h2 className="font-serif text-3xl text-foreground font-light mt-12 mb-4 border-l-2 border-primary/30 pl-6">
                Philosophy
              </h2>
              <p>
                Photography, for me, isn't about the destination — it's about presence. The camera becomes a tool for deeper engagement with the world, a reason to wake before dawn and stay until the last light fades.
              </p>

              <p>
                Through World and Wonders, I share not just photographs, but the stories behind them — the cultures, the people, the quiet moments that define a place far more than any landmark could.
              </p>

              <h2 className="font-serif text-3xl text-foreground font-light mt-12 mb-4 border-l-2 border-primary/30 pl-6">
                Work With Me
              </h2>
              <p>
                I'm available for editorial commissions, brand partnerships, and photography workshops. If you're interested in collaborating or licensing my work, please reach out through the contact links.
              </p>
            </div>
          </div>

          {/* Colonne de Droite : Photo */}
          <div className="lg:col-span-1 opacity-0 animate-fade-up stagger-3 lg:sticky lg:top-32">
            <div className="relative group">
              <img
                src={aboutPortrait}
                alt="Portrait of Kevin Sam"
                className="w-full h-auto object-cover rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
            </div>
            <p className="mt-4 editorial-caption italic text-muted-foreground text-center lg:text-right">
              Yeah, that's me haha
            </p>
          </div>
        </div>
      </div>

      {/* 1. SECTION COUNTRIES (Adventures) */}
      <section className="py-24 bg-secondary/30 w-full px-6 md:px-12 lg:px-20">
        <div className="w-full">
          <div className="text-center mb-16">
            <p className="editorial-caption opacity-0 animate-fade-up">Adventures</p>
            <h2 className="editorial-subheading mt-4 opacity-0 animate-fade-up stagger-1 text-4xl">
              Countries I've Explored
            </h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {countries.map((item) => (
              <div
                key={item.country}
                className="group p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-2xl transition-all cursor-pointer text-center"
              >
                <div className="text-4xl mb-3">{item.flag}</div>
                <h3 className="font-medium text-base">{item.country}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECTION GEAR (Backpack) */}
      <section className="py-24 border-t border-border bg-secondary/10 w-full px-6 md:px-12 lg:px-20">
        <div className="w-full">
          <div className="text-center mb-16">
            <p className="editorial-caption opacity-0 animate-fade-up">My Gear</p>
            <h2 className="editorial-subheading mt-4 opacity-0 animate-fade-up stagger-1 text-4xl">
              What's in my Backpack?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <GearCard 
              icon={<Camera className="w-6 h-6 text-primary" />} 
              title="Camera" 
              items={["Sony A6700", "18-135mm f/3.5-5.6 OSS", "", "GoPro Hero 14"]} 
            />
            <GearCard 
              icon={<Laptop className="w-6 h-6 text-primary" />} 
              title="Tech" 
              items={["MacBook Pro 13","", "iPad Pro + Apple Pencil", "Portable SSD 2TB", "Power Bank 26800mAh"]} 
            />
            <GearCard 
              icon={<Backpack className="w-6 h-6 text-primary" />} 
              title="Bags" 
              items={["Peak Design 45L", "Camera Cube Large", "Tech Pouch", "Packing Cubes Set"]} 
            />
            <GearCard 
              icon={<Plane className="w-6 h-6 text-primary" />} 
              title="Essentials" 
              items={["Noise-canceling headphones", "Universal adapter", "Tripod Gorilla", "ND Filters set"]} 
            />
          </div>
        </div>
      </section>

    </main>
  );
};

// Composant utilitaire pour les cartes d'équipement
const GearCard = ({ icon, title, items }: { icon: any, title: string, items: string[] }) => (
  <div className="group p-8 bg-background rounded-2xl border border-border hover:shadow-xl transition-all duration-300">
    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
      {icon}
    </div>
    <h3 className="font-serif text-xl font-medium mb-4">{title}</h3>
    <ul className="text-sm text-muted-foreground space-y-2">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  </div>
);

const countries = [
  { country: 'Norway', flag: '🇳🇴'},
  { country: 'EAU', flag: '​🇦🇪​'},
  { country: 'Qatar', flag: '🇶🇦​'},
  { country: 'Monaco', flag: '​🇲🇨​'},
  { country: 'Senegal', flag: '🇸🇳​'},
  { country: 'France', flag: '🇫🇷'},
  { country: 'Italy', flag: '🇮🇹'},
  { country: 'Portugal', flag: '🇵🇹'},
  { country: 'Spain', flag: '🇪🇸'},
  { country: 'Malta', flag: '​🇲🇹​'},
  { country: 'Switzerland', flag: '​🇨🇭​​'},
  { country: 'Bosnia & Herzegonia', flag: '​🇧🇦​​'},
  { country: 'Latvia', flag: '​🇱🇻​'},
  { country: 'Austria', flag: '​​🇦🇹​'},
  { country: 'Netherland', flag: '​🇳🇱​​'},
  { country: 'Sweden', flag: '​🇸🇪​​'},
  { country: 'Canaries Island', flag: '​🇮🇨​​'},
  { country: 'Ivory Coast', flag: '​🇨🇮​'},
  { country: 'Belgium', flag: '🇧🇪​' },
];


export default About;
import SocialSidebar from '@/components/SocialSidebar';
import aboutPortrait from '@/assets/about-portrait.jpg';

const About = () => {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-12">
              <span className="editorial-caption opacity-0 animate-fade-up">About</span>
              <h1 className="editorial-heading mt-4 opacity-0 animate-fade-up stagger-1">
                The Story Behind World and Wonders
              </h1>
            </div>

            {/* Portrait */}
            <div className="image-reveal mb-12 opacity-0 animate-fade-up stagger-2">
              <img
                src={aboutPortrait}
                alt="Portrait of the photographer"
                className="w-full max-w-lg aspect-[4/5] object-cover"
              />
            </div>

            {/* Bio */}
            <div className="prose prose-lg max-w-2xl space-y-6 opacity-0 animate-fade-up stagger-3">
              <p className="editorial-body text-foreground text-lg leading-relaxed">
                Hello, I'm Kevin Sam — a travel photographer and storyteller based between Paris and wherever the light calls next.
              </p>
              
              <p className="editorial-body text-muted-foreground leading-relaxed">
                My journey with photography began in the quiet moments of a solo trip through Sweden . What started as a way to document my travels became a deeper practice of seeing — of noticing the way morning light filters through bamboo, how rain transforms a city street into a canvas, and the stories written in the lines of strangers' faces.
              </p>
              
              <p className="editorial-body text-muted-foreground leading-relaxed">
                I believe in slow travel and intentional photography. Each image in this collection represents hours of waiting, walking, and watching. There's a meditation in the patience required to capture a fleeting moment of beauty.
              </p>

              <h2 className="font-serif text-2xl font-light mt-12 mb-4">Philosophy</h2>
              
              <p className="editorial-body text-muted-foreground leading-relaxed">
                Photography, for me, isn't about the destination — it's about presence. The camera becomes a tool for deeper engagement with the world, a reason to wake before dawn and stay until the last light fades.
              </p>
              
              <p className="editorial-body text-muted-foreground leading-relaxed">
                Through World and Wonders, I share not just photographs, but the stories behind them — the cultures, the people, the quiet moments that define a place far more than any landmark could.
              </p>

              <h2 className="font-serif text-2xl font-light mt-12 mb-4">Work With Me</h2>
              
              <p className="editorial-body text-muted-foreground leading-relaxed">
                I'm available for editorial commissions, brand partnerships, and photography workshops. If you're interested in collaborating or licensing my work, please reach out through the contact links.
              </p>
            </div>

            {/* Experience */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-b border-border opacity-0 animate-fade-up stagger-4">
              <div>
                <p className="font-serif text-4xl font-light">20</p>
                <p className="editorial-caption mt-2">Countries</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-light">4</p>
                <p className="editorial-caption mt-2">Years</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-light">10</p>
                <p className="editorial-caption mt-2">Stories</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-light">2k</p>
                <p className="editorial-caption mt-2">Followers</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <SocialSidebar />
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;

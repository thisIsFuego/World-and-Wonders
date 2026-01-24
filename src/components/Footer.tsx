import { Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-16 md:py-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="font-serif text-2xl font-light">
              World and Wonders 
            </Link>
            <p className="editorial-body text-muted-foreground max-w-xs">
              Capturing moments, sharing stories, and exploring the world one frame at a time.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-6"> {/* Plus d'espace sous le titre pour l'aérer */}
            <h4 className="editorial-caption text-xs uppercase tracking-[0.3em] font-bold text-foreground">
              Navigate
            </h4>
            <div className="flex flex-col gap-10"> {/* Liens plus espacés et plus grands */}
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sl">
                Stories
              </Link>
              <Link to="/gallery" className="text-muted-foreground hover:text-foreground transition-colors text-sl">
                Gallery
              </Link>
              <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sl">
                About
              </Link>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-10">
            <h4 className="editorial-caption text-xs uppercase tracking-[0.3em] font-bold text-foreground">
              Connect
            </h4>
            <div className="flex gap-10"> {/* Icônes plus grandes et plus éloignées */}
             <a
              href="https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fdirect%2Ft%2F117040113021683%2F%3F__coig_login%3D1#"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-border bg-secondary/20 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm inline-flex items-center justify-center"
              aria-label="Instagram"
            >
              <Instagram size={22} strokeWidth={1.5} />
            </a>
              <a
                href="https://x.com/i/flow/login?redirect_after_login=%2Fhome"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-border bg-secondary/20 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                aria-label="Twitter"
              >
                <Twitter size={22} strokeWidth={1.5} />
              </a>
            <a
                href="mailto:kevintatienou@gmail.com"
                className="p-3 rounded-xl border border-border bg-secondary/20 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm inline-flex items-center justify-center"
                aria-label="Email"
              >
                <Mail size={22} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} World and Wonders. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with passion and dedication
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

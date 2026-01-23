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
          <div className="space-y-4">
            <h4 className="editorial-caption">Navigate</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Stories
              </Link>
              <Link to="/gallery" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Gallery
              </Link>
              <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                About
              </Link>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="editorial-caption">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-full border border-border hover:bg-secondary transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full border border-border hover:bg-secondary transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full border border-border hover:bg-secondary transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} World and Wonders. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with intention and wanderlust
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

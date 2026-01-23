import { Instagram, Twitter, Youtube, Mail, Linkedin } from 'lucide-react';

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const SocialSidebar = () => {
  const socialLinks: SocialLink[] = [
    { icon: <Instagram size={20} />, href: 'https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fdirect%2Ft%2F117040113021683%2F%3F__coig_login%3D1#', label: 'Instagram' },
    { icon: <Twitter size={20} />, href: 'https://x.com/i/flow/login?redirect_after_login=%2Fhome', label: 'Twitter' },
    // { icon: <Youtube size={20} />, href: '#', label: 'YouTube' },
    // { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
    { icon: <Mail size={20} />, href: '#', label: 'Email' },
  ];

  return (
    <div className="sticky top-32">
      <h4 className="editorial-caption mb-6">Connect</h4>
      
      <div className="flex flex-col gap-3">
        {socialLinks.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-secondary hover:border-transparent transition-all duration-300 group opacity-0 animate-slide-in-right"
            style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            aria-label={link.label}
          >
            <span className="text-muted-foreground group-hover:text-foreground transition-colors">
              {link.icon}
            </span>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {link.label}
            </span>
          </a>
        ))}
      </div>

      <div className="mt-12 p-6 bg-secondary/50 rounded-lg">
        <h4 className="font-serif text-lg mb-2">Newsletter</h4>
        <p className="text-sm text-muted-foreground mb-4">
          Get monthly stories and photography tips delivered to your inbox.
        </p>
        <input
          type="email"
          placeholder="your@email.com"
          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
        />
        <button className="w-full mt-3 px-4 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default SocialSidebar;

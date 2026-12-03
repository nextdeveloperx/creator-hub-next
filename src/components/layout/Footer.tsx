import { Link, useLocation } from 'react-router-dom';
import { Github, Youtube, Linkedin, Sparkles } from 'lucide-react';
import { BusinessLine } from './BusinessLine';

export function Footer() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `text-sm transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block ${
      isActive(path) ? 'text-primary font-medium' : 'text-muted-foreground'
    }`;

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <img src="/logo.png" alt="NextDeveloper logo" className="w-9 h-9 rounded-lg object-contain group-hover:shadow-lg group-hover:shadow-primary/25 transition-shadow" />
              <span className="text-xl font-bold glow-text">NextDeveloper</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Learn. Build. Grow. Your journey to becoming a better developer starts here.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:scale-110 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-destructive hover:scale-110 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:scale-110 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className={linkClass('/services')}>Services</Link></li>
              <li><Link to="/support" className={linkClass('/support')}>Support Me</Link></li>
              <li><Link to="/about" className={linkClass('/about')}>About</Link></li>
              <li><Link to="/contact" className={linkClass('/contact')}>Contact</Link></li>
              <li><Link to="/membership" className={linkClass('/membership')}>Membership</Link></li>
              <li><Link to="/shop" className={linkClass('/shop')}>Shop</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/blog" className={linkClass('/blog')}>Blog</Link></li>
              <li><Link to="/tutorials" className={linkClass('/tutorials')}>Tutorials</Link></li>
              <li><Link to="/docs" className={linkClass('/docs')}>Documentation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/privacy" className={linkClass('/privacy')}>Privacy Policy</Link></li>
              <li><Link to="/terms" className={linkClass('/terms')}>Terms of Service</Link></li>
              <li><Link to="/refund" className={linkClass('/refund')}>Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 NextDeveloper. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Crafted to help you become a top 1% developer.
          </p>
        </div>

        <BusinessLine className="mt-6 text-center" />
      </div>
    </footer>
  );
}

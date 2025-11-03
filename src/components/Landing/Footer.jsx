import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-primary-dark border-t border-white/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold neon-text mb-4">Gate2Pay</h3>
            <p className="text-text/70">
              Your trusted payment gateway for gambling business.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-text/70">
              <li><a href="#" className="hover:text-accent transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-text/70">
              <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-text/70">
              <li><a href="mailto:support@gate2pay.com" className="hover:text-accent transition-colors">support@gate2pay.com</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Telegram</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Discord</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-text/70">
          <p>© 2025 Gate2Pay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


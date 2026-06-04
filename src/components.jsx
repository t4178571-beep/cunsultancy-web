import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold tracking-tighter">Elevate<span className="text-accent">Consulting</span></Link>
          </div>
          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors duration-300 ${isActive(link.path) ? 'text-accent border-b-2 border-accent' : 'hover:text-accent'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="hidden md:block">
            <Link to="/contact" className="bg-accent text-primary px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-all shadow-lg hover:shadow-xl">
              Book a Call
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-accent">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-primary pb-4 px-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block py-2 ${isActive(link.path) ? 'text-accent' : 'text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block mt-4 bg-accent text-primary text-center py-2 rounded-full font-semibold">
            Book a Call
          </Link>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">Elevate<span className="text-accent">Consulting</span></h3>
          <p className="text-gray-400 text-sm">Empowering businesses to reach their full potential through strategic insights and actionable solutions.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Mumbai, India</li>
            <li>+91 98765 43210</li>
            <li>hello@elevateconsulting.com</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 text-accent">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-2">Subscribe for latest updates.</p>
          <div className="flex">
            <input type="email" placeholder="Email" className="px-3 py-2 rounded-l-md w-full text-black outline-none" />
            <button className="bg-accent text-primary px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-400 transition-colors">Join</button>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Elevate Consulting. All rights reserved.
      </div>
    </footer>
  );
};

export const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50 flex items-center justify-center group"
    >
      <MessageCircle size={28} />
      <span className="absolute right-16 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
        Chat with us
      </span>
    </a>
  );
};

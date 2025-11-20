import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const socialLinks = [
  { 
    icon: <Facebook size={20} />, 
    href: "https://www.facebook.com",
    label: "Facebook"
  },
  { 
    icon: <Instagram size={20} />, 
    href: "https://www.instagram.com/sinceauraagency/",
    label: "Instagram"
  },
  { 
    icon: <Twitter size={20} />, 
    href: "https://x.com/sinceauraagency",
    label: "Twitter"
  },
  { 
    icon: <Linkedin size={20} />, 
    href: "https://www.linkedin.com/in/mohammed-daniyal-raza-aa26b22ba/",
    label: "LinkedIn"
  }
];

export const Footer = () => {
  return (
    <footer className="bg-black py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Since Aura</h3>
            <p className="text-gray-400">
              Crafting digital excellence and transforming businesses through innovative solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'Projects', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>sinceauraagency@gmail.com</li>
              <li>+92 347 2374272</li>
              <li>+92 320 9269618</li>
              <li>Main Azizabad 8 No,<br /> Karachi, PK </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2 }}
                  className="bg-gray-900 p-2 rounded-full hover:bg-gray-800 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Since Aura Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
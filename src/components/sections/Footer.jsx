import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, FacebookIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';

const Footer = () => {
  const footerLinks = {
    Formations: [
      'Prothésiste Ongulaire',
      'Pose Cil à Cil',
      'Volume Russe',
      'Nail Art',
      'Business',
    ],
    'À propos': [
      'Notre histoire',
      'Notre équipe',
      'Certifications',
      'Presse',
      'Carrières',
    ],
    Aide: [
      'FAQ',
      'Contact',
      'Livraison',
      'Retours',
      'CGV',
    ],
  };

  const socialLinks = [
    { icon: InstagramIcon, href: '#' },
    { icon: YoutubeIcon, href: '#' },
    { icon: FacebookIcon, href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-b from-text-dark to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-serif font-bold">
              <span className="text-primary">K BEAUTY</span> ACADEMY
            </h3>
            <p className="text-gray-400 text-sm">
              La référence des formations beauté professionnelles en France
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4"
            >
              <h4 className="font-semibold text-lg">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-primary transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 pt-8 border-t border-white/10"
        >
          <div className="max-w-xl mx-auto text-center space-y-4">
            <h4 className="text-xl font-serif font-semibold">
              Restez informée de nos nouvelles formations
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-primary"
              />
              <Button className="bg-primary hover:bg-primary/90">
                S'inscrire
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <Mail className="w-4 h-4 text-primary" />
            contact@kbeauty.academy
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <Phone className="w-4 h-4 text-primary" />
            +33 1 23 45 67 89
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            Paris, France
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 pt-8 border-t border-white/10 text-center text-gray-400 text-sm"
        >
          <p>© 2026 K Beauty Academy. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, Star, ArrowRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const Hero = () => {
  const floatingCards = [
    { value: '+2500', label: 'élèves formées' },
    { value: '98%', label: 'satisfaction' },
    { value: '100%', label: 'réussite' },
  ];

  const advantages = [
    { icon: GraduationCap, text: 'Formations certifiées' },
    { icon: Award, text: 'Certification reconnue' },
    { icon: Users, text: 'Accompagnement' },
  ];

  return (
    <section className="pt-32 pb-5 lg:pt-40 lg:pb-5 overflow-hidden bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <Badge>DEVENEZ EXPERTE</Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
              Prothésiste<br />
              <span className="text-primary">Ongulaire</span> & Experte<br />
              Cils
            </h1>
            
            <p className="text-lg text-text-gray max-w-lg">
              Formations professionnelles 100% pratiques, accessibles et rentables.
            </p>

            {/* Advantages */}
            <div className="flex flex-wrap gap-6">
              {advantages.map((advantage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 text-text-dark"
                >
                  <advantage.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{advantage.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button icon>Voir nos formations</Button>
              <Button variant="secondary">Réserver un appel</Button>
            </div>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
                ].map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Student ${i + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="font-semibold ml-1">4.9/5</span>
              </div>
              <span className="text-sm text-text-gray">
                +1500 élèves déjà formées avec succès
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Image with Floating Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop"
                alt="Beauty Professional"
                className="rounded-3xl shadow-soft-lg w-full object-cover"
              />
            </motion.div>

            {/* Floating Stats Cards */}
            <div className="absolute left-4 top-1/4 space-y-3 z-20">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20, y: 0 }}
                  animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
                  transition={{ 
                    opacity: { delay: 0.4 + index * 0.1 },
                    x: { delay: 0.4 + index * 0.1 },
                    y: { duration: 3, repeat: Infinity, delay: index * 0.2 }
                  }}
                  className="bg-primary-light/90 backdrop-blur-sm px-4 py-3 rounded-xl shadow-soft"
                >
                  <p className="text-2xl font-bold text-primary">{card.value}</p>
                  <p className="text-xs text-text-dark">{card.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Floating Product Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{ 
                opacity: { delay: 0.6 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute right-4 bottom-1/4 bg-white p-4 rounded-2xl shadow-soft-lg z-20 max-w-[200px]"
            >
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100&h=100&fit=crop"
                alt="Nails"
                className="w-full h-20 object-cover rounded-lg mb-3"
              />
              <p className="text-xs font-semibold text-text-dark mb-1">
                Formation Prothésiste Ongulaire
              </p>
              <p className="text-xs text-text-gray mb-2">2 JOURS INTENSIFS</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary">300€</span>
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </motion.div>

            {/* Social Icons */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
              {[
                { icon: InstagramIcon, label: 'Instagram' },
                { icon: YoutubeIcon, label: 'YouTube' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white rounded-full shadow-soft flex items-center justify-center text-text-dark hover:text-primary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PromoBanner = () => {
  return (
    <section className="py-8 lg:py-10 bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 lg:p-10 shadow-soft-lg relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider">
                OFFRE LIMITÉE
              </span>
              
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-text-dark leading-tight">
                Formation Prothésiste Ongulaire
              </h2>
              
              <div className="flex items-baseline gap-3">
                <span className="text-5xl lg:text-6xl font-bold text-primary">300€</span>
                <span className="text-xl lg:text-2xl text-text-gray line-through">350€</span>
              </div>
              
              <div className="flex flex-wrap gap-4 text-xs text-text-gray">
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-primary" />
                  Promotion valable jusqu'au 31 Mais seulement
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-primary" />
                  Certifications
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3 text-primary" />
                  Support inclus
                </span>
              </div>
              
              <button className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-text-dark rounded-full hover:bg-black transition-colors">
                Réserver maintenant
              </button>
            </motion.div>

            {/* Right Images */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-3 justify-center relative"
            >
              {[
                'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=180&h=220&fit=crop',
                'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=180&h=220&fit=crop',
                'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=180&h=220&fit=crop',
              ].map((img, index) => (
                <motion.img
                  key={index}
                  src={img}
                  alt={`Promo ${index + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="w-32 h-40 lg:w-44 lg:h-52 object-cover rounded-2xl shadow-soft"
                />
              ))}
              
              {/* Round Promo Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -right-2 -top-2 w-20 h-20 lg:w-24 lg:h-24 bg-primary rounded-full flex items-center justify-center shadow-soft-lg"
              >
                <span className="text-white font-bold text-lg lg:text-xl">-50€</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;

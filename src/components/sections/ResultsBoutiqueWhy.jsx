import { motion } from 'framer-motion';
import { Check, ArrowRight, ShoppingCart, Star } from 'lucide-react';
import { boutiqueProducts } from '../../data/formations';

const ResultsBoutiqueWhy = () => {
  const whyUsItems = [
    'Formations 100% pratiques',
    'Petits groupes (max 8 élèves)',
    'Certification incluse',
    'Support post-formation',
    'Matériel professionnel fourni',
    'Réseau d\'alumni actif',
  ];

  return (
    <section id="boutique" className="py-9 lg:py-9 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Before/After - Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 shadow-soft"
          >
            <h3 className="text-xl font-serif font-bold text-text-dark mb-4">
              Résultats de nos élèves
            </h3>
            
            {/* Two side-by-side images */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&h=250&fit=crop"
                  alt="Avant"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <span className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded">AVANT</span>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200&h=250&fit=crop"
                  alt="Après"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <span className="absolute bottom-2 left-2 bg-primary text-white text-[10px] px-2 py-0.5 rounded">APRÈS</span>
              </div>
            </div>

            {/* Student avatars */}
            <div className="flex items-center gap-2 mb-3">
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
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-xs font-semibold text-text-dark ml-1">4.9/5</span>
              </div>
            </div>

            <p className="text-xs text-text-gray mb-4">
              +1500 élèves satisfaites de leurs résultats
            </p>

            <button className="text-xs font-medium text-primary hover:underline flex items-center gap-1">
              Voir tous les témoignages
              <ArrowRight className="w-3 h-3" />
            </button>
          </motion.div>

          {/* Boutique - Center Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 shadow-soft"
          >
            <h3 className="text-xl font-serif font-bold text-text-dark mb-4">
              Notre Boutique
            </h3>
            
            <div className="space-y-3 mb-4">
              {boutiqueProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-14 h-14 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-text-dark truncate">
                      {product.title}
                    </h4>
                    <p className="text-xs text-text-gray">Kit professionnel</p>
                    <p className="text-sm font-bold text-primary">{product.price}</p>
                  </div>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary/90 transition-colors flex-shrink-0">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>

            <button className="w-full py-2.5 text-sm font-medium text-text-dark border-2 border-text-dark rounded-full hover:bg-text-dark hover:text-white transition-all duration-300">
              Voir toute la boutique
            </button>
          </motion.div>

          {/* Why Choose Us - Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary-light rounded-2xl p-8 shadow-soft"
          >
            <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
              POURQUOI NOUS CHOISIR
            </span>
            
            <ul className="space-y-3 mb-6">
              {whyUsItems.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 text-text-dark"
                >
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>

            <button className="w-full py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-colors shadow-soft">
              Commencer maintenant
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResultsBoutiqueWhy;

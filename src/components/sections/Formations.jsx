import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { formations } from '../../data/formations';

const Formations = () => {
  return (
    <section id="formations" className="py-6 lg:py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4"
        >
          <div className="flex-1">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              NOS FORMATIONS PHARES
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold leading-tight text-text-dark">
              Des formations concrètes pour un métier{' '}
              <span className="text-primary">rentable</span>
            </h2>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-text-dark border-2 border-text-dark rounded-full hover:bg-text-dark hover:text-white transition-all duration-300 whitespace-nowrap">
            Voir toutes les formations
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-100 shadow-soft overflow-hidden group hover:shadow-soft-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={formation.image}
                  alt={formation.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {formation.badge && (
                  <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-semibold px-2 py-1 rounded-md uppercase tracking-wide">
                    {formation.badge}
                  </span>
                )}
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="text-base font-serif font-semibold text-text-dark mb-1 leading-tight">
                  {formation.title}
                </h3>
                <p className="text-[11px] uppercase text-text-gray font-medium mb-3 tracking-wide">
                  {formation.subtitle}
                </p>
                
                <div className="space-y-1.5 mb-4">
                  {formation.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-text-gray">
                      <Check className="w-3 h-3 text-primary flex-shrink-0" />
                      <span className="leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-lg font-bold text-primary">{formation.price}</span>
                  <button className="px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-full hover:bg-primary/90 transition-colors">
                    Réserver ma place
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Formations;

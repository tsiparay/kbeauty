import { motion } from 'framer-motion';
import { InstagramIcon } from '../ui/SocialIcons';
import { instagramImages } from '../../data/formations';

const InstagramStrip = () => {
  return (
    <section className="py-8 lg:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-6 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-2">
              SUIVEZ-NOUS SUR INSTAGRAM
            </span>
            <h2 className="text-2xl lg:text-3xl font-serif font-bold text-text-dark">
              @kbeauty.academy
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            <InstagramIcon className="w-5 h-5" />
            Nous suivre
          </a>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {instagramImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ scale: 1.05 }}
              className="aspect-square overflow-hidden rounded-lg"
            >
              <img src={img} alt={`Instagram ${index + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramStrip;

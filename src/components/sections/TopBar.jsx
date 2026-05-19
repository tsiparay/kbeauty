import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const TopBar = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-50 bg-primary-light py-2.5"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <span className="text-sm text-text-dark">
                  🎁 OFFRE DE LANCEMENT : -10% sur toutes nos formations jusqu'au 31 Mai !{' '}
                  <a href="#" className="underline font-semibold hover:text-primary transition-colors">
                    Découvrir l'offre
                  </a>
                </span>
              </div>
              <button
                onClick={onClose}
                className="ml-4 p-1 hover:bg-white/50 rounded-full transition-colors"
                aria-label="Fermer"
              >
                <X className="w-4 h-4 text-text-dark" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TopBar;

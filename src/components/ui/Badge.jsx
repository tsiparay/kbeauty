import { motion } from 'framer-motion';

const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-primary-light text-text-dark',
    primary: 'bg-primary text-white',
    outline: 'border-2 border-primary text-primary',
    bestseller: 'bg-primary text-white',
  };
  
  return (
    <motion.span
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );
};

export default Badge;

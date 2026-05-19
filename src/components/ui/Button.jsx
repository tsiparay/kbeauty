import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white shadow-soft hover:shadow-soft-lg',
    secondary: 'bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white',
    outline: 'border-2 border-text-dark text-text-dark hover:bg-text-dark hover:text-white',
    dark: 'bg-text-dark hover:bg-text-dark/90 text-white',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {icon && <ArrowRight className="ml-2 w-4 h-4" />}
    </motion.button>
  );
};

export default Button;

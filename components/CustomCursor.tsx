import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as Element).closest('a, button, [data-hoverable]')) {
        setIsHovering(true);
      }
    };
    
    const handleMouseOut = (e: MouseEvent) => {
       if ((e.target as Element).closest('a, button, [data-hoverable]')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);
  
  const cursorVariants = {
    default: {
      scale: 1,
      transition: { type: 'spring', stiffness: 500, damping: 30 }
    },
    hovering: {
      scale: 2.5,
      backgroundColor: 'rgba(79, 70, 229, 0.4)',
      transition: { type: 'spring', stiffness: 500, damping: 30 }
    }
  };

  return (
    <>
      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-8 h-8 rounded-full bg-indigo-500/80 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: position.x - 16, y: position.y - 16 }}
        variants={cursorVariants}
        animate={isHovering ? "hovering" : "default"}
      />
       <motion.div
        className="hidden lg:block fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: position.x-4, y: position.y-4 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
      />
    </>
  );
};

export default CustomCursor;
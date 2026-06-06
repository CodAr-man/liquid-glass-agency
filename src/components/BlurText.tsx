import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({ text, className, delay = 0 }) => {
  const words = text.split(' ');

  return (
    <div className={cn("block", className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ filter: 'blur(12px)', opacity: 0, y: 30 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1.2,
            delay: delay / 1000 + i * 0.1,
            ease: [0.21, 0.47, 0.32, 0.98]
          }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface SectionHeaderProps {
  label: string;
  headline: React.ReactNode;
  supportingText?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  headline,
  supportingText,
  align = 'left',
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-left',
        className
      )}
    >
      <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[hsl(var(--muted-foreground))] font-medium tabular-nums">
        <span>{label}</span>
      </div>
      <h2
        className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-normal leading-[1.03] tracking-[-0.015em] text-white max-w-4xl"
        style={{ textWrap: 'balance' }}
      >
        {headline}
      </h2>
      {supportingText && (
        <p className="text-base sm:text-lg text-[hsl(var(--muted-foreground))] leading-relaxed max-w-2xl font-normal">
          {supportingText}
        </p>
      )}
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'motion/react';

interface CompendiumSectionProps {
  chapter: string;
  title: string;
  subtitle?: string;
  content: string;
  quote?: string;
  quoteAuthor?: string;
  number?: string;
}

export const CompendiumSection: React.FC<CompendiumSectionProps> = ({
  chapter,
  title,
  subtitle,
  content,
  quote,
  quoteAuthor,
  number
}) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="py-24 border-b border-ink/10 relative overflow-hidden"
    >
      {number && (
        <div className="absolute top-0 right-0 font-serif text-[200px] font-black opacity-[0.03] leading-none select-none pointer-events-none">
          {number}
        </div>
      )}
      
      <div className="max-w-3xl mx-auto px-6">
        <div className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-50 mb-4">
          {chapter}
        </div>
        
        <h2 className="font-serif text-5xl md:text-6xl font-medium mb-4 leading-tight">
          {title}
        </h2>
        
        {subtitle && (
          <p className="font-serif italic text-xl md:text-2xl opacity-60 mb-12 leading-relaxed">
            {subtitle}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-12">
            <p className="font-serif text-lg md:text-xl leading-relaxed text-ink/80 whitespace-pre-line">
              {content}
            </p>
          </div>
        </div>

        {quote && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="mt-16 pl-8 border-l-2 border-ink/20"
          >
            <blockquote className="font-serif italic text-2xl md:text-3xl text-ink/70 leading-snug">
              “{quote}”
            </blockquote>
            {quoteAuthor && (
              <cite className="block mt-4 font-mono text-[10px] tracking-widest uppercase not-italic opacity-50">
                — {quoteAuthor}
              </cite>
            )}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

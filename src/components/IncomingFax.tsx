import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download } from 'lucide-react';

export const IncomingFax = () => {
  const [isIncoming, setIsIncoming] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const trigger = setInterval(() => {
      if (!isIncoming) setIsIncoming(true);
    }, 15000);
    return () => clearInterval(trigger);
  }, [isIncoming]);

  useEffect(() => {
    if (isIncoming) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsIncoming(false);
              setProgress(0);
            }, 3000);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isIncoming]);

  return (
    <AnimatePresence>
      {isIncoming && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <div className="bg-white border-2 border-ink p-6 shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] w-80">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-ink text-paper p-2 rounded">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-tighter">Incoming Transmission</h4>
                <p className="font-mono text-[10px] opacity-50">FROM: +44 20 7946 0123</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="h-1 bg-ink/10 w-full overflow-hidden">
                <motion.div 
                  className="h-full bg-ink"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] uppercase">
                <span>Receiving Page 1/1</span>
                <span>{progress}%</span>
              </div>
            </div>

            {progress === 100 && (
              <motion.a
                href="/faxmachine_compendium.pdf"
                download
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 w-full bg-ink text-paper py-2 font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-ink/90 transition-colors"
              >
                <Download size={12} />
                Download PDF
              </motion.a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

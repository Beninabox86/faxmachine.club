import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Wifi, Activity, Check, AlertCircle } from 'lucide-react';

export const FaxHandshake = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: Phone, label: 'DIALING...', color: 'text-ink' },
    { icon: Wifi, label: 'HANDSHAKE (T.30)...', color: 'text-ink' },
    { icon: Activity, label: 'NEGOTIATING SPEED...', color: 'text-ink' },
    { icon: Check, label: 'CONNECTED', color: 'text-thermal-blue' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="font-mono text-[10px] tracking-widest uppercase flex flex-col gap-2 p-4 border border-ink/10 bg-white/50 backdrop-blur-sm rounded-lg">
      <div className="flex items-center justify-between mb-2 border-b border-ink/5 pb-1">
        <span>MODEM STATUS</span>
        <span className="text-modem-green animate-pulse">● LIVE</span>
      </div>
      {steps.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ 
            opacity: i <= step ? 1 : 0.2,
            x: i <= step ? 0 : -10,
            color: i === step ? 'var(--color-ink)' : i < step ? 'var(--color-thermal-blue)' : 'rgba(26,26,26,0.2)'
          }}
          className="flex items-center gap-3"
        >
          <s.icon size={12} className={i === step ? 'animate-pulse' : ''} />
          <span>{s.label}</span>
          {i < step && <Check size={10} className="ml-auto" />}
        </motion.div>
      ))}
    </div>
  );
};

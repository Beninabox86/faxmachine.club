import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Cpu, HardDrive, Printer } from 'lucide-react';

export const HardwareGrid = () => {
  const hardware = [
    {
      icon: Printer,
      title: "Vintage Fax Machines",
      desc: "Authentic thermal or inkjet hardware. Thermal is preferred for that authentic 'fade' over time.",
      tag: "PREFERRED"
    },
    {
      icon: Cpu,
      title: "Modem Intermediary",
      desc: "A dedicated device connecting RJ45 to Wi-Fi, routing faxes via custom addressing protocols.",
      tag: "TECHNICAL"
    },
    {
      icon: HardDrive,
      title: "Direct-to-Print",
      desc: "A system where printers are 'enrolled' in a service, establishing a protocol to receive and print.",
      tag: "MODERN"
    },
    {
      icon: Monitor,
      title: "Digital Instance",
      desc: "A self-governed Mastodon instance for the federated skeleton of the club.",
      tag: "SKELETON"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 border border-ink/10">
      {hardware.map((item, i) => (
        <motion.div 
          key={i}
          whileHover={{ backgroundColor: "rgba(26, 26, 26, 0.02)" }}
          className="bg-paper p-8 flex flex-col gap-6"
        >
          <div className="flex justify-between items-start">
            <item.icon size={24} strokeWidth={1.5} />
            <span className="font-mono text-[9px] tracking-widest border border-ink/20 px-2 py-0.5 rounded-full opacity-50">
              {item.tag}
            </span>
          </div>
          <div>
            <h3 className="font-serif text-xl font-medium mb-2">{item.title}</h3>
            <p className="font-serif text-sm opacity-70 leading-relaxed">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

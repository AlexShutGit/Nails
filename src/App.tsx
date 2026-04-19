/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { useState } from "react";

// Initial configuration - You can change these links here!
const DEFAULT_CONFIG = {
  profile1: {
    name: "Мастер Анна",
    photo: "https://f2.dikidi.net/c18/v17652/2asgd8c434.jpg",
    link: "https://dikidi.net/1235668",
  },
  profile2: {
    name: "Мастер Ирина",
    photo: "https://f1.dikidi.net/c10/v9310/6atouktpmk.jpg",
    link: "https://dikidi.net/1375642?p=0.pi&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZnRzaARSJCBleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafOUYvTzw7eQqMbj2tMYOP4jLQ2Nnp0_rX6aUDq4DPImNf4uyjk5V3CDBwiww_aem_qt87_b2qDeykbroDft3PNg",
  }
};

export default function App() {
  const [config] = useState(DEFAULT_CONFIG);

  return (
    <div className="min-h-screen bg-brand-cream relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-olive/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[30%] h-[30%] bg-brand-gold/5 rounded-full blur-3xl" />

      <main className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        {/* Header Section */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="serif text-5xl md:text-6xl text-brand-olive mb-4 font-light italic">
              Studio Beauty
            </h1>
            <div className="w-24 h-[1px] bg-brand-olive/30 mx-auto mb-6" />
            <p className="text-brand-olive/80 uppercase tracking-[0.2em] text-xs font-medium">
              Маникюр • Педикюр • Наращивание
            </p>
          </motion.div>
        </header>

        {/* Master Selection Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-8">
          {/* Master 1 */}
          <MasterCard profile={config.profile1} delay={0.2} />
          
          {/* Master 2 */}
          <MasterCard profile={config.profile2} delay={0.4} />
        </div>

        {/* Footer info */}
        <footer className="mt-20 text-center border-t border-brand-olive/10 pt-12">
          <p className="serif text-sm text-brand-olive/60 italic">
            Создаем красоту в каждом движении
          </p>
        </footer>
      </main>

      {/* Decorative Texture/Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
    </div>
  );
}

function MasterCard({ profile, delay }: { profile: typeof DEFAULT_CONFIG.profile1; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className="flex"
    >
      <a
        href={profile.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col w-full relative overflow-hidden rounded-2xl md:rounded-[2rem] bg-white shadow-lg shadow-brand-olive/5 transition-all hover:shadow-xl"
      >
        <div className="aspect-square md:aspect-[3/4] overflow-hidden">
          <img
            src={profile.photo}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        
        <div className="p-3 md:p-8 text-center flex flex-col items-center justify-between flex-grow">
          <h3 className="serif text-lg md:text-2xl text-brand-olive mb-3 md:mb-6 group-hover:text-brand-gold transition-colors line-clamp-1">
            {profile.name}
          </h3>
          <div className="inline-flex items-center gap-1 md:gap-2 px-3 py-2 md:px-8 md:py-3 bg-brand-olive text-white rounded-full text-[10px] md:text-sm font-medium transition-all group-hover:bg-brand-olive/90 whitespace-nowrap">
            <Calendar size={12} className="md:w-[14px] md:h-[14px]" />
            Записаться
          </div>
        </div>
      </a>
    </motion.div>
  );
}

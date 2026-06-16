import { motion } from 'motion/react';
import { ChefHat } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-32 bg-brand-green overflow-hidden">
      {/* Background Image Overlay for texture */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-gold/20 mb-6 md:mb-8 border border-brand-gold/30">
            <ChefHat className="w-8 h-8 md:w-10 md:h-10 text-brand-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 md:mb-8 leading-tight">
            ابدئي بإعداد أشهر الأطباق العربية اليوم
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-brand-cream/90 mb-10 md:mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            لا تدعي حيرة كل يوم تقف عائقاً أمام استمتاعك بالطهو. ابدئي الآن باكتشاف أشهر الوصفات العربية التي ستسعد عائلتك وضيوفك.
          </p>
          
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto bg-brand-gold text-brand-green font-bold text-xl md:text-2xl px-10 md:px-12 py-4 md:py-5 rounded-full shadow-lg shadow-brand-gold/20 hover:bg-yellow-400 transition-all duration-300 inline-block"
          >
            احصلي على الدليل فوراً
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

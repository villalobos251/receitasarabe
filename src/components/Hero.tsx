import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-brand-green">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://back-white-iwmkdhdp.edgeone.app/Kabsa.png"
          alt="مائدة طعام عربية تقليدية - كبسة"
          className="w-full h-full object-cover object-center"
          fetchpriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Ebook Mockup (Mobile: Top, Desktop: Left side in RTL, visually right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-[260px] sm:max-w-sm md:max-w-md mx-auto order-first lg:order-last mb-8 lg:mb-0"
          >
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src="https://capable-lime-5sr6sgqf.edgeone.app/ebook.png"
                alt="دليل الطبخ العربي"
                className="w-full h-auto drop-shadow-2xl"
                style={{ transform: "rotateY(-10deg) rotateX(5deg)" }}
              />
              {/* Soft glow behind the book */}
              <div className="absolute inset-0 bg-brand-gold/20 blur-3xl rounded-full -z-10 transform scale-90"></div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-right flex flex-col items-center lg:items-start"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-brand-gold/30 text-brand-gold border border-brand-gold/40 text-sm font-medium mb-6 backdrop-blur-sm">
              دليل الأصالة العربية
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6 drop-shadow-md">
              اجعلي مائدتك أكثر تميزاً مع أشهر الأطباق العربية التقليدية التي تحبها العائلات العربية
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 font-light leading-relaxed mb-8 md:mb-10 max-w-3xl drop-shadow">
              تعلمي تحضير أشهر الوصفات العربية الأصيلة مثل الكبسة والمندي والكنافة وغيرها من الأطباق المحبوبة بخطوات سهلة وواضحة.
            </p>
            
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center justify-center gap-3 bg-brand-gold text-brand-green font-bold text-lg md:text-xl px-6 sm:px-10 py-4 md:py-5 rounded-full shadow-lg hover:shadow-xl hover:shadow-brand-gold/30 hover:bg-yellow-400 transition-all duration-300 w-full sm:w-auto"
            >
              <span>ابدئي بإعداد أشهر الأطباق العربية اليوم</span>
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

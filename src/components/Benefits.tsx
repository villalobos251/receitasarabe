import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    "تعلمي أشهر الوصفات التي تطلبها العائلات العربية",
    "قدمي أطباقاً مميزة للضيوف والمناسبات",
    "وصفات مجربة بخطوات واضحة",
    "توفير الوقت في البحث عن وصفات متفرقة",
    "جمع أشهر الأطباق العربية في دليل واحد"
  ];

  return (
    <section className="py-24 bg-brand-green relative overflow-hidden">
      {/* Decorative pattern/elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-beige opacity-5 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2"
        >
          <img 
            src="https://capable-lime-5sr6sgqf.edgeone.app/ebook.png" 
            alt="تحضير الطعام بمتعة" 
            className="rounded-2xl drop-shadow-2xl max-w-[280px] sm:max-w-sm md:max-w-md mx-auto"
            style={{ transform: "rotateY(-10deg) rotateX(5deg)" }}
          />
        </motion.div>

        <div className="lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-8 text-center lg:text-right"
          >
            لماذا هذا الدليل مميز؟
          </motion.h2>

          <ul className="space-y-6">
            {benefits.map((benefit, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-3 md:gap-4 bg-brand-green-light/30 p-4 rounded-xl border border-white/5"
              >
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-brand-gold" />
                </div>
                <p className="text-brand-cream/90 text-lg md:text-xl lg:text-2xl leading-relaxed">{benefit}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

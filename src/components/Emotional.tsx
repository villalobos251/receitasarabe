import { motion } from 'motion/react';

export default function Emotional() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <img 
            src="https://back-white-iwmkdhdp.edgeone.app/Fatayer.png" 
            alt="عائلة تجتمع حول المائدة" 
            className="rounded-2xl shadow-xl border border-brand-beige/30"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 text-right lg:pl-10"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-brand-green mb-6 leading-tight">
            كل طبق يحمل قصة وذكرى
          </h2>
          <div className="w-16 h-1 bg-brand-gold mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light mb-4">
            الطعام العربي ليس مجرد وصفات، بل هو جزء من الكرم والضيافة واللحظات التي تجمع العائلة والأصدقاء حول المائدة.
          </p>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
            هدف هذا الدليل هو مساعدتك على تقديم هذه الأطباق الأصيلة بسهولة وثقة.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

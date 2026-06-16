import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-16 bg-brand-cream">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white p-8 md:p-10 rounded-2xl shadow-sm border-2 border-brand-gold/30"
        >
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full bg-brand-gold flex items-center justify-center shadow-lg relative">
               <ShieldCheck className="w-12 h-12 text-white" />
            </div>
          </div>
          <div className="text-center md:text-right">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-green mb-3">
              ضمان استرداد الأموال لمدة 7 أيام
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              إذا لم تجدي الفائدة المرجوة من الدليل، يمكنك طلب استرداد كامل للمبلغ خلال 7 أيام بكل سهولة.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

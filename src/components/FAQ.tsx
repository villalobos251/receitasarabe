import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "كيف سأحصل على الوصول إلى الدليل؟",
      a: "بمجرد إتمام الدفع، ستتلقين رسالة بريد إلكتروني تحتوي على رابط لتحميل الدليل بجميع ملفاته بصيغة PDF عالية الجودة."
    },
    {
      q: "هل يعمل على الهاتف المحمول؟",
      a: "نعم بالتأكيد! تم تصميم كل الملفات لتكون سهلة القراءة والعرض على جميع الأجهزة المحمولة، الأجهزة اللوحية، أو الحواسيب."
    },
    {
      q: "هل الدفع لمرة واحدة؟",
      a: "نعم، لن توجد أي اشتراكات شهرية أو رسوم خفية. تدفعين مرة واحدة وتحتفظين بالدليل مدى الحياة."
    },
    {
      q: "متى أستلم المحتوى؟",
      a: "تسليم المحتوى فوري. بمجرد اكتمال عملية الشراء بنجاح، سيتم توجيهك لصفحة التحميل كما ستصلك نسخة عبر البريد."
    },
    {
      q: "هل يوجد ضمان؟",
      a: "نعم، نقدم ضمان استرداد الأموال لمدة 7 أيام إذا لم تكن راضياً عن جودة المحتوى."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-4">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-brand-beige/50 rounded-2xl overflow-hidden bg-brand-cream/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-right bg-transparent focus:outline-none"
              >
                <span className="font-bold text-lg text-brand-green">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-brand-gold transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 pt-0 text-gray-600 leading-relaxed border-t border-brand-beige/20 mt-2 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

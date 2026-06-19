import { motion } from 'motion/react';
import { Check, ShieldCheck, MonitorSmartphone, Lock, Zap } from 'lucide-react';

export default function Pricing() {
  const valueStack = [
    { name: "قيمة الكتاب الرئيسي", price: "US$ 19.90" },
    { name: "دليل الحلويات العربية", price: "US$ 9.90" },
    { name: "خطة الوجبات لمدة 30 يوماً", price: "US$ 9.90" },
    { name: "قائمة التسوق المنظمة", price: "US$ 4.90" },
    { name: "دليل التوابل والنكهات العربية", price: "US$ 4.90" },
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-brand-green h-[40%]"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-8 items-center">
          
          {/* Ebook Mockup on desktop and mobile */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center relative order-first lg:order-last mb-4 lg:mb-0"
          >
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <img
                src="https://capable-lime-5sr6sgqf.edgeone.app/ebook.png"
                alt="دليل الطبخ العربي"
                className="w-full max-w-[240px] sm:max-w-[280px] md:max-w-sm drop-shadow-2xl mx-auto"
                style={{ transform: "rotateY(-10deg) rotateX(5deg)" }}
              />
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[60%] md:w-[80%] h-[20px] md:h-[30px] bg-black/20 blur-xl rounded-[100%]"></div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 border border-brand-beige/50 text-center"
          >
            <div className="inline-block py-1.5 px-5 md:px-6 rounded-full bg-red-100 text-red-600 font-bold text-base md:text-lg mb-6 border border-red-200">
              وفر اليوم US$ 39.60
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-brand-green mb-6 md:mb-8 leading-tight">
              استثمري في راحة بالك ومائدة عائلتك
            </h2>
            
            {/* Value Stack */}
            <div className="max-w-md mx-auto mb-6 md:mb-8 bg-brand-cream/50 rounded-2xl p-5 md:p-6 border border-brand-beige/40">
              <h3 className="text-lg md:text-xl font-bold text-brand-green mb-3 md:mb-4 border-b border-brand-beige/80 pb-3">تفاصيل الباقة:</h3>
              <ul className="space-y-3 md:space-y-4 text-right">
                {valueStack.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center text-gray-700 font-medium text-base md:text-lg">
                    <span>{item.name}</span>
                    <span className="font-semibold text-gray-500">{item.price}</span>
                  </li>
                ))}
                <li className="flex justify-between items-center mt-3 pt-3 md:mt-4 md:pt-4 border-t-2 border-brand-beige/80 text-lg md:text-xl font-bold text-brand-green">
                  <span>إجمالي القيمة:</span>
                  <span className="line-through text-gray-400">US$ 49.50</span>
                </li>
              </ul>
            </div>
            
            <div className="mb-6 p-5 md:p-6 bg-brand-gold/5 rounded-2xl border border-brand-gold/20">
              <p className="text-brand-gold font-bold text-lg sm:text-xl md:text-2xl mb-3 md:mb-4">احصلي على كل هذا اليوم مقابل سعر خاص</p>
              <div className="flex flex-col items-center justify-center">
                <span className="text-gray-400 line-through text-lg md:text-2xl font-medium mb-1">السعر الأصلي: US$ 49.50</span>
                <div className="flex items-baseline justify-center text-brand-green mt-2 space-x-reverse space-x-3">
                  <span className="text-xl md:text-2xl font-bold ml-1 md:ml-3">اليوم فقط:</span>
                  <span className="text-5xl sm:text-6xl md:text-7xl font-black text-brand-gold drop-shadow-sm flex items-baseline" style={{direction: "ltr"}}>
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold mr-2 text-brand-gold/80">US$</span>
                    9.90
                  </span>
                </div>
              </div>
            </div>

            {/* Country Conversion Table */}
            <div className="max-w-md mx-auto mb-6 p-4 rounded-xl bg-gray-50 border border-gray-100/80 shadow-sm text-right">
              <h4 className="font-bold text-brand-text mb-3 text-sm md:text-base border-b border-gray-200 pb-2">السعر التقريبي بعملتك المحلية:</h4>
              <ul className="space-y-3 text-sm md:text-base text-gray-700 font-medium">
                <li className="flex justify-start items-center">
                  <span className="text-xl w-8 flex-shrink-0 text-right">🇸🇦</span>
                  <span>السعودية: 37 ريال سعودي تقريباً</span>
                </li>
                <li className="flex justify-start items-center">
                  <span className="text-xl w-8 flex-shrink-0 text-right">🇦🇪</span>
                  <span>الإمارات: 36 درهم إماراتي تقريباً</span>
                </li>
                <li className="flex justify-start items-center">
                  <span className="text-xl w-8 flex-shrink-0 text-right">🇶🇦</span>
                  <span>قطر: 36 ريال قطري تقريباً</span>
                </li>
                <li className="flex justify-start items-center">
                  <span className="text-xl w-8 flex-shrink-0 text-right">🇰🇼</span>
                  <span>الكويت: 3 دينار كويتي تقريباً</span>
                </li>
              </ul>
            </div>
            
            <p className="text-gray-600 font-medium text-base md:text-lg mb-6 text-center">احصلي على جميع الوصفات والأدلة الحصرية مقابل 9.90 دولار فقط</p>
            
            <motion.a
              href="https://cupondesconto.com.br/4npx"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-brand-green text-white font-bold text-lg sm:text-xl md:text-2xl px-6 md:px-12 py-5 md:py-6 rounded-full shadow-xl shadow-brand-green/20 hover:bg-brand-green-light transition-colors duration-300 flex justify-center items-center gap-3 mx-auto"
            >
              <span>احصلي على نسختك الآن مقابل 9.90 دولار</span>
            </motion.a>

            {/* Trust Badges below button */}
            <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-gray-600 font-medium bg-gray-50/80 py-3 px-4 rounded-xl border border-gray-100 max-w-fit mx-auto">
              <div className="flex items-center gap-2">
                <span className="text-xl">💳</span>
                <span>متوفر عبر Apple Pay والدفع الآمن</span>
              </div>
              <span className="hidden md:inline text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <span>ضمان استرداد الأموال لمدة 7 أيام</span>
              </div>
            </div>

            {/* Trust Blocks */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 text-sm font-bold text-gray-600 bg-brand-cream/30 p-6 rounded-2xl border border-brand-beige/20">
              <div className="flex flex-col items-center justify-center gap-3 text-center text-brand-text/90">
                <Zap className="w-8 h-8 text-brand-gold mb-1" />
                <span className="text-xs">محتوى رقمي كامل</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 text-center text-brand-text/90">
                <MonitorSmartphone className="w-8 h-8 text-brand-gold mb-1" />
                <span className="text-xs">وصول فوري بعد الدفع</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 text-center text-brand-text/90">
                <Check className="w-8 h-8 text-brand-gold mb-1" />
                <span className="text-xs">يعمل على الهاتف والكمبيوتر</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 text-center text-brand-text/90">
                <Lock className="w-8 h-8 text-brand-gold mb-1" />
                <span className="text-xs">دفع آمن ومشفر</span>
              </div>
              <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center gap-3 text-center text-brand-text/90">
                <ShieldCheck className="w-8 h-8 text-brand-gold mb-1" />
                <span className="text-xs">ضمان استرداد الأموال</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

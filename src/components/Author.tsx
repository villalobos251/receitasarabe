import { motion } from 'motion/react';

export default function Author() {
  return (
    <section className="py-24 bg-brand-cream border-y border-brand-beige/40">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm border border-brand-beige/50 flex flex-col md:flex-row items-center gap-8 lg:gap-14"
        >
          <div className="flex-shrink-0">
            <div className="w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-[4px] md:border-[6px] border-brand-gold/20 shadow-xl">
              <img 
                src="https://capable-lime-5sr6sgqf.edgeone.app/expert.png" 
                alt="الشيف عائشة الحربي" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="text-center md:text-right flex flex-col items-center md:items-start">
            <div className="inline-block px-4 py-1.5 bg-brand-gold/10 rounded-full mb-4">
              <span className="text-brand-gold font-bold text-sm md:text-lg tracking-wider">من أنا</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-green mb-4 md:mb-6 leading-tight">
              الشيف عائشة الحربي
            </h2>
            <div className="space-y-4 text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed font-light">
              <p>
                بفضل سنوات من الخبرة في فن الطهي التقليدي في الشرق الأوسط، رسمت عائشة الحربي مسيرتها المكرسة للحفاظ على النكهات الأصيلة والتقنيات المتوارثة عبر الأجيال.
              </p>
              <p>
                في هذا الكتاب، تجمع عائشة الوصفات التي تم اختيارها بعناية طوال رحلتها، مع الحفاظ على الجوهر الأصلي للمطبخ العربي حياً. كل طبق يعكس ليس فقط التقنية والتقاليد، بل أيضاً التاريخ، الثقافة والذاكرة، ليجلب إلى مطبخك تجربة حقيقية غنية بالهوية والنكهة.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

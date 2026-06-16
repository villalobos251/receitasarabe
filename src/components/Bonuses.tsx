import { motion } from 'motion/react';
import { Gift } from 'lucide-react';

export default function Bonuses() {
  const bonuses = [
    { 
      title: "خطة غذائية لمدة 30 يوماً", 
      subtitle: "جدول يومي متكامل",
      image: "https://left-aquamarine-04vcusdw.edgeone.app/2خطة%20غذائية%20لمدة%2030%20يوماً2.png"
    },
    { 
      title: "دليل الحلويات العربية", 
      subtitle: "أسرار الحلويات تقليدية",
      image: "https://left-aquamarine-04vcusdw.edgeone.app/1%20دليل%20الحلويات%20العربية.png"
    },
    { 
      title: "دليل التوابل والنكهات", 
      subtitle: "كيفية دمج النكهات ببراعة",
      image: "https://left-aquamarine-04vcusdw.edgeone.app/3دليل%20التوابل%20والنكهات3.png"
    }
  ];

  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-gold/10 mb-6 text-brand-gold">
            <Gift className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-4">
            مكافآت مضمنة مجاناً
          </h2>
          <p className="text-xl text-gray-600">
            جميع هذه الإضافات مشمولة بدون أي تكلفة إضافية للحصول على تجربة متكاملة.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {bonuses.map((bonus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border-t-4 border-brand-gold shadow-sm text-center relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-cream rounded-bl-full -z-0"></div>
              <h3 className="text-xl font-bold text-brand-green mb-6 relative z-10">{bonus.title}</h3>
              
              <div className="relative w-full aspect-square mb-6 z-10">
                <img 
                  src={bonus.image} 
                  alt={bonus.title} 
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <p className="text-brand-gold font-medium relative z-10">{bonus.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

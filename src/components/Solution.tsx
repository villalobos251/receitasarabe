import { motion } from 'motion/react';
import { ChefHat, CalendarDays, ShoppingCart, CakeSlice, Leaf } from 'lucide-react';

export default function Solution() {
  const items = [
    {
      title: "أكثر من 20 من أشهر الوصفات العربية التقليدية المحبوبة",
      desc: "أطباق رئيسية فاخرة تناسب الذوق العربي الأصيل.",
      icon: <ChefHat className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "خطة وجبات لمدة 30 يوماً",
      desc: "جدول مرتب يوفر عليكِ عناء التفكير اليومي.",
      icon: <CalendarDays className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "قائمة تسوق منظمة",
      desc: "مكونات مقسمة ليسهل عليك التسوق بلا نسيان.",
      icon: <ShoppingCart className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "10 حلويات عربية تقليدية",
      desc: "وصفات مضبوطة لحلويات تسعد عائلتك وضيوفك.",
      icon: <CakeSlice className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "دليل التوابل والنكهات العربية",
      desc: "سر النكهات العربية وأفضل التوليفات لكل طبق.",
      icon: <Leaf className="w-6 h-6 text-brand-gold" />
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-4">
            ماذا ستحصلين في هذا الدليل
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 rounded-2xl border border-brand-beige/40 bg-brand-cream/50 flex gap-4 ${
                index === items.length - 1 && items.length % 2 !== 0 && items.length % 3 !== 0 
                  ? 'md:col-span-2 lg:col-span-1' 
                  : ''
              }`}
            >
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-brand-beige/20 flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-green mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Clock, UtensilsCrossed, Frown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: <Frown className="w-8 h-8 text-brand-green" />,
      text: "تكرار نفس الوصفات أسبوعياً"
    },
    {
      icon: <Clock className="w-8 h-8 text-brand-green" />,
      text: "إضاعة الوقت في التفكير والتخطيط"
    },
    {
      icon: <UtensilsCrossed className="w-8 h-8 text-brand-green" />,
      text: "صعوبة إرضاء جميع أذواق العائلة"
    }
  ];

  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-green mb-6">
            هل تنفد أفكارك لوجبات الأسبوع أيضاً؟
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            من الشائع تكرار نفس الوصفات أو قضاء الكثير من الوقت في اتخاذ قرار بشأن ما يجب تحضيره للعائلة. تم إنشاء هذا الدليل لجعل هذه المهمة بسيطة، منظمة، وممتعة لكِ ولأحبائك.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-brand-beige/30 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-brand-beige/20 flex items-center justify-center">
                {item.icon}
              </div>
              <p className="text-lg font-medium text-brand-text/80">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

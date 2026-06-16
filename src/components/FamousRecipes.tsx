import { motion } from 'motion/react';

export default function FamousRecipes() {
  const recipes = [
    {
      name: "كبسة",
      desc: "من أشهر الأطباق التقليدية في العالم العربي، يُحضر من الأرز المعطر بالبهارات الغنية واللحم المطبوخ ببطء. وصفة غنية بالنكهة والتاريخ.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Kabsa.png"
    },
    {
      name: "مندي",
      desc: "أرز مبهر مع لحم مشوي ببطء في فرن تقليدي، يتميز برائحة مدخنة وقوام طري.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Mandi.png"
    },
    {
      name: "سليق",
      desc: "طبق كريمي من الأرز المطبوخ بالحليب مع اللحم والزبدة، من الأطباق التقليدية في منطقة الحجاز.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Saleeg.png"
    },
    {
      name: "جريش",
      desc: "قمح مجروش مطبوخ ببطء مع اللحم والبهارات، طبق شعبي غني ومغذٍ.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Jareesh.png"
    },
    {
      name: "سمبوسة",
      desc: "معجنات مقرمشة محشوة باللحم أو الجبن، تُقدم تقليدياً في الاحتفالات والمناسبات.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Sambousek.png"
    },
    {
      name: "فطاير",
      desc: "فطائر صغيرة مخبوزة بحشوات متنوعة ولذيذة مثل السبانخ، اللحم أو الجبن.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Fatayer.png"
    },
    {
      name: "كنافة",
      desc: "حلوى كلاسيكية شهيرة محضرة من عجينة رقيقة، جبن وقطر معطر ذو طعم لا يُقاوم.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Kunafa.png"
    },
    {
      name: "بقلاوة",
      desc: "طبقات مقرمشة من عجينة الفيلو محشوة بالمكسرات والعسل، من أشهر الحلويات في الشرق الأوسط.",
      img: "https://back-white-iwmkdhdp.edgeone.app/Baklava.png"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-brand-green mb-4 leading-tight"
          >
            أشهر الوصفات داخل الدليل
          </motion.h2>
          <div className="w-16 md:w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {recipes.map((recipe, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col bg-white rounded-2xl md:bg-transparent md:rounded-none overflow-hidden hover:shadow-lg md:hover:shadow-none transition-shadow pb-4 md:pb-0 border border-brand-beige/20 md:border-none"
            >
              <div className="relative rounded-t-2xl md:rounded-2xl overflow-hidden aspect-square mb-3 md:mb-4 md:shadow-sm md:border md:border-brand-beige/20 md:group-hover:shadow-xl transition-all duration-300">
                <img 
                  src={recipe.img} 
                  alt={recipe.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green/80 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="px-3 md:px-0">
                <h3 className="text-lg md:text-2xl font-bold text-brand-green mb-1">{recipe.name}</h3>
                <p className="text-gray-600 text-xs md:text-base leading-relaxed">{recipe.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

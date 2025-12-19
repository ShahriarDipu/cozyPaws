import React from 'react';
import { motion } from 'framer-motion';
import { Snowflake, ThermometerSnowflake, Droplets, Home, Shirt, Heart } from 'lucide-react';

const tips = [
  {
    icon: Shirt,
    title: "Layer Up Your Pet",
    description: "Use pet sweaters or jackets for short-haired breeds when going outside in cold weather."
  },
  {
    icon: Droplets,
    title: "Protect Those Paws",
    description: "Apply paw balm before walks and wipe paws after to remove salt and ice-melting chemicals."
  },
  {
    icon: ThermometerSnowflake,
    title: "Watch for Hypothermia",
    description: "Signs include shivering, lethargy, and cold ears. Bring pets inside if you notice these."
  },
  {
    icon: Home,
    title: "Create a Warm Bed",
    description: "Keep their sleeping area away from drafts and provide extra blankets during winter."
  },
  {
    icon: Heart,
    title: "Adjust Food Intake",
    description: "Pets may need more calories in winter to maintain body heat, especially outdoor pets."
  },
  {
    icon: Snowflake,
    title: "Limit Outdoor Time",
    description: "Shorter, more frequent walks are better than long exposure to extreme cold."
  }
];

export default function WinterTips() {
  return (
    <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-medium mb-4">
            <Snowflake className="w-4 h-4" />
            Expert Advice
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Winter Care Tips for Pets
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Keep your furry friends safe and comfortable during the cold months with these essential tips from our experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <tip.icon className="w-7 h-7 text-sky-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {tip.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {tip.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
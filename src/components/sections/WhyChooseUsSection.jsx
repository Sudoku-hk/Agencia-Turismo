import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Award } from 'lucide-react';

function WhyChooseUsSection() {
  const features = [
    {
      icon: Shield,
      title: "Confianza Total",
      description: "Más de 10 años de experiencia y miles de viajeros satisfechos nos respaldan."
    },
    {
      icon: Users,
      title: "Experiencias Únicas",
      description: "Cada viaje es personalizado y diseñado para crear recuerdos que durarán toda la vida."
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description: "Trabajamos solo con los mejores proveedores locales y guías certificados."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            ¿Por Qué <span className="text-emerald-300">Elegirnos?</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Somos más que una agencia de viajes, somos creadores de experiencias inolvidables
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center p-6 glass-effect rounded-2xl hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full mb-6 float-animation">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-display">{feature.title}</h3>
              <p className="text-gray-200">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
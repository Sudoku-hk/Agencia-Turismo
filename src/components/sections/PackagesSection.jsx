import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { toast } from '../../components/ui/use-toast';

function PackagesSection() {
  const packagesData = [
    {
      name: "Aventurero",
      price: "$999",
      features: ["3 destinos incluidos", "Actividades extremas", "Guía especializado", "Seguro completo"],
      popular: false
    },
    {
      name: "Explorador Premium",
      price: "$1,999",
      features: ["5 destinos incluidos", "Alojamiento de lujo", "Experiencias VIP", "Transporte privado", "Concierge 24/7"],
      popular: true
    },
    {
      name: "Nómada Digital",
      price: "$1,499",
      features: ["4 destinos incluidos", "WiFi garantizado", "Espacios de coworking", "Networking events"],
      popular: false
    }
  ];

  return (
    <section id="paquetes" className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-display">
            Paquetes <span className="gradient-text">Especiales</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofertas diseñadas para diferentes tipos de viajeros y presupuestos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packagesData.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              className={`relative bg-white rounded-2xl shadow-lg p-8 hover-lift ${
                pkg.popular ? 'ring-4 ring-emerald-500 transform scale-105' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Más Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 font-display">{pkg.name}</h3>
                <div className="text-4xl font-bold gradient-text mb-4">{pkg.price}</div>
                <p className="text-gray-600">por persona</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-600">
                    <Star className="w-5 h-5 text-emerald-500 mr-3 fill-current" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => toast({
                  description: "🚧 Esta función aún no está implementada—¡pero no te preocupes! ¡Puedes solicitarla en tu próximo mensaje! 🚀"
                })}
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white'
                    : 'border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white'
                }`}
              >
                Seleccionar Paquete
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PackagesSection;
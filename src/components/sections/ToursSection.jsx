import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';

function ToursSection({ tours, setFormData, scrollToSection }) {
  return (
    <section id="tours" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-display">
            Nuestros <span className="gradient-text">Tours Exclusivos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experiencias cuidadosamente diseñadas para aventureros que buscan algo extraordinario
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                  alt={tour.name} src="https://images.unsplash.com/photo-1632178151697-fd971baa906f" />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {tour.duration}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 font-display">{tour.name}</h3>
                <p className="text-gray-600 mb-4">{tour.description}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold gradient-text">{tour.price}</span>
                  <Button
                    onClick={() => {
                      setFormData(prev => ({ ...prev, tour: tour.name }));
                      scrollToSection('reservas');
                    }}
                    className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-6 py-2 rounded-full transition-all duration-300"
                  >
                    Reservar
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ToursSection;
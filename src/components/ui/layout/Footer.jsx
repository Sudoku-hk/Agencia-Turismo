import React from 'react';
import { toast } from '../../../components/ui/use-toast';

function Footer({ scrollToSection }) {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <span className="text-white font-bold text-xl font-display">Aventura Global</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Creamos experiencias de viaje únicas e inolvidables que conectan a las personas con culturas, naturaleza y aventuras extraordinarias alrededor del mundo.
            </p>
            <div className="flex space-x-4">
              {[
                { name: 'Facebook', url: 'https://facebook.com' },
                { name: 'Instagram', url: 'https://instagram.com' },
                { name: 'TikTok', url: 'https://tiktok.com' },
                { name: 'YouTube', url: 'https://youtube.com' },
                { name: 'WhatsApp', url: 'https://wa.me/15551234567' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center hover:from-emerald-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-110"
                  onClick={(e) => {
                    e.preventDefault();
                    toast({
                      description: "🚧 Esta función aún no está implementada—¡pero no te preocupes! ¡Puedes solicitarla en tu próximo mensaje! 🚀"
                    });
                  }}
                >
                  <span className="text-white text-sm font-bold">
                    {social.name.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block font-display">Enlaces Rápidos</span>
            <ul className="space-y-2">
              {['Inicio', 'Tours', 'Paquetes', 'Reservas', 'Contacto'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-gray-300 hover:text-emerald-300 transition-colors duration-300"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block font-display">Información</span>
            <ul className="space-y-2 text-gray-300">
              <li>Términos y Condiciones</li>
              <li>Política de Privacidad</li>
              <li>Política de Cancelación</li>
              <li>Preguntas Frecuentes</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Aventura Global. Todos los derechos reservados. Diseñado con ❤️ para aventureros.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
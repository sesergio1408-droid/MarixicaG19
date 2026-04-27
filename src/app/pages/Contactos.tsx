import { motion } from "motion/react";
import { Link } from "react-router";
import { MapPin, Instagram, Phone, Mail, Clock, ArrowRight, MessageCircle } from "lucide-react";

export function Contactos() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Morada",
      content: "IPAM PORTO, Porto",
      link: "https://maps.app.goo.gl/FEWz1V1EtS747v2Z8",
      linkText: "Abrir no Maps",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+351 912 345 678",
      link: "https://wa.me/351912345678",
      linkText: "Enviar mensagem",
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: "@marixica.bolos",
      link: "https://www.instagram.com/marixica.bolos/",
      linkText: "Seguir no Instagram",
    },
    {
      icon: Clock,
      title: "Horário",
      content: "Encomendas online disponíveis 24/7",
      subtitle: "Entregas e recolhas mediante marcação",
    },
  ];

  return (
    <div className="py-16 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif text-amber-900 mb-4">
            Contactos
          </h1>
          <p className="text-lg text-amber-800/70">
            Visite-nos ou entre em contacto para fazer a sua encomenda
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <info.icon className="w-6 h-6 text-amber-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-amber-900 mb-3">{info.title}</h3>
                  <p className="text-amber-800/80 mb-1">{info.content}</p>
                  {info.subtitle && (
                    <p className="text-sm text-amber-800/60">{info.subtitle}</p>
                  )}
                  {info.link && (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-amber-700 hover:text-amber-900 font-medium mt-2 transition-colors"
                    >
                      {info.linkText}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-8 border-t border-amber-100"
            >
              <h3 className="font-medium text-amber-900 mb-4">Pronto para encomendar?</h3>
              <Link
                to="/encomendas"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-medium transition-all hover:gap-3"
              >
                Fazer Encomenda
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square lg:aspect-auto lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-amber-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3004.6358719808644!2d-8.653908423745384!3d41.157481471330395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2464f3f8f3f3f3%3A0x1234567890abcdef!2sIPAM%20Porto!5e0!3m2!1spt-PT!2spt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Marixica - IPAM PORTO, Porto"
              />
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-gradient-to-br from-amber-700 to-amber-900 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-4">
            Vamos criar o bolo perfeito para si
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Entre em contacto connosco através do Instagram ou faça a sua encomenda online
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/encomendas"
              className="inline-flex items-center justify-center gap-2 bg-white text-amber-900 hover:bg-amber-50 px-8 py-4 rounded-full font-medium transition-all hover:gap-3"
            >
              Encomendar Agora
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://www.instagram.com/marixica.bolos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-medium transition-all"
            >
              <Instagram className="w-5 h-5" />
              Seguir no Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

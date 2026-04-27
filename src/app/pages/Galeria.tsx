import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { X } from "lucide-react";

export function Galeria() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      url: "https://images.unsplash.com/photo-1772272465210-f0bc403b263e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo decorado com flores brancas",
    },
    {
      url: "https://images.unsplash.com/photo-1741969494307-55394e3e4071?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Celebração de aniversário com bolo",
    },
    {
      url: "https://images.unsplash.com/photo-1624966436626-77482d9c7cc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo decorativo colorido",
    },
    {
      url: "https://images.unsplash.com/photo-1700448293876-07dca826c161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Fatia de bolo de chocolate",
    },
    {
      url: "https://images.unsplash.com/photo-1629588082756-7303d714d525?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo de quatro andares azul",
    },
    {
      url: "https://images.unsplash.com/photo-1567943157286-9707c2019794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo elegante em prato",
    },
    {
      url: "https://images.unsplash.com/photo-1754294437651-2a79a3f1888b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Pastelaria em exposição",
    },
    {
      url: "https://images.unsplash.com/photo-1717095859889-aadb894e8e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Vitrine com bolos variados",
    },
    {
      url: "https://images.unsplash.com/photo-1564645218026-797631447574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo de chocolate artesanal",
    },
    {
      url: "https://images.unsplash.com/photo-1660162696604-b615e7c1c630?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo com velas",
    },
    {
      url: "https://images.unsplash.com/photo-1608655624472-49349f55d220?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo decorado com flores azuis",
    },
    {
      url: "https://images.unsplash.com/photo-1762950350879-650b940db566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      alt: "Bolo com decoração de corações",
    },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif text-amber-900 mb-4">
            Galeria
          </h1>
          <p className="text-lg text-amber-800/70 max-w-2xl mx-auto">
            Alguns dos nossos bolos artesanais criados com dedicação e carinho
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.url}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(image.url)}
            >
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-amber-800/70 mb-4">
            Quer ver mais? Siga-nos no Instagram
          </p>
          <a
            href="https://www.instagram.com/marixica.bolos/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber-900 hover:text-amber-700 font-medium transition-colors"
          >
            @marixica.bolos
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            aria-label="Fechar"
          >
            <X className="w-8 h-8" />
          </button>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl max-h-[90vh] w-full"
          >
            <ImageWithFallback
              src={selectedImage}
              alt="Bolo em destaque"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

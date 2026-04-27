import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Heart, Gift, Calendar } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const features = [
    {
      icon: Heart,
      title: "Feito com Carinho",
      description: "Cada bolo é preparado artesanalmente com ingredientes de qualidade",
    },
    {
      icon: Gift,
      title: "Personalização",
      description: "Personalize o seu bolo com textos e decorações especiais",
    },
    {
      icon: Calendar,
      title: "Encomendas Fáceis",
      description: "Sistema simples de encomenda online com escolha de data",
    },
  ];

  const products = [
    {
      name: "Bolo de Aniversário",
      image: "https://images.unsplash.com/photo-1772272465210-f0bc403b263e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      description: "Decorado com flores e personalização",
    },
    {
      name: "Bolo de Chocolate",
      image: "https://images.unsplash.com/photo-1700448293876-07dca826c161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      description: "Rico em chocolate e irresistível",
    },
    {
      name: "Bolos Decorados",
      image: "https://images.unsplash.com/photo-1629588082756-7303d714d525?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      description: "Criações únicas para ocasiões especiais",
    },
  ];

  return (
    <div>
      {/* Hero Section - Full Bleed */}
      <section className="relative h-[calc(100vh-4rem)] min-h-[500px] md:min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1754294437651-2a79a3f1888b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2000"
              alt="Pastelaria Marixica"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent md:from-black/60 md:via-black/40" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-4 md:mb-6">
              Marixica
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-3 md:mb-4 leading-tight">
              Bolos artesanais que adoçam os seus momentos especiais
            </p>
            <p className="text-base md:text-lg text-white/80 mb-6 md:mb-8">
              IPAM PORTO, Porto
            </p>
            <Link
              to="/encomendas"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-medium transition-all hover:gap-3"
            >
              Encomendar Agora
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-50 rounded-full mb-4">
                  <feature.icon className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-medium text-amber-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-amber-800/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-20 bg-amber-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">
              Criações que Conquistam
            </h2>
            <p className="text-lg text-amber-800/70 max-w-2xl mx-auto">
              Cada bolo conta uma história. Descubra as nossas especialidades artesanais
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="group relative"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
                  >
                    <h3 className="text-2xl font-serif mb-2">
                      {product.name}
                    </h3>
                    <p className="text-white/90 text-sm">
                      {product.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <Link
              to="/galeria"
              className="inline-flex items-center gap-2 bg-amber-900 hover:bg-amber-800 text-white px-8 py-4 rounded-full font-medium transition-all hover:gap-3 shadow-md"
            >
              Explorar Galeria
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-700 to-amber-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              Pronto para encomendar?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Escolha o seu bolo favorito e personalize-o ao seu gosto
            </p>
            <Link
              to="/encomendas"
              className="inline-flex items-center gap-2 bg-white text-amber-900 hover:bg-amber-50 px-8 py-4 rounded-full text-lg font-medium transition-all hover:gap-3"
            >
              Fazer Encomenda
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

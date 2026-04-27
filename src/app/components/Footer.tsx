import { Instagram, MapPin, Mail, Phone, FileText, Scale } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-amber-50 border-t border-amber-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif text-amber-900 mb-3">Marixica</h3>
            <p className="text-sm text-amber-800/70 mb-4">
              Bolos artesanais feitos com carinho e os melhores ingredientes.
            </p>
            <div className="space-y-1 text-xs text-amber-800/60">
              <p>NIF: 123456789</p>
              <p>Capital Social: €5.000</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-amber-900 mb-3">Contactos</h4>
            <div className="space-y-2 text-sm text-amber-800/70">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>IPAM PORTO, Porto</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:geral@marixica.pt" className="hover:text-amber-900 transition-colors">
                  geral@marixica.pt
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+351912345678" className="hover:text-amber-900 transition-colors">
                  +351 912 345 678
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-amber-900 mb-3">Informação Legal</h4>
            <div className="space-y-2 text-sm text-amber-800/70">
              <a href="#" className="flex items-center gap-2 hover:text-amber-900 transition-colors">
                <FileText className="w-4 h-4 flex-shrink-0" />
                Termos e Condições
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-amber-900 transition-colors">
                <FileText className="w-4 h-4 flex-shrink-0" />
                Política de Privacidade
              </a>
              <a 
                href="https://www.livroreclamacoes.pt/inicio" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-amber-900 transition-colors"
              >
                <Scale className="w-4 h-4 flex-shrink-0" />
                Livro de Reclamações
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-amber-900 mb-3">Redes Sociais</h4>
            <a
              href="https://www.instagram.com/marixica.bolos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-amber-800/70 hover:text-amber-900 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              @marixica.bolos
            </a>
            
            <div className="mt-6 pt-6 border-t border-amber-200">
              <p className="text-xs text-amber-800/60 leading-relaxed">
                Entidade de resolução de litígios:<br />
                <a 
                  href="https://www.cicap.pt" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-900 transition-colors underline"
                >
                  Centro de Arbitragem de Conflitos de Consumo do Porto
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-amber-100">
          <div className="text-center text-xs text-amber-800/60 space-y-2">
            <p className="font-medium">
              Marixica - Pastelaria Artesanal, Lda. | NIF: 123456789 | Capital Social: €5.000
            </p>
            <p>
              Sede: IPAM PORTO, Porto, Portugal | Conservatória do Registo Comercial do Porto
            </p>
            <p className="mt-3">
              © {new Date().getFullYear()} Marixica. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
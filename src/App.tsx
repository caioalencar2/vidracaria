import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Shield, 
  Award, 
  Star, 
  MapPin, 
  Clock,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Eye,
  Home,
  Building
} from 'lucide-react';

const WHATSAPP_NUMBER = "5567998207237"; // Substitua pelo número real
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Gostaria de solicitar um orçamento para vidraçaria.");

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 z-50 animate-pulse"
    aria-label="Contato via WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 193, 7, 0.1) 0%, transparent 50%),
                         radial-gradient(circle at 75% 75%, rgba(255, 193, 7, 0.1) 0%, transparent 50%)`
      }}></div>
      
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="Logo Miro's Vidros" 
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold">Miro's Vidros</h1>
              <p className="text-blue-200 text-sm">Desde 1986</p>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#sobre" className="hover:text-yellow-400 transition-colors duration-300">Sobre</a>
            <a href="#servicos" className="hover:text-yellow-400 transition-colors duration-300">Serviços</a>
            <a href="#projetos" className="hover:text-yellow-400 transition-colors duration-300">Projetos</a>
            <a href="#contato" className="hover:text-yellow-400 transition-colors duration-300">Contato</a>
          </div>
          
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-800 py-4">
            <div className="container mx-auto px-6 flex flex-col space-y-4">
              <a href="#sobre" className="hover:text-yellow-400 transition-colors duration-300">Sobre</a>
              <a href="#servicos" className="hover:text-yellow-400 transition-colors duration-300">Serviços</a>
              <a href="#projetos" className="hover:text-yellow-400 transition-colors duration-300">Projetos</a>
              <a href="#contato" className="hover:text-yellow-400 transition-colors duration-300">Contato</a>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Elegância e <span className="text-yellow-400">Segurança</span><br />
            em Vidros Temperados
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Há mais de 35 anos transformando espaços em Dourados com qualidade premium, 
            atendimento personalizado e as melhores soluções em vidraçaria.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Solicitar Orçamento Grátis
            </a>
            <a
              href="tel:+5567998207237"
              className="border-2 border-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Ligar Agora
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

const AboutSection = () => (
  <section id="sobre" className="py-20 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
          Sobre a <span className="text-blue-900">Miro's Vidros</span>
        </h2>
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
            Desde <strong className="text-blue-900">1986</strong>, atuando em Dourados com tradição e excelência em serviços de vidraçaria e esquadrias. 
            Somos referência na instalação de box, janelas, portas e soluções personalizadas em vidro temperado, 
            sempre com atendimento personalizado.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-yellow-400" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">35+ Anos</h3>
              <p className="text-gray-600">de experiência e tradição</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-yellow-400" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Qualidade</h3>
              <p className="text-gray-600">garantida em todos os projetos</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-yellow-400" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Dourados</h3>
              <p className="text-gray-600">e toda a região</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection = () => {
  const services = [
    {
      category: "Vidros Temperados",
      icon: Shield,
      items: [
        "Box para banheiros com acabamento premium",
        "Portas e janelas em vidro sob medida",
        "Fachadas comerciais e residenciais", 
        "Espelhos decorativos e funcionais"
      ]
    },
    {
      category: "Esquadrias de Alumínio",
      icon: Building,
      items: [
        "Janelas e portas em alumínio durável",
        "Persianas integradas",
        "Estruturas resistentes e adaptáveis",
        "Diversos projetos personalizados"
      ]
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nossos <span className="text-blue-900">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas em vidraçaria com instalação profissional e acabamento impecável
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mr-4">
                  <service.icon className="text-yellow-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{service.category}</h3>
              </div>
              
              <ul className="space-y-3">
                {service.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 italic mb-8">
            *Todos os serviços são feitos sob medida, com instalação profissional.*
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Solicitar Orçamento
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const projects = [
    { title: "Box de Banheiro Premium", category: "Residencial", image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { title: "Fachada Comercial", category: "Comercial", image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { title: "Janelas de Alumínio", category: "Residencial", image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { title: "Porta de Vidro Temperado", category: "Comercial", image: "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { title: "Espelho Decorativo", category: "Decoração", image: "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { title: "Esquadria Completa", category: "Residencial", image: "https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg?auto=compress&cs=tinysrgb&w=500" }
  ];

  return (
    <section id="projetos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Galeria de <span className="text-blue-900">Projetos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça alguns dos nossos trabalhos realizados com excelência e qualidade premium
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold mb-2">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contato" className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Fale com um <span className="text-yellow-400">Especialista</span>
        </h2>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-12">
          <blockquote className="text-xl md:text-2xl italic mb-8 text-blue-100">
            "Entre em contato direto com nosso vendedor para orçamento e atendimento personalizado!"
          </blockquote>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <MessageCircle className="text-blue-900" size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-lg">WhatsApp do Vendedor</p>
                <p className="text-blue-200">(67) 99820-7237</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <MapPin className="text-blue-900" size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-lg">Atendimento</p>
                <p className="text-blue-200">Dourados e região</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-yellow-400 text-blue-900 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Transforme seu espaço com elegância e segurança
          </h3>
          <p className="text-xl mb-8">
            Solicite agora um orçamento rápido e sem compromisso!
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Clique aqui para falar agora pelo WhatsApp!
            </a>
            
            <a
              href="tel:+5567999999999"
              className="border-2 border-blue-900 hover:bg-blue-900 hover:text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Ou ligue agora
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="container mx-auto px-6 text-center">
      <div className="flex items-center justify-center space-x-3 mb-6">
        <img 
          src="/logo.png" 
          alt="Logo Miro's Vidros" 
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="text-xl font-bold">Miro's Vidros</h3>
          <p className="text-gray-400 text-sm">Desde 1986</p>
        </div>
      </div>
      
      <div className="flex justify-center space-x-6 mb-6">
        <Star className="text-yellow-400" fill="currentColor" />
        <Star className="text-yellow-400" fill="currentColor" />
        <Star className="text-yellow-400" fill="currentColor" />
        <Star className="text-yellow-400" fill="currentColor" />
        <Star className="text-yellow-400" fill="currentColor" />
      </div>
      
      <p className="text-gray-400">
        © 2024 Vidraçaria Miro's Vidros. Todos os direitos reservados.
      </p>
      <p className="text-gray-500 text-sm mt-2">
        35+ anos transformando espaços em Dourados e região
      </p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
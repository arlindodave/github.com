import React, { useState, useEffect } from 'react';
import { Calendar, Heart, Building, Cake, Music, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, MessageCircle, Send, RotateCcw, Menu, X, Star, Users, Award } from 'lucide-react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const slides = [
    {
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Transformamos Suas Ideias em Eventos Inesquecíveis",
      subtitle: "Gestão completa de eventos corporativos, sociais e culturais com excelência e inovação",
      cta: "Solicite seu Orçamento"
    },
    {
      image: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Casamentos dos Sonhos",
      subtitle: "Criamos momentos únicos e memoráveis para o dia mais especial da sua vida",
      cta: "Nossos Serviços"
    },
    {
      image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      title: "Eventos Corporativos de Alto Nível",
      subtitle: "Conferências, lançamentos e convenções que impressionam e engajam",
      cta: "Ver Portfólio"
    }
  ];

  const services = [
    {
      icon: Heart,
      title: "Casamentos",
      description: "Cerimônias e recepções personalizadas para o dia mais especial da sua vida",
      features: ["Planejamento completo", "Decoração personalizada", "Coordenação do dia"]
    },
    {
      icon: Building,
      title: "Eventos Corporativos",
      description: "Conferências, seminários e eventos empresariais que fortalecem sua marca",
      features: ["Convenções e conferências", "Lançamentos de produtos", "Team building"]
    },
    {
      icon: Cake,
      title: "Festas Sociais",
      description: "Aniversários, formaturas e celebrações especiais inesquecíveis",
      features: ["Festas de aniversário", "Formaturas", "Comemorações especiais"]
    },
    {
      icon: Music,
      title: "Eventos Culturais",
      description: "Shows, festivais e eventos artísticos com produção profissional",
      features: ["Concerts e shows", "Festivais", "Exposições"]
    }
  ];

  const portfolio = [
    {
      image: "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Casamento Elegante",
      subtitle: "500 convidados • São Paulo"
    },
    {
      image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Conferência Tech 2024",
      subtitle: "1200 participantes • Rio de Janeiro"
    },
    {
      image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Festa de Fim de Ano",
      subtitle: "800 funcionários • Brasília"
    },
    {
      image: "https://images.pexels.com/photos/1679618/pexels-photo-1679618.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Formatura Medicina",
      subtitle: "300 formandos • Belo Horizonte"
    },
    {
      image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Festival de Música",
      subtitle: "5000 participantes • Salvador"
    },
    {
      image: "https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Lançamento de Produto",
      subtitle: "400 convidados • São Paulo"
    }
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Form validation
  const validateForm = () => {
    const errors = {};
    
    if (!formData.nome.trim()) {
      errors.nome = 'Nome é obrigatório';
    } else if (formData.nome.trim().length < 2) {
      errors.nome = 'Nome deve ter pelo menos 2 caracteres';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Por favor, insira um email válido';
    }
    
    if (!formData.assunto) {
      errors.assunto = 'Por favor, selecione um assunto';
    }
    
    if (!formData.mensagem.trim()) {
      errors.mensagem = 'Mensagem é obrigatória';
    } else if (formData.mensagem.trim().length < 10) {
      errors.mensagem = 'Mensagem deve ter pelo menos 10 caracteres';
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    setFormErrors({});
    
    // Simulate form submission
    setTimeout(() => {
      setShowSuccess(true);
      setIsSubmitting(false);
      setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const clearForm = () => {
    setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
    setFormErrors({});
    setShowSuccess(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-blue-900/95 backdrop-blur-md z-50 transition-all duration-300">
        <nav className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <Calendar className="w-10 h-10 text-amber-500" />
                <Star className="w-4 h-4 text-amber-300 absolute -top-1 -right-1" />
              </div>
              <span className="text-2xl font-bold text-white">Dave Eventos</span>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8">
              {['home', 'sobre', 'servicos', 'portfolio', 'contato'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-white font-medium hover:text-amber-500 transition-colors duration-300 relative group"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <ul className="flex flex-col gap-4">
                {['home', 'sobre', 'servicos', 'portfolio', 'contato'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item)}
                      className="text-white font-medium hover:text-amber-500 transition-colors duration-300 block w-full text-left"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section with Slideshow */}
      <section id="home" className="relative h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 animate-fade-in-up animation-delay-300">
                  {slide.subtitle}
                </p>
                <button
                  onClick={() => scrollToSection('contato')}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-amber-600 hover:to-amber-700 transform hover:scale-105 transition-all duration-300 shadow-lg animate-fade-in-up animation-delay-600"
                >
                  {slide.cta}
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-amber-500 scale-125' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Sobre a Dave Eventos</h2>
            <p className="text-xl text-gray-600">Mais de 10 anos criando experiências únicas</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-bold text-blue-900 mb-6">Excelência em Cada Detalhe</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                A Dave Eventos é especializada na criação e gestão de eventos memoráveis. Nossa equipe experiente trabalha com dedicação para transformar suas ideias em realidade, cuidando de cada detalhe para garantir o sucesso do seu evento.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Combinamos criatividade, tecnologia e experiência para oferecer soluções completas em gestão de eventos, desde o planejamento inicial até a execução final.
              </p>

              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-amber-500 mb-2">500+</h4>
                  <p className="text-gray-600 font-semibold">Eventos Realizados</p>
                </div>
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-amber-500 mb-2">98%</h4>
                  <p className="text-gray-600 font-semibold">Clientes Satisfeitos</p>
                </div>
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-amber-500 mb-2">10+</h4>
                  <p className="text-gray-600 font-semibold">Anos de Experiência</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Equipe Dave Eventos"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Nossos Serviços</h2>
            <p className="text-xl text-gray-600">Soluções completas para todos os tipos de eventos</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:from-amber-500 group-hover:to-amber-600 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-4 text-center">{service.title}</h3>
                  <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Nosso Portfólio</h2>
            <p className="text-xl text-gray-600">Eventos que marcaram história</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-200">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Entre em Contato</h2>
            <p className="text-xl text-gray-600">Vamos planejar seu próximo evento juntos</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-8">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Endereço</h4>
                    <p className="text-gray-600">Rua das Flores, 123<br />Centro - São Paulo, SP</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Telefone</h4>
                    <p className="text-gray-600">(11) 9999-8888</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-amber-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Email</h4>
                    <p className="text-gray-600">contato@daveeventos.com.br</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                {[Facebook, Instagram, Linkedin, MessageCircle].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-full flex items-center justify-center hover:from-amber-500 hover:to-amber-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              {showSuccess && (
                <div className="bg-green-500 text-white p-4 rounded-lg mb-6 flex items-center gap-3">
                  <Award className="w-5 h-5" />
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-semibold text-blue-900 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-300 ${
                      formErrors.nome ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-amber-500'
                    }`}
                  />
                  {formErrors.nome && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.nome}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-blue-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-300 ${
                      formErrors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-amber-500'
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="assunto" className="block text-sm font-semibold text-blue-900 mb-2">
                    Assunto *
                  </label>
                  <select
                    id="assunto"
                    name="assunto"
                    value={formData.assunto}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-300 ${
                      formErrors.assunto ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-amber-500'
                    }`}
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="casamento">Casamento</option>
                    <option value="corporativo">Evento Corporativo</option>
                    <option value="festa">Festa Social</option>
                    <option value="cultural">Evento Cultural</option>
                    <option value="outro">Outro</option>
                  </select>
                  {formErrors.assunto && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.assunto}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-semibold text-blue-900 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={5}
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-300 resize-vertical ${
                      formErrors.mensagem ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-amber-500'
                    }`}
                  />
                  {formErrors.mensagem && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.mensagem}</p>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={clearForm}
                    className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Limpar Campos
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <Calendar className="w-8 h-8 text-amber-500" />
                  <Star className="w-3 h-3 text-amber-300 absolute -top-1 -right-1" />
                </div>
                <span className="text-xl font-bold">Dave Eventos</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Transformando momentos em memórias inesquecíveis através da gestão profissional de eventos.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-amber-500 mb-4">Serviços</h4>
              <ul className="space-y-2">
                <li><a href="#servicos" className="text-gray-300 hover:text-amber-500 transition-colors">Casamentos</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-amber-500 transition-colors">Eventos Corporativos</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-amber-500 transition-colors">Festas Sociais</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-amber-500 transition-colors">Eventos Culturais</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-amber-500 mb-4">Contato Rápido</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-gray-300">(11) 9999-8888</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-gray-300">contato@daveeventos.com.br</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-gray-300">São Paulo, SP</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-amber-500 mb-4">Siga-nos</h4>
              <div className="flex gap-3">
                {[Facebook, Instagram, Linkedin, MessageCircle].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 bg-blue-800 text-white rounded-full flex items-center justify-center hover:bg-amber-500 transform hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-blue-800 pt-8 text-center">
            <p className="text-gray-300">Dave © Copyright 2025. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
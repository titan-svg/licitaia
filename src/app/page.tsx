'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, MenuIcon, XIcon, BrainIcon, ZapIcon, TenderIcon, BarChartIcon, MailIcon, CheckCircleIcon, ArrowRightIcon, SparklesIcon, RefreshIcon } from '@/components/ui/Icons';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: BrainIcon,
      title: 'Análisis con IA',
      description: 'Nuestra inteligencia artificial analiza pliegos de licitación y extrae información clave automáticamente.',
    },
    {
      icon: RefreshIcon,
      title: 'Monitoreo Automático',
      description: 'Sistema de revisión constante de portales gubernamentales para detectar nuevas oportunidades.',
    },
    {
      icon: SparklesIcon,
      title: 'Generación de Propuestas',
      description: 'Herramientas de IA para asistir en la creación y formulación de propuestas ganadoras.',
    },
    {
      icon: MailIcon,
      title: 'Notificaciones Inteligentes',
      description: 'Alertas automáticas por email cuando se detectan licitaciones que coinciden con tu perfil.',
    },
    {
      icon: TenderIcon,
      title: 'Gestión Documental',
      description: 'Organiza y almacena todos los documentos relacionados con tus licitaciones en un solo lugar.',
    },
    {
      icon: BarChartIcon,
      title: 'Análisis y Reportes',
      description: 'Dashboard con métricas de rendimiento, tasas de éxito y oportunidades de mejora.',
    },
  ];

  const benefits = [
    'Ahorra hasta 80% del tiempo en análisis de pliegos',
    'Aumenta tu tasa de éxito en licitaciones',
    'Nunca pierdas una oportunidad relevante',
    'Propuestas más competitivas con IA',
    'Gestión centralizada de documentos',
    'Reportes y métricas en tiempo real',
  ];

  const steps = [
    { number: '01', title: 'Configura tu Perfil', description: 'Define tus áreas de interés y palabras clave para búsqueda automática.' },
    { number: '02', title: 'Recibe Alertas', description: 'Nuestro sistema monitorea portales y te notifica nuevas oportunidades.' },
    { number: '03', title: 'Analiza con IA', description: 'La IA extrae información clave y evalúa la viabilidad de cada licitación.' },
    { number: '04', title: 'Presenta y Gana', description: 'Genera propuestas optimizadas y haz seguimiento hasta adjudicación.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <LogoIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Licita</span>
                <span className="text-secondary">IA</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-primary transition-colors">Características</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-primary transition-colors">Cómo Funciona</a>
              <a href="#pricing" className="text-slate-600 hover:text-primary transition-colors">Precios</a>
              <Link href="/login"><Button variant="outline" size="sm">Iniciar Sesión</Button></Link>
              <Link href="/login"><Button size="sm">Comenzar Gratis</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <a href="#features" className="block text-slate-600 py-2">Características</a>
            <a href="#how-it-works" className="block text-slate-600 py-2">Cómo Funciona</a>
            <a href="#pricing" className="block text-slate-600 py-2">Precios</a>
            <Link href="/login"><Button variant="outline" className="w-full">Iniciar Sesión</Button></Link>
            <Link href="/login"><Button className="w-full">Comenzar Gratis</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium mb-6">
                <SparklesIcon className="w-4 h-4" />
                Potenciado por Inteligencia Artificial
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Gestiona Licitaciones con{' '}
                <span className="gradient-text">Inteligencia Artificial</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Automatiza el análisis de pliegos, detecta nuevas oportunidades y genera propuestas ganadoras con nuestra plataforma de gestión de licitaciones del estado potenciada por IA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto">
                    Comenzar Prueba Gratis
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Ver Demo
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-secondary" />
                  Sin tarjeta de crédito
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-secondary" />
                  14 días gratis
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
                  alt="Dashboard de LicitaIA"
                  width={800}
                  height={600}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              {/* Floating Cards */}
              <div className="absolute -left-8 top-1/4 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <BrainIcon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Análisis IA</div>
                    <div className="text-xs text-slate-500">85% compatible</div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <ZapIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Nueva Licitación</div>
                    <div className="text-xs text-slate-500">Hace 2 minutos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">+500</div>
              <div className="text-white/80">Empresas Activas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$2.5B</div>
              <div className="text-white/80">En Licitaciones Gestionadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">68%</div>
              <div className="text-white/80">Tasa de Éxito Promedio</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/80">Monitoreo Automático</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Todo lo que Necesitas para{' '}
              <span className="gradient-text">Ganar Licitaciones</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Herramientas avanzadas de inteligencia artificial para optimizar cada etapa del proceso de licitación.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card p-8 group">
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 lg:py-32 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Cómo Funciona <span className="gradient-text-secondary">LicitaIA</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Un proceso simple y automatizado para maximizar tus oportunidades de éxito.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                  <div className="text-5xl font-bold text-primary/10 mb-4">{step.number}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRightIcon className="w-8 h-8 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Impulsa tu Éxito en{' '}
                <span className="gradient-text">Licitaciones Públicas</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Nuestra plataforma te brinda las herramientas y la inteligencia necesarias para competir efectivamente en el mercado de contrataciones del estado.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/login">
                  <Button size="lg">
                    Comenzar Ahora
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop"
                alt="Equipo trabajando con LicitaIA"
                width={800}
                height={600}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Comienza a Ganar Más Licitaciones Hoy
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Únete a más de 500 empresas que ya optimizan su proceso de licitaciones con inteligencia artificial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" variant="secondary">
                Prueba Gratis 14 Días
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                Conocer Más
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <LogoIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">LicitaIA</span>
              </div>
              <p className="text-slate-400 text-sm">
                Plataforma inteligente para gestión y análisis automatizado de licitaciones del estado.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Características</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integraciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seguridad</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 LicitaIA. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

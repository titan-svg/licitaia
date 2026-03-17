'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, BrainIcon, UploadIcon, SparklesIcon, SendIcon, FileTextIcon, CheckCircleIcon, CopyIcon, RefreshIcon } from '@/components/ui/Icons';

export default function AIAssistantPage() {
  const [activeMode, setActiveMode] = useState<'analyze' | 'generate'>('analyze');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [prompt, setPrompt] = useState('');

  const user = { name: 'María González', company: 'Constructora ABC S.A.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 2000);
  };

  const analysisResult = {
    title: 'Construcción de Centro de Salud Municipal',
    entity: 'Ministerio de Salud',
    budget: '$45,000,000',
    deadline: '15 de Abril, 2026',
    score: 85,
    summary: 'Esta licitación presenta una excelente oportunidad para empresas con experiencia en construcción de infraestructura de salud. Los requisitos técnicos son estándar y alineados con las capacidades típicas de constructoras medianas a grandes.',
    keyPoints: [
      'Experiencia mínima de 5 años en obras de salud requerida',
      'Certificación ISO 9001 es obligatoria',
      'Capital de trabajo demostrable de $10M mínimo',
      'Plazo de ejecución: 18 meses',
      'Garantía de seriedad de oferta: 2% del presupuesto',
    ],
    recommendations: [
      'Destacar proyectos similares en el portfolio',
      'Incluir equipo técnico con experiencia hospitalaria',
      'Proponer materiales sustentables como diferenciador',
      'Considerar alianza con empresa de equipamiento médico',
    ],
  };

  const generatedProposal = `PROPUESTA TÉCNICA - CENTRO DE SALUD MUNICIPAL

1. INTRODUCCIÓN
Nuestra empresa, con más de 15 años de experiencia en construcción de infraestructura de salud, presenta esta propuesta técnica para la construcción del Centro de Salud Municipal.

2. EXPERIENCIA RELEVANTE
- Hospital Regional de Córdoba (2023) - $38M
- Centro de Atención Primaria Norte (2022) - $12M
- Clínica Especializada del Sur (2021) - $25M

3. EQUIPO TÉCNICO PROPUESTO
Director de Obra: Ing. Roberto Martínez (20 años exp.)
Jefe de Construcción: Arq. Laura Sánchez (15 años exp.)
Supervisor de Calidad: Ing. Carlos López (12 años exp.)

4. METODOLOGÍA DE TRABAJO
Implementaremos metodología BIM para gestión integral del proyecto, asegurando control de calidad, tiempos y costos en tiempo real.

5. CRONOGRAMA
Fase 1 - Cimentación: 3 meses
Fase 2 - Estructura: 5 meses
Fase 3 - Instalaciones: 4 meses
Fase 4 - Acabados: 4 meses
Fase 5 - Equipamiento: 2 meses

6. VALOR AGREGADO
- Certificación LEED para edificios sustentables
- Sistema de gestión de residuos hospitalarios
- Capacitación al personal del centro

7. GARANTÍAS
- Garantía de construcción: 5 años
- Garantía de instalaciones: 3 años
- Mantenimiento preventivo: 1 año incluido`;

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-40 hidden lg:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <LogoIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Licita</span>
              <span className="text-secondary">IA</span>
            </span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = link.id === 'ai';
            return (
              <Link key={link.id} href={link.href} className={isActive ? 'sidebar-link-active' : 'sidebar-link'}>
                <Icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 truncate text-sm">{user.name}</div>
              <div className="text-xs text-slate-500 truncate">{user.company}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-gradient-primary text-white">
          <div className="px-6 py-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <BrainIcon className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Asistente de Inteligencia Artificial</h1>
                <p className="text-white/80">Analiza pliegos y genera propuestas con IA avanzada</p>
              </div>
            </div>

            {/* Mode Toggle */}
            <div className="flex gap-2 bg-white/10 rounded-xl p-1 w-fit">
              <button
                onClick={() => { setActiveMode('analyze'); setAnalysisComplete(false); }}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeMode === 'analyze' ? 'bg-white text-primary' : 'text-white/80 hover:text-white'
                }`}
              >
                Analizar Pliego
              </button>
              <button
                onClick={() => setActiveMode('generate')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeMode === 'generate' ? 'bg-white text-primary' : 'text-white/80 hover:text-white'
                }`}
              >
                Generar Propuesta
              </button>
            </div>
          </div>
        </header>

        <main className="p-6">
          {activeMode === 'analyze' && !analysisComplete && (
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UploadIcon className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">Sube el Pliego de Licitación</h2>
                  <p className="text-slate-600">Arrastra un archivo PDF o haz clic para seleccionar</p>
                </div>

                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer mb-6">
                  <UploadIcon className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-2">Arrastra tu archivo aquí</p>
                  <p className="text-sm text-slate-400">PDF, DOC o DOCX hasta 50MB</p>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 h-px bg-slate-200"></div>
                  <span className="text-slate-400 text-sm">o pega una URL</span>
                  <div className="flex-1 h-px bg-slate-200"></div>
                </div>

                <div className="flex gap-3">
                  <input
                    type="url"
                    placeholder="https://compras.gob.ar/licitacion/..."
                    className="input-field flex-1"
                  />
                  <Button onClick={handleAnalyze} disabled={isAnalyzing}>
                    {isAnalyzing ? (
                      <>
                        <RefreshIcon className="w-5 h-5 animate-spin" />
                        Analizando...
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-5 h-5" />
                        Analizar
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'analyze' && analysisComplete && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Analysis Header */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-1">{analysisResult.title}</h2>
                    <p className="text-slate-600">{analysisResult.entity}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-500">Score de Compatibilidad</div>
                    <div className="text-3xl font-bold text-secondary">{analysisResult.score}%</div>
                  </div>
                </div>
                <div className="flex gap-6 text-sm">
                  <div><span className="text-slate-500">Presupuesto:</span> <span className="font-semibold text-slate-900">{analysisResult.budget}</span></div>
                  <div><span className="text-slate-500">Fecha Límite:</span> <span className="font-semibold text-slate-900">{analysisResult.deadline}</span></div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <BrainIcon className="w-5 h-5 text-primary" />
                  Resumen del Análisis
                </h3>
                <p className="text-slate-700">{analysisResult.summary}</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Key Points */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Puntos Clave Identificados</h3>
                  <ul className="space-y-3">
                    {analysisResult.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircleIcon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Recomendaciones</h3>
                  <ul className="space-y-3">
                    {analysisResult.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">{i + 1}</span>
                        <span className="text-slate-600">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button onClick={() => setActiveMode('generate')}>
                  <SparklesIcon className="w-5 h-5" />
                  Generar Propuesta
                </Button>
                <Button variant="outline" onClick={() => setAnalysisComplete(false)}>
                  <RefreshIcon className="w-5 h-5" />
                  Nuevo Análisis
                </Button>
              </div>
            </div>
          )}

          {activeMode === 'generate' && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Prompt Input */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Instrucciones para la Propuesta</h2>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe los puntos clave que quieres incluir en tu propuesta, fortalezas de tu empresa, diferenciadores, etc..."
                  className="input-field h-32 resize-none mb-4"
                />
                <div className="flex gap-3">
                  <Button>
                    <SparklesIcon className="w-5 h-5" />
                    Generar Propuesta
                  </Button>
                  <Button variant="outline">
                    Usar Plantilla
                  </Button>
                </div>
              </div>

              {/* Generated Proposal */}
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">Propuesta Generada</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <CopyIcon className="w-4 h-4" />
                      Copiar
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileTextIcon className="w-4 h-4" />
                      Exportar PDF
                    </Button>
                    <Button size="sm">
                      <RefreshIcon className="w-4 h-4" />
                      Regenerar
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <pre className="whitespace-pre-wrap font-sans text-slate-700 text-sm leading-relaxed">
                    {generatedProposal}
                  </pre>
                </div>
              </div>

              {/* AI Chat */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4">Refinar con IA</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Pide cambios o mejoras a la propuesta..."
                    className="input-field flex-1"
                  />
                  <Button>
                    <SendIcon className="w-5 h-5" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200">Hazla más formal</button>
                  <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200">Agrega más detalles técnicos</button>
                  <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200">Incluye referencias</button>
                  <button className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200">Reduce el texto</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

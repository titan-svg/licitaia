'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, CalendarIcon, CurrencyIcon, CheckCircleIcon, AlertCircleIcon, DownloadIcon, UploadIcon, ChevronRightIcon, BrainIcon, FileTextIcon, ClockIcon, GlobeIcon } from '@/components/ui/Icons';
import { tenders, documents, aiAnalyses } from '@/data/mockData';

export default function TenderDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const tender = tenders.find(t => t.id === params.id);
  const analysis = aiAnalyses.find(a => a.tenderId === params.id);
  const tenderDocuments = documents.filter(d => d.tenderId === params.id);

  const user = { name: 'María González', company: 'Constructora ABC S.A.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  if (!tender) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Licitación no encontrada</h1>
          <Link href="/tenders"><Button>Ver Licitaciones</Button></Link>
        </div>
      </div>
    );
  }

  const statusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending': return 'badge-pending';
      case 'analysis': return 'badge-analysis';
      case 'process': return 'badge-process';
      case 'submitted': return 'badge-submitted';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'analysis': return 'En Análisis';
      case 'process': return 'En Proceso';
      case 'submitted': return 'Presentada';
      default: return status;
    }
  };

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
            const isActive = link.id === 'tenders';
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
        {/* Breadcrumb */}
        <header className="bg-white shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center gap-2 text-sm mb-4">
              <Link href="/dashboard" className="text-slate-500 hover:text-primary">Dashboard</Link>
              <ChevronRightIcon className="w-4 h-4 text-slate-300" />
              <Link href="/tenders" className="text-slate-500 hover:text-primary">Licitaciones</Link>
              <ChevronRightIcon className="w-4 h-4 text-slate-300" />
              <span className="text-slate-900 font-medium truncate">{tender.title}</span>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Header Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100">
                <Image src={tender.entityLogo} alt={tender.entity} width={80} height={80} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-slate-900">{tender.title}</h1>
                  {tender.isNew && <span className="badge badge-new">Nuevo</span>}
                  <span className={`badge ${statusBadgeClass(tender.status)}`}>{statusLabel(tender.status)}</span>
                </div>
                <p className="text-slate-600 mb-4">{tender.entity} - {tender.location}</p>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <CurrencyIcon className="w-5 h-5 text-primary" />
                    <span className="text-slate-500">Presupuesto:</span>
                    <span className="font-bold text-slate-900">${(tender.budget / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    <span className="text-slate-500">Fecha Límite:</span>
                    <span className="font-bold text-slate-900">{new Date(tender.deadline).toLocaleDateString('es')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClockIcon className="w-5 h-5 text-primary" />
                    <span className="text-slate-500">Publicado:</span>
                    <span className="font-bold text-slate-900">{new Date(tender.publishedAt).toLocaleDateString('es')}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Link href="/ai-assistant">
                  <Button className="w-full">
                    <BrainIcon className="w-5 h-5" />
                    Generar Propuesta
                  </Button>
                </Link>
                <a href={tender.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full">
                    <GlobeIcon className="w-5 h-5" />
                    Ver en Portal
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-sm mb-6">
            <div className="border-b border-slate-100 flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 font-medium whitespace-nowrap ${activeTab === 'overview' ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Resumen
              </button>
              <button
                onClick={() => setActiveTab('analysis')}
                className={`px-6 py-4 font-medium whitespace-nowrap ${activeTab === 'analysis' ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Análisis IA
              </button>
              <button
                onClick={() => setActiveTab('documents')}
                className={`px-6 py-4 font-medium whitespace-nowrap ${activeTab === 'documents' ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Documentos ({tenderDocuments.length})
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">Descripción</h3>
                    <p className="text-slate-600">{tender.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">Requisitos Principales</h3>
                    <ul className="space-y-2">
                      {tender.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircleIcon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BrainIcon className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-slate-900">Score de Compatibilidad IA</span>
                      </div>
                      <span className={`text-2xl font-bold ${tender.aiScore >= 80 ? 'text-secondary' : tender.aiScore >= 60 ? 'text-amber-500' : 'text-slate-500'}`}>
                        {tender.aiScore}%
                      </span>
                    </div>
                    <div className="progress-bar h-3">
                      <div className="progress-fill" style={{ width: `${tender.aiScore}%` }}></div>
                    </div>
                    <p className="text-sm text-slate-600 mt-3">{tender.aiSummary}</p>
                  </div>
                </div>
              )}

              {activeTab === 'analysis' && analysis && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">Resumen del Análisis</h3>
                    <p className="text-slate-600">{analysis.summary}</p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-slate-900 mb-3">Requisitos Clave</h4>
                      <ul className="space-y-2">
                        {analysis.keyRequirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircleIcon className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-slate-600">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-3">Criterios de Elegibilidad</h4>
                      <ul className="space-y-2">
                        {analysis.eligibilityCriteria.map((crit, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircleIcon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-slate-600">{crit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 mb-3">Criterios de Evaluación</h4>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {analysis.evaluationCriteria.map((crit, i) => (
                        <div key={i} className="bg-slate-50 rounded-xl p-4 text-center">
                          <div className="text-2xl font-bold text-primary">{crit.weight}%</div>
                          <div className="text-sm text-slate-600">{crit.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-slate-900 mb-3">Recomendaciones</h4>
                      <ul className="space-y-2">
                        {analysis.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="w-5 h-5 bg-secondary/10 text-secondary rounded flex items-center justify-center flex-shrink-0 text-xs font-bold">{i + 1}</span>
                            <span className="text-slate-600">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-3">Riesgos Identificados</h4>
                      <ul className="space-y-2">
                        {analysis.risks.map((risk, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <AlertCircleIcon className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-600">{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div>
                      <div className="text-sm text-slate-500">Probabilidad de Éxito Estimada</div>
                      <div className="text-3xl font-bold text-secondary">{analysis.winProbability}%</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">Esfuerzo Estimado</div>
                      <div className="text-lg font-semibold text-slate-900">{analysis.estimatedEffort}</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'analysis' && !analysis && (
                <div className="text-center py-12">
                  <BrainIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Análisis no disponible</h3>
                  <p className="text-slate-600 mb-6">Ejecuta el análisis de IA para obtener información detallada.</p>
                  <Link href="/ai-assistant"><Button>Ejecutar Análisis IA</Button></Link>
                </div>
              )}

              {activeTab === 'documents' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-900">Documentos</h3>
                    <Button variant="outline" size="sm">
                      <UploadIcon className="w-4 h-4" />
                      Subir Documento
                    </Button>
                  </div>
                  {tenderDocuments.length > 0 ? (
                    <div className="space-y-3">
                      {tenderDocuments.map((doc) => (
                        <div key={doc.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <FileTextIcon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-slate-900 truncate">{doc.name}</div>
                            <div className="text-sm text-slate-500">{doc.size} - {new Date(doc.uploadedAt).toLocaleDateString('es')}</div>
                          </div>
                          <span className="badge bg-slate-200 text-slate-600">{doc.category}</span>
                          <button className="p-2 text-slate-400 hover:text-primary">
                            <DownloadIcon className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <DocumentIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Sin documentos</h3>
                      <p className="text-slate-600">No hay documentos asociados a esta licitación.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

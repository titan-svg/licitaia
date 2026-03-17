'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, BellIcon, SearchIcon, LogoutIcon, TrendingUpIcon, ClockIcon, CheckCircleIcon, AlertCircleIcon, ChevronRightIcon, CalendarIcon, CurrencyIcon, EyeIcon, BrainIcon } from '@/components/ui/Icons';
import { tenders, notifications, stats } from '@/data/mockData';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const user = { name: 'María González', company: 'Constructora ABC S.A.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  const recentTenders = tenders.slice(0, 4);
  const unreadNotifications = notifications.filter(n => !n.read);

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
            const isActive = activeTab === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setActiveTab(link.id)}
                className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
              >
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
          <Link href="/login" className="flex items-center gap-2 mt-3 px-3 py-2 text-slate-500 hover:text-red-500 transition-colors text-sm">
            <LogoutIcon className="w-4 h-4" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <div className="lg:hidden">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <LogoIcon className="w-5 h-5 text-white" />
                  </div>
                </Link>
              </div>
              <div className="relative hidden sm:block">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar licitaciones..."
                  className="pl-10 pr-4 py-2 w-80 bg-slate-100 rounded-xl border-0 focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/notifications" className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl">
                <BellIcon className="w-6 h-6" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </Link>
              <Link href="/tenders">
                <Button size="sm">Nueva Búsqueda</Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-primary rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">Bienvenida, {user.name.split(' ')[0]}</h1>
                <p className="text-white/80">Tienes {unreadNotifications.length} notificaciones nuevas y {stats.pendingAnalysis} análisis pendientes</p>
              </div>
              <Link href="/ai-assistant">
                <Button variant="secondary" size="sm">
                  <BrainIcon className="w-4 h-4" />
                  Asistente IA
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <TenderIcon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm text-secondary font-medium flex items-center gap-1">
                  <TrendingUpIcon className="w-4 h-4" />
                  +12%
                </span>
              </div>
              <div className="text-2xl font-bold text-slate-900">{stats.activeTenders}</div>
              <div className="text-sm text-slate-500">Licitaciones Activas</div>
            </div>

            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-sm text-secondary font-medium">{stats.successRate}%</span>
              </div>
              <div className="text-2xl font-bold text-slate-900">{stats.wonTenders}</div>
              <div className="text-sm text-slate-500">Licitaciones Ganadas</div>
            </div>

            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <ClockIcon className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{stats.pendingAnalysis}</div>
              <div className="text-sm text-slate-500">Análisis Pendientes</div>
            </div>

            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <CurrencyIcon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900">${(stats.totalValue / 1000000).toFixed(0)}M</div>
              <div className="text-sm text-slate-500">Valor Total Gestionado</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Tenders */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Licitaciones Recientes</h2>
                <Link href="/tenders" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                  Ver todas <ChevronRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {recentTenders.map((tender) => (
                  <Link href={`/tender/${tender.id}`} key={tender.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                      <Image src={tender.entityLogo} alt={tender.entity} width={48} height={48} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-slate-900 truncate">{tender.title}</h3>
                        {tender.isNew && <span className="badge badge-new">Nuevo</span>}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span>{tender.entity}</span>
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          {new Date(tender.deadline).toLocaleDateString('es')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${statusBadgeClass(tender.status)}`}>
                        {statusLabel(tender.status)}
                      </span>
                      <div className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                        <AIIcon className="w-4 h-4" />
                        {tender.aiScore}%
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Notifications & Quick Actions */}
            <div className="space-y-6">
              {/* Notifications */}
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">Notificaciones</h2>
                  <Link href="/notifications" className="text-primary text-sm font-medium hover:underline">
                    Ver todas
                  </Link>
                </div>
                <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                  {notifications.slice(0, 4).map((notification) => (
                    <div key={notification.id} className={`p-4 ${!notification.read ? 'bg-primary/5' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          notification.type === 'new_tender' ? 'bg-secondary/10 text-secondary' :
                          notification.type === 'ai_complete' ? 'bg-primary/10 text-primary' :
                          notification.type === 'deadline' ? 'bg-amber-100 text-amber-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {notification.type === 'new_tender' && <TenderIcon className="w-4 h-4" />}
                          {notification.type === 'ai_complete' && <AIIcon className="w-4 h-4" />}
                          {notification.type === 'deadline' && <ClockIcon className="w-4 h-4" />}
                          {notification.type === 'status_change' && <CheckCircleIcon className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">{notification.title}</p>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{notification.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Acciones Rápidas</h2>
                <div className="space-y-3">
                  <Link href="/ai-assistant" className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl hover:from-primary/10 hover:to-secondary/10 transition-colors">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <BrainIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Analizar Pliego</div>
                      <div className="text-xs text-slate-500">Usar IA para análisis</div>
                    </div>
                  </Link>
                  <Link href="/documents" className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                      <DocumentIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Subir Documento</div>
                      <div className="text-xs text-slate-500">Agregar a repositorio</div>
                    </div>
                  </Link>
                  <Link href="/settings" className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                      <SettingsIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">Configurar Alertas</div>
                      <div className="text-xs text-slate-500">Palabras clave</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, UsersIcon, SettingsIcon, BellIcon, SearchIcon, LogoutIcon, TrendingUpIcon, CheckCircleIcon, AlertCircleIcon, ChevronRightIcon, DatabaseIcon, ServerIcon, BarChartIcon, EditIcon, TrashIcon, EyeIcon } from '@/components/ui/Icons';
import { clients, adminStats } from '@/data/mockData';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon },
    { id: 'clients', label: 'Clientes', icon: UsersIcon },
    { id: 'analytics', label: 'Analíticas', icon: BarChartIcon },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon },
  ];

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const planBadgeClass = (plan: string) => {
    switch (plan) {
      case 'enterprise': return 'bg-purple-100 text-purple-700';
      case 'professional': return 'bg-blue-100 text-blue-700';
      case 'basic': return 'bg-slate-100 text-slate-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const statusBadgeClass = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'inactive': return 'bg-red-100 text-red-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-white z-40 hidden lg:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-secondary rounded-xl flex items-center justify-center">
              <LogoIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold">LicitaIA</span>
              <div className="text-xs text-slate-400">Admin Panel</div>
            </div>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <Link href="/login" className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors">
            <LogoutIcon className="w-5 h-5" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold text-slate-900">
              {activeTab === 'overview' && 'Panel de Administración'}
              {activeTab === 'clients' && 'Gestión de Clientes'}
              {activeTab === 'analytics' && 'Analíticas'}
              {activeTab === 'settings' && 'Configuración del Sistema'}
            </h1>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-500 hover:text-slate-700">
                <BellIcon className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </header>

        <main className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="stat-card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <UsersIcon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-sm text-secondary font-medium flex items-center gap-1">
                      <TrendingUpIcon className="w-4 h-4" />
                      +{adminStats.monthlyGrowth}%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{adminStats.totalClients}</div>
                  <div className="text-sm text-slate-500">Clientes Totales</div>
                </div>

                <div className="stat-card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-secondary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{adminStats.activeClients}</div>
                  <div className="text-sm text-slate-500">Clientes Activos</div>
                </div>

                <div className="stat-card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <BarChartIcon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{adminStats.tendersProcessed.toLocaleString()}</div>
                  <div className="text-sm text-slate-500">Licitaciones Procesadas</div>
                </div>

                <div className="stat-card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <ServerIcon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{adminStats.systemUptime}%</div>
                  <div className="text-sm text-slate-500">Uptime del Sistema</div>
                </div>
              </div>

              {/* Recent Clients & System Status */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Clientes Recientes</h2>
                    <button onClick={() => setActiveTab('clients')} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                      Ver todos <ChevronRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="table-header">Cliente</th>
                          <th className="table-header">Plan</th>
                          <th className="table-header">Estado</th>
                          <th className="table-header">Licitaciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.slice(0, 5).map((client) => (
                          <tr key={client.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="table-cell">
                              <div className="flex items-center gap-3">
                                <Image src={client.avatar} alt={client.name} width={36} height={36} className="rounded-full" />
                                <div>
                                  <div className="font-medium text-slate-900">{client.name}</div>
                                  <div className="text-sm text-slate-500">{client.company}</div>
                                </div>
                              </div>
                            </td>
                            <td className="table-cell">
                              <span className={`badge ${planBadgeClass(client.plan)}`}>{client.plan}</span>
                            </td>
                            <td className="table-cell">
                              <span className={`badge ${statusBadgeClass(client.status)}`}>{client.status}</span>
                            </td>
                            <td className="table-cell font-medium text-slate-900">{client.tenderCount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-4">Estado del Sistema</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-slate-600">API Principal</span>
                        </div>
                        <span className="text-green-600 text-sm font-medium">Operativo</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-slate-600">Motor IA</span>
                        </div>
                        <span className="text-green-600 text-sm font-medium">Operativo</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-slate-600">Base de Datos</span>
                        </div>
                        <span className="text-green-600 text-sm font-medium">Operativo</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="text-slate-600">Web Scraper</span>
                        </div>
                        <span className="text-green-600 text-sm font-medium">Operativo</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-primary rounded-2xl p-6 text-white">
                    <h3 className="font-bold mb-2">Análisis IA este mes</h3>
                    <div className="text-3xl font-bold mb-1">{adminStats.aiAnalysesRun.toLocaleString()}</div>
                    <p className="text-white/80 text-sm">Análisis ejecutados</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'clients' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar clientes..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="input-field pl-12"
                    />
                  </div>
                  <Button>Agregar Cliente</Button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50">
                      <th className="table-header">Cliente</th>
                      <th className="table-header">Email</th>
                      <th className="table-header">Plan</th>
                      <th className="table-header">Estado</th>
                      <th className="table-header">Licitaciones</th>
                      <th className="table-header">Tasa Éxito</th>
                      <th className="table-header">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="border-b border-slate-50 hover:bg-slate-50">
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <Image src={client.avatar} alt={client.name} width={40} height={40} className="rounded-full" />
                            <div>
                              <div className="font-medium text-slate-900">{client.name}</div>
                              <div className="text-sm text-slate-500">{client.company}</div>
                            </div>
                          </div>
                        </td>
                        <td className="table-cell text-slate-600">{client.email}</td>
                        <td className="table-cell">
                          <span className={`badge ${planBadgeClass(client.plan)}`}>{client.plan}</span>
                        </td>
                        <td className="table-cell">
                          <span className={`badge ${statusBadgeClass(client.status)}`}>{client.status}</span>
                        </td>
                        <td className="table-cell font-medium text-slate-900">{client.tenderCount}</td>
                        <td className="table-cell">
                          <span className={`font-medium ${client.successRate >= 70 ? 'text-secondary' : client.successRate >= 50 ? 'text-amber-500' : 'text-slate-500'}`}>
                            {client.successRate}%
                          </span>
                        </td>
                        <td className="table-cell">
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg">
                              <EditIcon className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Configuración General</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nombre de la Plataforma</label>
                    <input type="text" className="input-field" defaultValue="LicitaIA" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email de Soporte</label>
                    <input type="email" className="input-field" defaultValue="soporte@licitaia.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Frecuencia de Monitoreo (minutos)</label>
                    <input type="number" className="input-field" defaultValue="30" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Configuración de IA</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Modelo de Análisis</label>
                    <select className="input-field">
                      <option>GPT-4 Turbo</option>
                      <option>Claude 3 Opus</option>
                      <option>Gemini Pro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Temperatura del Modelo</label>
                    <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" className="w-full" />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button>Guardar Cambios</Button>
                <Button variant="outline">Cancelar</Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

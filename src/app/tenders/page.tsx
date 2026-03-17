'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, BellIcon, SearchIcon, LogoutIcon, FilterIcon, CalendarIcon, CurrencyIcon, ChevronDownIcon, EyeIcon, BrainIcon } from '@/components/ui/Icons';
import { tenders, categories, tenderStatuses } from '@/data/mockData';

export default function TendersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('deadline');

  const user = { name: 'María González', company: 'Constructora ABC S.A.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  const filteredTenders = tenders
    .filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.entity.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || t.category === selectedCategory;
      const matchesStatus = !selectedStatus || t.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      if (sortBy === 'budget') return b.budget - a.budget;
      if (sortBy === 'aiScore') return b.aiScore - a.aiScore;
      return 0;
    });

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
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold text-slate-900">Licitaciones</h1>
            <div className="flex items-center gap-4">
              <Link href="/notifications" className="relative p-2 text-slate-500 hover:text-slate-700">
                <BellIcon className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar licitaciones..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-12"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none"
              >
                <option value="">Todas las Categorías</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none"
              >
                <option value="">Todos los Estados</option>
                {tenderStatuses.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-slate-200 rounded-xl focus:border-primary outline-none"
              >
                <option value="deadline">Ordenar: Fecha Límite</option>
                <option value="budget">Ordenar: Presupuesto</option>
                <option value="aiScore">Ordenar: Score IA</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-4">
            <p className="text-slate-600">
              <span className="font-semibold text-slate-900">{filteredTenders.length}</span> licitaciones encontradas
            </p>
          </div>

          {/* Tenders Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredTenders.map((tender) => (
              <div key={tender.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                      <Image src={tender.entityLogo} alt={tender.entity} width={56} height={56} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-slate-900 line-clamp-1">{tender.title}</h3>
                        {tender.isNew && <span className="badge badge-new">Nuevo</span>}
                      </div>
                      <p className="text-sm text-slate-500">{tender.entity}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`badge ${statusBadgeClass(tender.status)}`}>{statusLabel(tender.status)}</span>
                        <span className="badge bg-slate-100 text-slate-600">{tender.category}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{tender.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CurrencyIcon className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">Presupuesto:</span>
                      <span className="font-semibold text-slate-900">${(tender.budget / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">Límite:</span>
                      <span className="font-semibold text-slate-900">{new Date(tender.deadline).toLocaleDateString('es')}</span>
                    </div>
                  </div>

                  {/* AI Score */}
                  <div className="bg-slate-50 rounded-xl p-3 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <BrainIcon className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-slate-700">Score IA</span>
                      </div>
                      <span className={`text-lg font-bold ${tender.aiScore >= 80 ? 'text-secondary' : tender.aiScore >= 60 ? 'text-amber-500' : 'text-slate-500'}`}>
                        {tender.aiScore}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${tender.aiScore}%` }}></div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link href={`/tender/${tender.id}`} className="flex-1">
                      <Button className="w-full" size="sm">
                        <EyeIcon className="w-4 h-4" />
                        Ver Detalle
                      </Button>
                    </Link>
                    <Link href="/ai-assistant">
                      <Button variant="outline" size="sm">
                        <AIIcon className="w-4 h-4" />
                        Analizar
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

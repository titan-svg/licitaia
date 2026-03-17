'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, SearchIcon, UploadIcon, FolderIcon, FileTextIcon, DownloadIcon, TrashIcon, EyeIcon, FilterIcon } from '@/components/ui/Icons';
import { documents } from '@/data/mockData';

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const user = { name: 'María González', company: 'Constructora ABC S.A.', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  const categories = ['pliego', 'propuesta', 'anexo', 'certificado'];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryLabel = (cat: string) => {
    switch (cat) {
      case 'pliego': return 'Pliego';
      case 'propuesta': return 'Propuesta';
      case 'anexo': return 'Anexo';
      case 'certificado': return 'Certificado';
      default: return cat;
    }
  };

  const categoryColor = (cat: string) => {
    switch (cat) {
      case 'pliego': return 'bg-blue-100 text-blue-700';
      case 'propuesta': return 'bg-green-100 text-green-700';
      case 'anexo': return 'bg-purple-100 text-purple-700';
      case 'certificado': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const fileIcon = (type: string) => {
    return <FileTextIcon className="w-6 h-6 text-primary" />;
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
            const isActive = link.id === 'documents';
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
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold text-slate-900">Documentos</h1>
            <Button>
              <UploadIcon className="w-5 h-5" />
              Subir Documento
            </Button>
          </div>
        </header>

        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FolderIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{documents.filter(d => d.category === 'pliego').length}</div>
                  <div className="text-sm text-slate-500">Pliegos</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <FolderIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{documents.filter(d => d.category === 'propuesta').length}</div>
                  <div className="text-sm text-slate-500">Propuestas</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FolderIcon className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{documents.filter(d => d.category === 'anexo').length}</div>
                  <div className="text-sm text-slate-500">Anexos</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <FolderIcon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{documents.filter(d => d.category === 'certificado').length}</div>
                  <div className="text-sm text-slate-500">Certificados</div>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar documentos..."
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
                {categories.map(cat => <option key={cat} value={cat}>{categoryLabel(cat)}</option>)}
              </select>
            </div>
          </div>

          {/* Documents List */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="table-header">Documento</th>
                    <th className="table-header">Categoría</th>
                    <th className="table-header">Tamaño</th>
                    <th className="table-header">Fecha</th>
                    <th className="table-header">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="border-b border-slate-50 hover:bg-slate-50">
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                            {fileIcon(doc.type)}
                          </div>
                          <div>
                            <div className="font-medium text-slate-900">{doc.name}</div>
                            <div className="text-sm text-slate-500">.{doc.type.toUpperCase()}</div>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className={`badge ${categoryColor(doc.category)}`}>{categoryLabel(doc.category)}</span>
                      </td>
                      <td className="table-cell text-slate-600">{doc.size}</td>
                      <td className="table-cell text-slate-600">{new Date(doc.uploadedAt).toLocaleDateString('es')}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg">
                            <EyeIcon className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 rounded-lg">
                            <DownloadIcon className="w-4 h-4" />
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

          {filteredDocuments.length === 0 && (
            <div className="text-center py-12">
              <DocumentIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No se encontraron documentos</h3>
              <p className="text-slate-600">Intenta con otros términos de búsqueda</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

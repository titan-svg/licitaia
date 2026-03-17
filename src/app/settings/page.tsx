'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, DashboardIcon, TenderIcon, DocumentIcon, AIIcon, SettingsIcon, UserIcon, BellIcon, LockIcon, DatabaseIcon, PlusIcon, TrashIcon } from '@/components/ui/Icons';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [keywords, setKeywords] = useState(['construcción', 'obras públicas', 'infraestructura']);
  const [newKeyword, setNewKeyword] = useState('');

  const user = {
    name: 'María González',
    company: 'Constructora ABC S.A.',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    email: 'maria@constructora-abc.com',
    phone: '+54 11 4567-8901'
  };

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
    { id: 'tenders', label: 'Licitaciones', icon: TenderIcon, href: '/tenders' },
    { id: 'documents', label: 'Documentos', icon: DocumentIcon, href: '/documents' },
    { id: 'ai', label: 'Asistente IA', icon: AIIcon, href: '/ai-assistant' },
    { id: 'settings', label: 'Configuración', icon: SettingsIcon, href: '/settings' },
  ];

  const settingsTabs = [
    { id: 'profile', label: 'Perfil', icon: UserIcon },
    { id: 'alerts', label: 'Alertas', icon: BellIcon },
    { id: 'security', label: 'Seguridad', icon: LockIcon },
    { id: 'integrations', label: 'Integraciones', icon: DatabaseIcon },
  ];

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter(k => k !== keyword));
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
            const isActive = link.id === 'settings';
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
          <div className="px-6 py-4">
            <h1 className="text-xl font-bold text-slate-900">Configuración</h1>
          </div>
        </header>

        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            {/* Settings Tabs */}
            <div className="bg-white rounded-2xl shadow-sm mb-6">
              <div className="flex border-b border-slate-100 overflow-x-auto">
                {settingsTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                        activeTab === tab.id
                          ? 'text-primary border-b-2 border-primary'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Información del Perfil</h2>

                <div className="flex items-center gap-6 mb-8">
                  <Image src={user.avatar} alt={user.name} width={80} height={80} className="rounded-full" />
                  <div>
                    <Button variant="outline" size="sm">Cambiar Foto</Button>
                    <p className="text-sm text-slate-500 mt-2">JPG, PNG. Máximo 2MB</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nombre Completo</label>
                    <input type="text" className="input-field" defaultValue={user.name} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Empresa</label>
                    <input type="text" className="input-field" defaultValue={user.company} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" className="input-field" defaultValue={user.email} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                    <input type="tel" className="input-field" defaultValue={user.phone} />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button>Guardar Cambios</Button>
                  <Button variant="outline">Cancelar</Button>
                </div>
              </div>
            )}

            {/* Alerts Settings */}
            {activeTab === 'alerts' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Palabras Clave de Búsqueda</h2>
                  <p className="text-slate-600 mb-4">Define las palabras clave que usará el sistema para detectar licitaciones relevantes para tu empresa.</p>

                  <div className="flex gap-3 mb-4">
                    <input
                      type="text"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
                      placeholder="Agregar palabra clave..."
                      className="input-field flex-1"
                    />
                    <Button onClick={addKeyword}>
                      <PlusIcon className="w-5 h-5" />
                      Agregar
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword) => (
                      <span key={keyword} className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg">
                        {keyword}
                        <button onClick={() => removeKeyword(keyword)} className="hover:text-red-500">
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Preferencias de Notificación</h2>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Nuevas licitaciones</div>
                        <div className="text-sm text-slate-500">Recibe alertas cuando se detecten nuevas licitaciones</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Fechas límite</div>
                        <div className="text-sm text-slate-500">Recordatorios antes de que venzan las licitaciones</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Análisis completados</div>
                        <div className="text-sm text-slate-500">Notificaciones cuando la IA termine un análisis</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Resumen semanal</div>
                        <div className="text-sm text-slate-500">Recibe un resumen semanal de actividad</div>
                      </div>
                      <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
                    </label>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Frecuencia de notificaciones por email</label>
                    <select className="input-field">
                      <option>Inmediata</option>
                      <option>Cada hora</option>
                      <option>Diaria</option>
                      <option>Semanal</option>
                    </select>
                  </div>
                </div>

                <Button>Guardar Preferencias</Button>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Cambiar Contraseña</h2>

                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Contraseña Actual</label>
                      <input type="password" className="input-field" placeholder="••••••••" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Nueva Contraseña</label>
                      <input type="password" className="input-field" placeholder="••••••••" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Confirmar Nueva Contraseña</label>
                      <input type="password" className="input-field" placeholder="••••••••" />
                    </div>
                    <Button>Actualizar Contraseña</Button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Autenticación de Dos Factores</h2>
                  <p className="text-slate-600 mb-4">Añade una capa extra de seguridad a tu cuenta.</p>
                  <Button variant="outline">Configurar 2FA</Button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Sesiones Activas</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Chrome en Windows</div>
                        <div className="text-sm text-slate-500">Buenos Aires, Argentina - Activo ahora</div>
                      </div>
                      <span className="badge bg-green-100 text-green-700">Actual</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <div className="font-medium text-slate-900">Safari en iPhone</div>
                        <div className="text-sm text-slate-500">Buenos Aires, Argentina - Hace 2 días</div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-red-500">Cerrar</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations Settings */}
            {activeTab === 'integrations' && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Integraciones</h2>
                <p className="text-slate-600 mb-6">Conecta LicitaIA con otras herramientas que usas.</p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                        <span className="text-xl">📧</span>
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">Google Workspace</div>
                        <div className="text-sm text-slate-500">Sincroniza con Gmail y Calendar</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Conectar</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                        <span className="text-xl">📁</span>
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">Google Drive</div>
                        <div className="text-sm text-slate-500">Almacena documentos automáticamente</div>
                      </div>
                    </div>
                    <span className="badge bg-green-100 text-green-700">Conectado</span>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                        <span className="text-xl">💬</span>
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">Slack</div>
                        <div className="text-sm text-slate-500">Recibe notificaciones en Slack</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Conectar</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { LogoIcon, MailIcon, LockIcon, UserIcon, BuildingIcon, EyeIcon, CheckCircleIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<'client' | 'admin'>('client');

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <LogoIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Licita</span>
              <span className="text-secondary">IA</span>
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h1>
          <p className="text-slate-600 mb-8">
            {isLogin
              ? 'Accede a tu panel de gestión de licitaciones'
              : 'Comienza tu prueba gratuita de 14 días'
            }
          </p>

          {/* User Type Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setUserType('client')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                userType === 'client'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Cliente
            </button>
            <button
              onClick={() => setUserType('admin')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                userType === 'admin'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Administrador
            </button>
          </div>

          <form className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nombre Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Tu nombre completo"
                      className="input-field pl-12"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Empresa</label>
                  <div className="relative">
                    <BuildingIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Nombre de tu empresa"
                      className="input-field pl-12"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Correo Electrónico</label>
              <div className="relative">
                <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="input-field pl-12"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Contraseña</label>
              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  placeholder="********"
                  className="input-field pl-12 pr-12"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2">
                  <EyeIcon className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" className="rounded border-slate-300" />
                  Recordarme
                </label>
                <a href="#" className="text-sm text-primary hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            )}

            {!isLogin && (
              <label className="flex items-start gap-2 text-sm text-slate-600">
                <input type="checkbox" className="rounded border-slate-300 mt-1" />
                <span>
                  Acepto los{' '}
                  <a href="#" className="text-primary hover:underline">Términos de Servicio</a>
                  {' '}y la{' '}
                  <a href="#" className="text-primary hover:underline">Política de Privacidad</a>
                </span>
              </label>
            )}

            <Link href={userType === 'admin' ? '/admin' : '/dashboard'}>
              <Button className="w-full" size="lg">
                {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </Button>
            </Link>
          </form>

          <div className="mt-6 text-center">
            <span className="text-slate-600">
              {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            </span>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-primary font-semibold hover:underline"
            >
              {isLogin ? 'Regístrate' : 'Inicia Sesión'}
            </button>
          </div>

          {!isLogin && (
            <div className="mt-8 p-4 bg-secondary/10 rounded-xl">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-slate-900">Prueba gratuita de 14 días</p>
                  <p className="text-slate-600">Sin tarjeta de crédito requerida. Acceso completo a todas las funciones.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=1600&fit=crop"
          alt="Gestión de licitaciones"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/80"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Gestiona tus licitaciones con inteligencia artificial</h2>
            <p className="text-xl text-white/80 mb-8">
              Automatiza el análisis, detecta oportunidades y genera propuestas ganadoras.
            </p>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold">+500</div>
                <div className="text-white/70 text-sm">Empresas</div>
              </div>
              <div>
                <div className="text-3xl font-bold">68%</div>
                <div className="text-white/70 text-sm">Tasa de Éxito</div>
              </div>
              <div>
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-white/70 text-sm">Monitoreo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

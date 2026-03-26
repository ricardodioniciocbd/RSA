'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Lock, Unlock, Shield, Key, Eye, EyeOff, ShieldCheck, Globe, MessageSquare, FileCheck, Bitcoin, Network, CheckCircle } from 'lucide-react';

export default function Concepts() {
  return (
    <div className="space-y-8">
      <Card className="border-2 dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-800">
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <Key className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Clave Pública vs Clave Privada
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Clave Pública
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <Globe className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Se comparte libremente con todos</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <Lock className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Se utiliza para cifrar mensajes</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Verifica firmas digitales</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">No compromete la seguridad al compartirse</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <EyeOff className="w-5 h-5 text-red-600 dark:text-red-400" />
                  Clave Privada
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <EyeOff className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Se mantiene en secreto absoluto</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <Unlock className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Se utiliza para descifrar mensajes</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <FileCheck className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Crea firmas digitales</span>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-slate-200 dark:bg-slate-600 rounded-lg">
                    <Shield className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 dark:text-gray-100">Debe protegerse siempre</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-800">
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <Network className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Intercambio Seguro de Claves
          </CardTitle>
          <CardDescription className="flex items-start gap-2 mt-2 text-gray-700 dark:text-gray-300">
            <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
            <span>
              Permite que dos partes establezcan una clave secreta compartida a través de un canal inseguro
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="space-y-6">
            <p className="text-gray-700 dark:text-gray-300 flex items-start gap-2">
              <Key className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <span>
                El intercambio seguro de claves resuelve un problema fundamental en criptografía: 
                ¿cómo pueden dos personas que nunca se han conocido establecer una comunicación segura 
                a través de un canal público donde cualquiera puede estar escuchando?
              </span>
            </p>
            
            <Separator />
            
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2 text-gray-900 dark:text-gray-100">
                <CheckCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Características principales:
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 p-3 bg-slate-100 dark:bg-slate-600 rounded-lg">
                  <Network className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-900 dark:text-gray-100">No requiere un canal seguro previo</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-slate-100 dark:bg-slate-600 rounded-lg">
                  <EyeOff className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-900 dark:text-gray-100">Los observadores no pueden obtener la clave secreta</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-slate-100 dark:bg-slate-600 rounded-lg">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-900 dark:text-gray-100">Basado en problemas matemáticos difíciles de resolver</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-slate-100 dark:bg-slate-600 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-900 dark:text-gray-100">Fundamental para la seguridad en internet</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-800">
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <Globe className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            Aplicaciones en el Mundo Real
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600">
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  HTTPS / TLS
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-900 dark:text-gray-100">
                Protege las comunicaciones web, asegurando que tus datos bancarios y contraseñas 
                viajen de forma segura por internet.
              </CardContent>
            </Card>

            <Card className="bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600">
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <MessageSquare className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Mensajería Cifrada
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-900 dark:text-gray-100">
                Aplicaciones como WhatsApp y Signal usan criptografía asimétrica para proteger 
                tus conversaciones privadas.
              </CardContent>
            </Card>

            <Card className="bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600">
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <FileCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Firmas Digitales
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-900 dark:text-gray-100">
                Verifican la autenticidad de documentos electrónicos y transacciones, 
                asegurando que no han sido alterados.
              </CardContent>
            </Card>

            <Card className="bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600">
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Bitcoin className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  Criptomonedas
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-900 dark:text-gray-100">
                Bitcoin y otras criptomonedas utilizan criptografía asimétrica para 
                asegurar las transacciones y proteger las billeteras digitales.
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-blue-500 dark:border-blue-700">
        <CardHeader className="bg-blue-50 dark:bg-slate-800">
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Principio Fundamental
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-2 p-6 bg-slate-100 dark:bg-slate-700 rounded-lg">
              <Key className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <p className="text-lg font-semibold text-center text-gray-900 dark:text-gray-100">
                Lo que se cifra con una clave, solo se puede descifrar con su pareja
              </p>
            </div>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="p-6 bg-slate-100 dark:bg-slate-600 rounded-lg border-2 border-slate-300 dark:border-slate-500">
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Cifrado con clave pública:</p>
                </div>
                <p className="text-gray-900 dark:text-gray-100">
                  Cualquiera puede cifrar un mensaje para ti usando tu clave pública, 
                  pero solo tú puedes descifrarlo con tu clave privada.
                </p>
              </div>
              <div className="p-6 bg-slate-100 dark:bg-slate-600 rounded-lg border-2 border-slate-300 dark:border-slate-500">
                <div className="flex items-center gap-2 mb-3">
                  <FileCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Firma con clave privada:</p>
                </div>
                <p className="text-gray-900 dark:text-gray-100">
                  Solo tú puedes firmar un documento con tu clave privada, 
                  pero cualquiera puede verificar que fuiste tú usando tu clave pública.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DiffieHellmanSimulation from '@/components/diffie-hellman-simulation';
import RSASimulation from '@/components/rsa-simulation';
import Concepts from '@/components/concepts';
import { Shield, Shuffle, Lock, BookOpen } from 'lucide-react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="absolute top-4 right-4">
          <AnimatedThemeToggler className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700" />
        </div>
        
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Shield className="w-12 h-12 text-purple-600 dark:text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-fuchsia-600 dark:from-purple-400 dark:via-purple-300 dark:to-fuchsia-400 bg-clip-text text-transparent">
              Criptografía Asimétrica
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Equipo 3 - Simulación Interactiva
          </p>
        </header>

        <Tabs defaultValue="diffie-hellman" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="diffie-hellman" className="flex items-center gap-2">
              <Shuffle className="w-4 h-4" />
              Diffie-Hellman
            </TabsTrigger>
            <TabsTrigger value="rsa" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              RSA
            </TabsTrigger>
            <TabsTrigger value="conceptos" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Conceptos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diffie-hellman">
            <DiffieHellmanSimulation />
          </TabsContent>

          <TabsContent value="rsa">
            <RSASimulation />
          </TabsContent>

          <TabsContent value="conceptos">
            <Concepts />
          </TabsContent>
        </Tabs>

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Equipo 3 - Técnicas de Seguridad de la Información</p>
        </footer>
      </div>
    </main>
  );
}

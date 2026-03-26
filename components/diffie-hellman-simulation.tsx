'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { modPow } from '@/lib/crypto-utils';
import { Palette, Shuffle, Eye, EyeOff, Calculator, UserCircle, CheckCircle, ArrowRightLeft } from 'lucide-react';

export default function DiffieHellmanSimulation() {
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);
  const [showMath, setShowMath] = useState(false);
  const [mathResult, setMathResult] = useState<{
    A: number;
    B: number;
    secret: number;
  } | null>(null);

  const [params, setParams] = useState({
    p: 23,
    g: 5,
    a: 6,
    b: 15,
  });

  const animationSteps = [
    { text: 'Alice envía su mezcla NARANJA a Bob', color: 'bg-orange-100' },
    { text: 'Bob envía su mezcla VERDE a Alice', color: 'bg-blue-100' },
    { text: 'Alice mezcla VERDE + su ROJO secreto = MARRÓN', color: 'bg-amber-100' },
    { text: 'Bob mezcla NARANJA + su AZUL secreto = MARRÓN', color: 'bg-amber-100' },
    { text: 'Ambos tienen el mismo color MARRÓN', color: 'bg-green-100' },
  ];

  const startAnimation = () => {
    setShowAnimation(true);
    setAnimationStep(0);
    
    const interval = setInterval(() => {
      setAnimationStep(prev => {
        if (prev >= animationSteps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
  };

  const calculateDH = () => {
    const { p, g, a, b } = params;
    const A = modPow(g, a, p);
    const B = modPow(g, b, p);
    const aliceSecret = modPow(B, a, p);
    const bobSecret = modPow(A, b, p);
    
    setMathResult({
      A,
      B,
      secret: aliceSecret,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Analogía: Mezcla de Colores
          </CardTitle>
          <CardDescription className="flex items-start gap-2 mt-2">
            <Shuffle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <span>
              Imagina que Alice y Bob quieren crear un color secreto compartido, pero solo pueden comunicarse en público donde Eve puede ver todo.
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <div className="w-24 h-24 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-yellow-400 shadow-lg"></div>
                <Eye className="absolute -top-2 -right-2 w-6 h-6 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800 rounded-full p-1" />
              </div>
              <p className="text-sm font-medium">Color Base Público</p>
              <p className="text-xs text-muted-foreground">Amarillo</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <div className="w-24 h-24 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-red-500 shadow-lg"></div>
                <EyeOff className="absolute -top-2 -right-2 w-6 h-6 text-red-600 dark:text-red-400 bg-white dark:bg-slate-800 rounded-full p-1" />
              </div>
              <p className="text-sm font-medium flex items-center gap-1">
                <UserCircle className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                Secreto de Alice
              </p>
              <p className="text-xs text-muted-foreground">Rojo</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <div className="w-24 h-24 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-blue-500 shadow-lg"></div>
                <EyeOff className="absolute -top-2 -right-2 w-6 h-6 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800 rounded-full p-1" />
              </div>
              <p className="text-sm font-medium flex items-center gap-1">
                <UserCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Secreto de Bob
              </p>
              <p className="text-xs text-muted-foreground">Azul</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <div className="w-24 h-24 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-amber-700 shadow-lg"></div>
                <CheckCircle className="absolute -top-2 -right-2 w-6 h-6 text-green-600 dark:text-green-400 bg-white dark:bg-slate-800 rounded-full p-1" />
              </div>
              <p className="text-sm font-medium">Color Compartido</p>
              <p className="text-xs text-muted-foreground">Marrón</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shuffle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Simulación Visual
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-pink-200 dark:border-pink-800 bg-pink-50 dark:bg-pink-950/30 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <UserCircle className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  Alice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-red-500 shadow-lg"></div>
                    <EyeOff className="absolute -top-2 -right-2 w-5 h-5 text-red-600 dark:text-red-400 bg-white dark:bg-slate-800 rounded-full p-0.5" />
                  </div>
                  <p className="text-sm">Color Secreto: Rojo</p>
                </div>
                <div className="text-center text-2xl">
                  <Shuffle className="w-8 h-8 mx-auto text-pink-600 dark:text-pink-400" />
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-orange-500 shadow-lg"></div>
                    <Eye className="absolute -top-2 -right-2 w-5 h-5 text-orange-600 dark:text-orange-400 bg-white dark:bg-slate-800 rounded-full p-0.5" />
                  </div>
                  <p className="text-sm">Mezcla Pública: Naranja</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center">
              <Button onClick={startAnimation} size="lg" className="gap-2">
                <Shuffle className="w-5 h-5" />
                Ver Animación
              </Button>
            </div>

            <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Bob
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-blue-500 shadow-lg"></div>
                    <EyeOff className="absolute -top-2 -right-2 w-5 h-5 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800 rounded-full p-0.5" />
                  </div>
                  <p className="text-sm">Color Secreto: Azul</p>
                </div>
                <div className="text-center text-2xl">
                  <Shuffle className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-green-500 shadow-lg"></div>
                    <Eye className="absolute -top-2 -right-2 w-5 h-5 text-green-600 dark:text-green-400 bg-white dark:bg-slate-800 rounded-full p-0.5" />
                  </div>
                  <p className="text-sm">Mezcla Pública: Verde</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {showAnimation && (
            <Card className={`${animationSteps[animationStep].color} border-2 transition-all duration-500 shadow-lg dark:border-slate-600`}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-3">
                  <ArrowRightLeft className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <p className="text-center text-lg font-semibold text-gray-900">
                    {animationSteps[animationStep].text}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {animationStep >= animationSteps.length - 1 && (
            <Card className="border-green-500 dark:border-green-600 bg-green-50 dark:bg-green-950/30 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCircle className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                      <p className="text-sm">Alice obtiene:</p>
                    </div>
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-amber-700 shadow-lg"></div>
                  </div>
                  <div className="text-3xl font-bold flex items-center gap-2">
                    <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                    =
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <p className="text-sm">Bob obtiene:</p>
                    </div>
                    <div className="w-20 h-20 rounded-lg border-4 border-gray-800 dark:border-gray-600 bg-amber-700 shadow-lg"></div>
                  </div>
                </div>
                <p className="text-center mt-4 text-green-700 dark:text-green-400 font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Ambos obtienen el mismo color marrón
                </p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-lg dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Cálculos Matemáticos (Opcional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={() => setShowMath(!showMath)} variant="outline" className="gap-2">
            {showMath ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showMath ? 'Ocultar' : 'Mostrar'} Cálculos
          </Button>

          {showMath && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="p">Primo (p)</Label>
                  <Input
                    id="p"
                    type="number"
                    value={params.p}
                    onChange={(e) => setParams({ ...params, p: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="g">Base (g)</Label>
                  <Input
                    id="g"
                    type="number"
                    value={params.g}
                    onChange={(e) => setParams({ ...params, g: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="a">Secreto Alice (a)</Label>
                  <Input
                    id="a"
                    type="number"
                    value={params.a}
                    onChange={(e) => setParams({ ...params, a: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="b">Secreto Bob (b)</Label>
                  <Input
                    id="b"
                    type="number"
                    value={params.b}
                    onChange={(e) => setParams({ ...params, b: parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <Button onClick={calculateDH} className="gap-2">
                <Calculator className="w-4 h-4" />
                Calcular
              </Button>

              {mathResult && (
                <Card className="bg-green-50 dark:bg-green-950/30 border-2 border-green-500 dark:border-green-600 shadow-lg">
                  <CardContent className="pt-6 space-y-2">
                    <div className="flex items-start gap-2 p-2 bg-pink-100 dark:bg-pink-950/50 rounded">
                      <UserCircle className="w-5 h-5 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                      <p>Alice calcula su clave pública: A = {params.g}^{params.a} mod {params.p} = {mathResult.A}</p>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-blue-100 dark:bg-blue-950/50 rounded">
                      <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                      <p>Bob calcula su clave pública: B = {params.g}^{params.b} mod {params.p} = {mathResult.B}</p>
                    </div>
                    <Separator className="my-4" />
                    <p className="text-center font-semibold flex items-center justify-center gap-2">
                      <ArrowRightLeft className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      Intercambio público: A ↔ B
                    </p>
                    <Separator className="my-4" />
                    <div className="flex items-start gap-2 p-2 bg-pink-100 dark:bg-pink-950/50 rounded">
                      <UserCircle className="w-5 h-5 text-pink-600 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                      <p>Alice calcula el secreto: K = {mathResult.B}^{params.a} mod {params.p} = {mathResult.secret}</p>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-blue-100 dark:bg-blue-950/50 rounded">
                      <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                      <p>Bob calcula el secreto: K = {mathResult.A}^{params.b} mod {params.p} = {mathResult.secret}</p>
                    </div>
                    <div className="text-center text-green-700 dark:text-green-400 font-bold mt-4 flex items-center justify-center gap-2 bg-green-100 dark:bg-green-950/50 p-3 rounded-lg">
                      <CheckCircle className="w-6 h-6" />
                      Clave compartida: {mathResult.secret}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

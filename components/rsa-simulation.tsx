'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { generateRSAKeys, encryptMessage, decryptMessage } from '@/lib/crypto-utils';
import { Copy, Lock, Unlock, Key, Send, UserCircle, Eye, EyeOff, Sparkles, CheckCircle, ArrowRightLeft, ShieldCheck, Mail, Calculator } from 'lucide-react';

export default function RSASimulation() {
  const [step, setStep] = useState(1);
  const [keys, setKeys] = useState<{ n: number; e: number; d: number } | null>(null);
  const [message, setMessage] = useState('');
  const [encryptedData, setEncryptedData] = useState<number[] | null>(null);
  const [decryptedMessage, setDecryptedMessage] = useState('');
  
  const [encryptInputs, setEncryptInputs] = useState({ n: '', e: '' });
  const [decryptInputs, setDecryptInputs] = useState({ n: '', d: '' });
  
  const [showMath, setShowMath] = useState(false);

  const generateKeys = () => {
    const rsaKeys = generateRSAKeys();
    setKeys({ n: rsaKeys.n, e: rsaKeys.e, d: rsaKeys.d });
    setStep(2);
  };

  const copyPublicKey = () => {
    if (keys) {
      navigator.clipboard.writeText(`n=${keys.n}, e=${keys.e}`);
      setEncryptInputs({ n: keys.n.toString(), e: keys.e.toString() });
    }
  };

  const copyPrivateKey = () => {
    if (keys) {
      navigator.clipboard.writeText(`n=${keys.n}, d=${keys.d}`);
    }
  };

  const encryptMsg = () => {
    if (!message) {
      alert('Por favor escribe un mensaje');
      return;
    }

    const inputN = parseInt(encryptInputs.n);
    const inputE = parseInt(encryptInputs.e);

    if (!inputN || !inputE) {
      alert('Por favor ingresa la llave pública de Bob (n y e)');
      return;
    }

    if (!keys || inputN !== keys.n || inputE !== keys.e) {
      alert('Llave pública incorrecta! Verifica los valores de n y e');
      return;
    }

    const encrypted = encryptMessage(message.toUpperCase(), inputE, inputN);
    setEncryptedData(encrypted);
    setStep(3);
  };

  const decryptMsg = () => {
    const inputN = parseInt(decryptInputs.n);
    const inputD = parseInt(decryptInputs.d);

    if (!inputN || !inputD) {
      alert('Por favor ingresa la llave privada de Bob (n y d)');
      return;
    }

    if (!keys || inputN !== keys.n || inputD !== keys.d) {
      alert('Llave privada incorrecta! Solo Bob tiene la llave correcta para descifrar');
      return;
    }

    if (encryptedData) {
      const decrypted = decryptMessage(encryptedData, inputD, inputN);
      setDecryptedMessage(decrypted);
      setStep(4);
    }
  };

  const reset = () => {
    setStep(1);
    setKeys(null);
    setMessage('');
    setEncryptedData(null);
    setDecryptedMessage('');
    setEncryptInputs({ n: '', e: '' });
    setDecryptInputs({ n: '', d: '' });
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 dark:border-slate-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Analogía: El Buzón Mágico
          </CardTitle>
          <CardDescription className="flex items-start gap-2 mt-2">
            <Lock className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
            <span>
              Imagina que Bob tiene un buzón especial con dos llaves diferentes: una pública que solo puede CERRAR el buzón (cifrar) y una privada que solo puede ABRIRLO (descifrar).
            </span>
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Paso 1: Generar Llaves */}
      <Card className={step >= 1 ? 'border-blue-500 dark:border-blue-600 shadow-lg' : 'dark:border-slate-700'}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900/50 px-3 py-1 rounded-full">
              <span className="font-bold text-blue-600 dark:text-blue-400">1</span>
            </div>
            <UserCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Bob genera sus llaves
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4 flex items-start gap-2">
            <Key className="w-5 h-5 text-blue-500 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <span>Bob quiere recibir mensajes secretos. Primero necesita crear sus llaves.</span>
          </p>
          <Button onClick={generateKeys} disabled={step > 1} className="gap-2">
            <Sparkles className="w-4 h-4" />
            Crear Llaves
          </Button>
        </CardContent>
      </Card>

      {/* Paso 2: Mostrar Llaves y Cifrar */}
      {step >= 2 && keys && (
        <>
          <Card className="border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                Llaves Generadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-slate-300 dark:border-slate-600 shadow-md bg-slate-50 dark:bg-slate-600">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
                      Llave Pública de Bob
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1 text-xs">
                      <UserCircle className="w-3 h-3" />
                      Visible para todos
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-slate-200 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600">
                        <span className="font-mono text-gray-900 dark:text-gray-100">n = {keys.n}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-200 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600">
                        <span className="font-mono text-gray-900 dark:text-gray-100">e = {keys.e}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm bg-slate-200 dark:bg-slate-700 p-2 rounded text-gray-900 dark:text-gray-100">
                      <Eye className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600 dark:text-green-400" />
                      <span>Bob comparte esta llave públicamente</span>
                    </div>
                    <Button onClick={copyPublicKey} variant="outline" className="w-full gap-2">
                      <Copy className="w-4 h-4" />
                      Copiar Llave Pública
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-slate-300 dark:border-slate-600 shadow-md bg-slate-50 dark:bg-slate-600">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <EyeOff className="w-5 h-5 text-red-600 dark:text-red-400" />
                      Llave Privada de Bob
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1 text-xs">
                      <Lock className="w-3 h-3" />
                      Solo para Bob
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-slate-200 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600">
                        <span className="font-mono text-gray-900 dark:text-gray-100">n = {keys.n}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-200 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600">
                        <span className="font-mono text-gray-900 dark:text-gray-100">d = {keys.d}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm bg-slate-200 dark:bg-slate-700 p-2 rounded text-gray-900 dark:text-gray-100">
                      <EyeOff className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                      <span>Bob guarda esto en secreto</span>
                    </div>
                    <Button onClick={copyPrivateKey} variant="outline" className="w-full gap-2">
                      <Copy className="w-4 h-4" />
                      Copiar Llave Privada
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          <Card className={step >= 2 ? 'border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 shadow-lg' : 'dark:border-slate-700'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-slate-200 dark:bg-slate-600 px-3 py-1 rounded-full">
                  <span className="font-bold text-pink-600 dark:text-pink-400">2</span>
                </div>
                <UserCircle className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                Alice cifra un mensaje
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-900 dark:text-gray-100 flex items-start gap-2">
                <Mail className="w-5 h-5 text-pink-500 dark:text-pink-400 flex-shrink-0 mt-0.5" />
                <span>Alice quiere enviar un mensaje secreto a Bob. Necesita usar la llave pública de Bob para cifrarlo.</span>
              </p>
              
              <div>
                <Label htmlFor="message">Mensaje secreto</Label>
                <Input
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ej: HOLA"
                  maxLength={10}
                  disabled={step > 2}
                />
              </div>

              <Card className="border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-600">
                <CardHeader>
                  <CardTitle className="text-sm">Ingresa la llave pública de Bob</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="encrypt-n">n</Label>
                      <Input
                        id="encrypt-n"
                        type="number"
                        value={encryptInputs.n}
                        onChange={(e) => setEncryptInputs({ ...encryptInputs, n: e.target.value })}
                        placeholder="n = ?"
                        disabled={step > 2}
                        className="font-mono"
                      />
                    </div>
                    <div>
                      <Label htmlFor="encrypt-e">e</Label>
                      <Input
                        id="encrypt-e"
                        type="number"
                        value={encryptInputs.e}
                        onChange={(e) => setEncryptInputs({ ...encryptInputs, e: e.target.value })}
                        placeholder="e = ?"
                        disabled={step > 2}
                        className="font-mono"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-900 dark:text-gray-100">
                    Copia los valores de la llave pública de Bob
                  </p>
                </CardContent>
              </Card>

              <Button onClick={encryptMsg} disabled={step > 2} className="gap-2">
                <Lock className="w-4 h-4" />
                Cifrar Mensaje
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {/* Paso 3: Mensaje Cifrado y Descifrar */}
      {step >= 3 && encryptedData && (
        <>
          <Card className="border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowRightLeft className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                Mensaje Cifrado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-200 dark:bg-slate-600 shadow-md border-slate-300 dark:border-slate-600">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <p className="text-xs text-gray-900 dark:text-gray-100">Mensaje Original</p>
                    </div>
                    <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{message}</p>
                  </CardContent>
                </Card>
                <div className="flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <Send className="w-8 h-8 text-orange-600 dark:text-orange-400 animate-pulse" />
                    <Lock className="w-6 h-6 text-orange-700 dark:text-orange-500" />
                  </div>
                </div>
                <Card className="bg-slate-200 dark:bg-slate-600 shadow-md border-slate-300 dark:border-slate-600">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                      <p className="text-xs text-gray-900 dark:text-gray-100">Mensaje Cifrado</p>
                    </div>
                    <p className="text-sm font-mono break-all text-gray-900 dark:text-gray-100">{encryptedData.join('-')}</p>
                  </CardContent>
                </Card>
              </div>
              <div className="flex items-start gap-2 text-center text-sm bg-slate-200 dark:bg-slate-600 p-3 rounded-lg border border-slate-300 dark:border-slate-600 text-gray-900 dark:text-gray-100">
                <Eye className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                <span>Alice envía el mensaje cifrado por internet (cualquiera puede verlo, pero nadie puede descifrarlo)</span>
              </div>
            </CardContent>
          </Card>

          <Card className={step >= 3 ? 'border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 shadow-lg' : 'dark:border-slate-700'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-slate-200 dark:bg-slate-600 px-3 py-1 rounded-full">
                  <span className="font-bold text-blue-600 dark:text-blue-400">3</span>
                </div>
                <UserCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                Bob descifra el mensaje
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-900 dark:text-gray-100 flex items-start gap-2">
                <Key className="w-5 h-5 text-blue-500 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Bob necesita usar su llave privada secreta para descifrar el mensaje.</span>
              </p>

              <Card className="border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-600">
                <CardHeader>
                  <CardTitle className="text-sm">Ingresa la llave privada de Bob</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="decrypt-n">n</Label>
                      <Input
                        id="decrypt-n"
                        type="number"
                        value={decryptInputs.n}
                        onChange={(e) => setDecryptInputs({ ...decryptInputs, n: e.target.value })}
                        placeholder="n = ?"
                        disabled={step > 3}
                        className="font-mono"
                      />
                    </div>
                    <div>
                      <Label htmlFor="decrypt-d">d</Label>
                      <Input
                        id="decrypt-d"
                        type="number"
                        value={decryptInputs.d}
                        onChange={(e) => setDecryptInputs({ ...decryptInputs, d: e.target.value })}
                        placeholder="d = ?"
                        disabled={step > 3}
                        className="font-mono"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-900 dark:text-gray-100">
                    Bob usa su llave privada secreta
                  </p>
                </CardContent>
              </Card>

              <Button onClick={decryptMsg} disabled={step > 3} className="gap-2">
                <Unlock className="w-4 h-4" />
                Descifrar Mensaje
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {/* Paso 4: Mensaje Descifrado */}
      {step >= 4 && (
        <Card className="border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              Mensaje Descifrado Exitosamente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-200 dark:bg-slate-600 shadow-md border-slate-300 dark:border-slate-600">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <p className="text-xs text-gray-900 dark:text-gray-100">Mensaje Cifrado</p>
                  </div>
                  <p className="text-sm font-mono break-all text-gray-900 dark:text-gray-100">{encryptedData?.join('-')}</p>
                </CardContent>
              </Card>
              <div className="flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <Unlock className="w-8 h-8 text-green-600 dark:text-green-400 animate-pulse" />
                  <Key className="w-6 h-6 text-green-700 dark:text-green-500" />
                </div>
              </div>
              <Card className="bg-slate-200 dark:bg-slate-600 shadow-md border-slate-300 dark:border-slate-600">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <p className="text-xs text-gray-900 dark:text-gray-100">Mensaje Original</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{decryptedMessage}</p>
                </CardContent>
              </Card>
            </div>
            <div className="flex items-center justify-center gap-2 font-semibold bg-slate-200 dark:bg-slate-600 p-3 rounded-lg border border-slate-300 dark:border-slate-600 text-gray-900 dark:text-gray-100">
              <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span>Bob recuperó el mensaje original de Alice</span>
            </div>
            <Button onClick={reset} variant="outline" className="w-full gap-2">
              <Sparkles className="w-4 h-4" />
              Probar con otro mensaje
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Seguridad */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>¿Por qué es seguro?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>La llave pública solo puede CIFRAR, no descifrar</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Solo la llave privada puede DESCIFRAR</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Es matemáticamente imposible obtener la llave privada desde la pública</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Aunque Eve intercepte el mensaje cifrado, no puede descifrarlo sin la llave privada</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Detalles Matemáticos */}
      <Card className="border-2 dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Detalles Matemáticos (Opcional)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={() => setShowMath(!showMath)} variant="outline" className="gap-2">
            {showMath ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showMath ? 'Ocultar' : 'Mostrar'} Cálculos
          </Button>
          
          {showMath && keys && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg font-mono text-sm space-y-2 border-2 dark:border-slate-700">
              <p className="font-bold text-purple-600 dark:text-purple-400">GENERACIÓN DE CLAVES:</p>
              <p>n = p × q = {keys.n}</p>
              <p>e = {keys.e} (exponente público)</p>
              <p>d = {keys.d} (exponente privado)</p>
              <Separator className="my-4" />
              <p className="font-bold text-blue-600 dark:text-blue-400">CIFRADO: C = M^e mod n</p>
              <p className="font-bold text-green-600 dark:text-green-400">DESCIFRADO: M = C^d mod n</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Funciones auxiliares para criptografía

export function modPow(base: number, exponent: number, modulus: number): number {
  if (modulus === 1) return 0;
  let result = 1;
  base = base % modulus;
  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result = (result * base) % modulus;
    }
    exponent = Math.floor(exponent / 2);
    base = (base * base) % modulus;
  }
  return result;
}

export function gcd(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

export function modInverse(e: number, phi: number): number {
  let m0 = phi;
  let x0 = 0;
  let x1 = 1;

  if (phi === 1) return 0;

  while (e > 1) {
    const q = Math.floor(e / phi);
    let t = phi;
    phi = e % phi;
    e = t;
    t = x0;
    x0 = x1 - q * x0;
    x1 = t;
  }

  if (x1 < 0) x1 += m0;

  return x1;
}

export interface RSAKeys {
  n: number;
  e: number;
  d: number;
  p: number;
  q: number;
  phi: number;
}

export function generateRSAKeys(p: number = 61, q: number = 53): RSAKeys {
  const n = p * q;
  const phi = (p - 1) * (q - 1);

  let e = 17;
  while (gcd(e, phi) !== 1) {
    e++;
  }

  const d = modInverse(e, phi);

  return { n, e, d, p, q, phi };
}

export function encryptMessage(message: string, e: number, n: number): number[] {
  return message.split('').map(char => modPow(char.charCodeAt(0), e, n));
}

export function decryptMessage(encrypted: number[], d: number, n: number): string {
  return encrypted.map(num => String.fromCharCode(modPow(num, d, n))).join('');
}

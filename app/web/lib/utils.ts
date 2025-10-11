export function formatVolatility(value: 'low' | 'medium' | 'high'): string {
  switch (value) {
    case 'low':
      return 'Низкая';
    case 'medium':
      return 'Средняя';
    case 'high':
      return 'Высокая';
    default:
      return value;
  }
}

export async function sha256Hex(input: string): Promise<string> {
  if (typeof window === 'undefined') {
    const { createHash } = await import('node:crypto');
    return createHash('sha256').update(input).digest('hex');
  }
  const data = new TextEncoder().encode(input);
  const buffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(buffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function seededNumber(seed: string, modulo: number): number {
  const sample = seed.slice(0, 12);
  const numeric = parseInt(sample, 16);
  return numeric % modulo;
}

export function seededFloat(seed: string): number {
  const sample = seed.slice(0, 12);
  const numeric = parseInt(sample, 16);
  return (numeric % 1_000_000) / 1_000_000;
}

export function compactHash(hash: string, prefix = 6): string {
  if (hash.length <= prefix * 2) {
    return hash;
  }
  return `${hash.slice(0, prefix)}…${hash.slice(-prefix)}`;
}

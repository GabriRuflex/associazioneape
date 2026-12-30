import { getCollection } from 'astro:content';

// Solo le notizie pubblicate, dalla più recente
export const notiziePubblicate = async () =>
  (await getCollection('notizie', (n) => n.data.pubblicata)).sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());

export const dataEstesa = (d: Date) => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const dataIso = (d: Date) => d.toISOString().slice(0, 10);

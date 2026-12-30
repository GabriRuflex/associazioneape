import { getCollection } from 'astro:content';
import sito from '../data/sito.json';

const pubblicate = async (esempio: boolean) =>
  (await getCollection('notizie', (n) => sito.notizie && n.data.pubblicata && n.data.esempio === esempio)).sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());

// Le notizie vere, dalla più recente
export const notiziePubblicate = () => pubblicate(false);
// Per la pagina Notizie: finché non ce ne sono di vere, si vedono gli esempi
export const notizieOEsempi = async () => {
  const vere = await notiziePubblicate();
  return vere.length ? vere : pubblicate(true);
};

export const dataEstesa = (d: Date) => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const dataIso = (d: Date) => d.toISOString().slice(0, 10);

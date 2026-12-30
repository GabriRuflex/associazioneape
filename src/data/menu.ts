import { percorso } from '../lib/percorso';
import sito from './sito.json';

export const menu = [
  ...(sito.notizie ? [{ href: percorso('/notizie/'), testo: 'Notizie' }] : []),
  { href: percorso('/come-aiutiamo/'), testo: 'Come aiutiamo' },
  { href: percorso('/chi-siamo/'), testo: 'Chi siamo' },
  { href: percorso('/sostienici/'), testo: 'Sostienici' },
  { href: percorso('/contatti/'), testo: 'Contatti' },
];

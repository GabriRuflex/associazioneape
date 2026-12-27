// Aggiunge la sottocartella in cui è pubblicato il sito (es. /associazioneape su GitHub Pages).
// Alla radice di un dominio non cambia nulla.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const percorso = (p: string) => `${base}${p}`;

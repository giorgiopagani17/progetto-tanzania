// Tutti i contenuti sono segnaposto: sostituiscili con i dati reali.
export const org = {
  name: '[NOME ASSOCIAZIONE]',
  address: '[Indirizzo sede legale]',
  email: '[email]',
  phone: '[telefono]',
  taxId: 'C.F. / P.IVA [XX]',
};

export const bank = {
  holder: '[NOME ASSOCIAZIONE]',
  iban: '[IT00 X000 0000 0000 0000 0000 000]',
  reference: '[CAUSALE: Donazione Tanzania]',
  bic: '[BIC]',
  bankName: '[NOME BANCA]',
};

export const amounts = ['€ [XX]', '€ [XX]', '€ [XX]', '€ [XX]', '€ [XX]', 'Altro'];

export const impact = [
  { value: '[N]', label: 'persone sostenute' },
  { value: '[N]', label: 'villaggi raggiunti' },
  { value: '[N]', label: 'progetti completati' },
  { value: '[XX]%', label: 'dei fondi destinati ai progetti' },
];

export interface Project {
  topic: string;
  title: string;
  description: string;
  progress: number; // 0–1, valore indicativo
  raisedLabel: string;
}
export const projects: Project[] = [
  { topic: '[AMBITO: acqua / scuola / salute]', title: '[NOME PROGETTO 1]', description: '[Descrizione breve del progetto e di chi ne beneficia.]', progress: 0.55, raisedLabel: '[XX]% raccolto · obiettivo € [XX]' },
  { topic: '[AMBITO]', title: '[NOME PROGETTO 2]', description: '[Descrizione breve del progetto e di chi ne beneficia.]', progress: 0.35, raisedLabel: '[XX]% raccolto · obiettivo € [XX]' },
  { topic: '[AMBITO]', title: '[NOME PROGETTO 3]', description: '[Descrizione breve del progetto e di chi ne beneficia.]', progress: 0.75, raisedLabel: '[XX]% raccolto · obiettivo € [XX]' },
];

export const funds = [
  { label: 'Progetti sul campo', value: '[XX]%', progress: 0.8, color: 'primary' },
  { label: 'Gestione e logistica', value: '[XX]%', progress: 0.12, color: 'secondary' },
  { label: 'Raccolta fondi e comunicazione', value: '[XX]%', progress: 0.08, color: 'dark' },
];

export const timeline = Array.from({ length: 4 }, (_, i) => ({
  date: '[MESE ANNO]',
  title: `[Titolo dell’intervento ${i + 1}]`,
  description: '[Descrizione di cosa è stato realizzato e perché.]',
  chips: ['[N] beneficiari', '€ [XX] impiegati', '[LUOGO]'],
}));

export const gallery = [
  '4 / 5', '1 / 1', '4 / 3', '1 / 1', '4 / 5', '4 / 3', '4 / 3', '4 / 5', '1 / 1',
].map((ratio) => ({ ratio, caption: '[Didascalia] · [LUOGO], [DATA]' }));

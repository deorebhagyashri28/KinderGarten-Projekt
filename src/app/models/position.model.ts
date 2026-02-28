export interface Position {
  id: number;
  title: string;
  location: string;
  kitaName: string;
  type: 'full-time' | 'part-time' | 'internship';
  description: string;
  requirements: string[];
  postedDate: string;
}

export const POSITIONS: Position[] = [
  {
    id: 1,
    title: 'Erzieher/in',
    location: 'Kita Sonnenschein',
    kitaName: 'Kita Sonnenschein',
    type: 'full-time',
    description: 'Wir suchen eine erfahrene Erzieherin oder einen Erzieher für unsere Kindergartengruppe.',
    requirements: ['Abgeschlossene Ausbildung als Erzieher/in', 'Mindestens 2 Jahre Berufserfahrung', 'Teamfähigkeit'],
    postedDate: '2024-05-01'
  },
  {
    id: 2,
    title: 'Kinderpfleger/in',
    location: 'Kita Regenbogen',
    kitaName: 'Kita Regenbogen',
    type: 'part-time',
    description: 'Teilzeitstelle als Kinderpfleger/in in unserer Krippengruppe.',
    requirements: ['Abgeschlossene Ausbildung als Kinderpfleger/in', 'Freude an der Arbeit mit Kindern'],
    postedDate: '2024-05-10'
  },
  {
    id: 3,
    title: 'Praktikant/in',
    location: 'Kita Waldorf',
    kitaName: 'Kita Waldorf',
    type: 'internship',
    description: 'Praktikumsplatz für Studierende der Sozialpädagogik.',
    requirements: ['Immatrikulierte/r Student/in', 'Interesse an Waldorf-Pädagogik'],
    postedDate: '2024-05-15'
  },
  {
    id: 4,
    title: 'Kita-Leitung',
    location: 'Kita Kleine Strolche',
    kitaName: 'Kita Kleine Strolche',
    type: 'full-time',
    description: 'Wir suchen eine qualifizierte Kita-Leitung mit Führungserfahrung.',
    requirements: ['Abgeschlossene Ausbildung als Erzieher/in', 'Mindestens 5 Jahre Berufserfahrung', 'Führungskompetenz'],
    postedDate: '2024-05-05'
  },
  {
    id: 5,
    title: 'Pädagogische Fachkraft',
    location: 'Kita Bunte Welt',
    kitaName: 'Kita Bunte Welt',
    type: 'part-time',
    description: 'Teilzeitstelle für pädagogische Fachkraft mit interkultureller Kompetenz.',
    requirements: ['Abgeschlossene Ausbildung', 'Sprachkenntnisse willkommen'],
    postedDate: '2024-05-12'
  }
];

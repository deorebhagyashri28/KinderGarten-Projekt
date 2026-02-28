export interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  kitaName: string;
  description: string;
  category: 'festival' | 'workshop' | 'sports' | 'celebration' | 'education';
}

export const EVENTS: Event[] = [
  {
    id: 1,
    name: 'Sommerfest',
    date: '2024-07-15',
    time: '10:00 - 16:00',
    location: 'Kita Sonnenschein',
    kitaName: 'Kita Sonnenschein',
    description: 'Großes Sommerfest mit Spielen, Musik und Grillen für die ganze Familie.',
    category: 'festival'
  },
  {
    id: 2,
    name: 'Eltern-Kind-Turnen',
    date: '2024-06-20',
    time: '15:30 - 16:30',
    location: 'Kita Regenbogen',
    kitaName: 'Kita Regenbogen',
    description: 'Wöchentliches Turnen für Eltern und Kinder gemeinsam.',
    category: 'sports'
  },
  {
    id: 3,
    name: 'Musikworkshop',
    date: '2024-06-20',
    time: '09:00 - 12:00',
    location: 'Kita Waldorf',
    kitaName: 'Kita Waldorf',
    description: 'Interaktiver Musikworkshop für Kinder von 3-6 Jahren.',
    category: 'workshop'
  },
  {
    id: 4,
    name: 'Zirkus-Workshop',
    date: '2024-08-05',
    time: '10:00 - 14:00',
    location: 'Kita Kleine Strolche',
    kitaName: 'Kita Kleine Strolche',
    description: 'Kinder lernen Zaubern, Jonglieren und Artistik.',
    category: 'workshop'
  },
  {
    id: 5,
    name: 'Herbstfest',
    date: '2024-10-10',
    time: '14:00 - 18:00',
    location: 'Kita Bunte Welt',
    kitaName: 'Kita Bunte Welt',
    description: 'Herbstliches Fest mit Basteln, Spielen und herbstlichem Essen.',
    category: 'festival'
  },
  {
    id: 6,
    name: 'Weihnachtsfeier',
    date: '2024-12-15',
    time: '15:00 - 18:00',
    location: 'Alle Kitas',
    kitaName: 'Kita Sonnenschein',
    description: 'Gemeinsame Weihnachtsfeier aller Kindergärten in Poing.',
    category: 'celebration'
  },
  {
    id: 7,
    name: 'Ostern-Eiersuche',
    date: '2024-04-01',
    time: '10:00 - 13:00',
    location: 'Kita Regenbogen',
    kitaName: 'Kita Regenbogen',
    description: 'Ostereiersuche im Garten mit Gewinnspiel.',
    category: 'celebration'
  },
  {
    id: 8,
    name: 'Vorschultag',
    date: '2024-09-15',
    time: '09:00 - 12:00',
    location: 'Kita Waldorf',
    kitaName: 'Kita Waldorf',
    description: 'Informationstag für Vorschulkinder und Eltern.',
    category: 'education'
  }
];

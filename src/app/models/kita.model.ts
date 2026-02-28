export interface Kita {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  description: string;
  imageUrl: string;
  krippePlaces: number;
  kindergartenPlaces: number;
}

export const KITAS: Kita[] = [
  {
    id: 1,
    name: 'Kita Sonnenschein',
    address: 'Hauptstraße 15, 85586 Poing',
    phone: '+49 8121 12345',
    email: 'kita-sonnenschein@poing.de',
    description: 'Ein freundliches Kindergarten mit großem Garten und moderner Ausstattung.',
    imageUrl: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=400',
    krippePlaces: 8,
    kindergartenPlaces: 15
  },
  {
    id: 2,
    name: 'Kita Regenbogen',
    address: 'Bergstraße 22, 85586 Poing',
    phone: '+49 8121 23456',
    email: 'kita-regenbogen@poing.de',
    description: 'Buntes Lernumfeld mit Fokus auf Musik und Kreativität.',
    imageUrl: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400',
    krippePlaces: 5,
    kindergartenPlaces: 12
  },
  {
    id: 3,
    name: 'Kita Waldorf',
    address: 'Gartenstraße 8, 85586 Poing',
    phone: '+49 8121 34567',
    email: 'kita-waldorf@poing.de',
    description: 'Waldorf-pädagogischer Ansatz mit Naturerlebnissen.',
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    krippePlaces: 10,
    kindergartenPlaces: 20
  },
  {
    id: 4,
    name: 'Kita Kleine Strolche',
    address: 'Schulweg 5, 85586 Poing',
    phone: '+49 8121 45678',
    email: 'kita-strolche@poing.de',
    description: 'Sport- und Bewegungs kindergarten mit großer Turnhalle.',
    imageUrl: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=400',
    krippePlaces: 6,
    kindergartenPlaces: 18
  },
  {
    id: 5,
    name: 'Kita Bunte Welt',
    address: 'Ringstraße 30, 85586 Poing',
    phone: '+49 8121 56789',
    email: 'kita-bunte-welt@poing.de',
    description: 'Interkultureller Kindergarten mit Sprachförderung.',
    imageUrl: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400',
    krippePlaces: 12,
    kindergartenPlaces: 10
  }
];

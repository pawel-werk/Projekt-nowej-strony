export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  email: string;
  phone: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Anna',
    role: 'Główny Projektant',
    description: 'Tworzy fotorealistyczne wizualizacje 3D. Przekłada marzenia klientów na techniczne rysunki i dobiera najwyższej jakości materiały.',
    email: 'anna.lewicka@werkmebel.pl',
    image: 'https://i.postimg.cc/Gh4zcg82/image.png'
  },
  {
    id: 'team-2',
    name: 'Paweł',
    role: 'Technolog',
    description: 'Ekspert od zawiasów, podnośników i systemów przesuwnych. Testuje wytrzymałość i płynność każdego mechanizmu, gwarantując niezawodność na lata.',
    email: 'produkcja@werkmebel.pl',
    image: 'https://i.postimg.cc/50PqJ8fC/image.png'
  },
  {
    id: 'team-3',
    name: 'Marek',
    role: 'Operator CNC',
    description: 'Programista maszyn stolarskich. Rozumie język maszyn lepiej niż ktokolwiek inny, optymalizując rozkrój i precyzyjne frezowania.',
    email: 'cnc@werkmebel.pl',
    image: 'https://i.postimg.cc/gJh5zvz6/image.png'
  },
  {
    id: 'team-4',
    name: 'Andrzej',
    role: 'Kierowca / Logistyk',
    description: 'Odpowiada za bezpieczny załadunek i transport gotowych mebli. Dzięki niemu elementy docierają na miejsce na czas i bez najmniejszej rysy.',
    email: 'logistyka.l@werkmebel.pl',
    image: 'https://i.postimg.cc/7LhrkGJF/image.png'
  },
  {
    id: 'team-5',
    name: 'Paweł',
    role: 'Starszy Monter',
    description: 'To on sprawia, że projekt staje się rzeczywistością w Twoim domu. Czystość pracy i milimetrowa precyzja montażu to jego wizytówka.',
    email: 'montaz.d@werkmebel.pl',
    image: 'https://i.postimg.cc/yNsFSLxC/image.png'
  }
];
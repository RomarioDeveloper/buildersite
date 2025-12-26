
export interface Apartment {
  id: string;
  title: string;
  price: number;
  address: string;
  rooms: number; // 0 для студии
  area: number;
  floor: number;
  totalFloors: number;
  description: string;
  imageUrl: string;
  createdAt: number;
}

const STORAGE_KEY = 'buildersite_apartments';

const INITIAL_DATA: Apartment[] = [
  {
    id: '1',
    title: 'ЖК "Солнечный"',
    price: 12500000,
    address: 'ул. Ленина, 45',
    rooms: 2,
    area: 64.5,
    floor: 5,
    totalFloors: 16,
    description: 'Просторная двухкомнатная квартира с видом на парк. Черновая отделка, свободная планировка.',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop',
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: 'ЖК "Северный Берег"',
    price: 8900000,
    address: 'пр. Победителей, 120',
    rooms: 1,
    area: 42.0,
    floor: 8,
    totalFloors: 25,
    description: 'Современная однокомнатная квартира в элитном районе. Панорамные окна.',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2000&auto=format&fit=crop',
    createdAt: Date.now() - 100000,
  },
  {
    id: '3',
    title: 'Студия в центре',
    price: 6500000,
    address: 'ул. Немига, 12',
    rooms: 0,
    area: 28.5,
    floor: 3,
    totalFloors: 5,
    description: 'Уютная студия в историческом центре. Идеально под сдачу или для студентов.',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2000&auto=format&fit=crop',
    createdAt: Date.now() - 200000,
  },
];

export const getApartments = (): Apartment[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    // Инициализируем демо-данными при первом запуске
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing apartments data', e);
    return [];
  }
};

export const getApartmentById = (id: string): Apartment | undefined => {
  const apartments = getApartments();
  return apartments.find((apt) => apt.id === id);
};

export const saveApartment = (apartment: Omit<Apartment, 'id' | 'createdAt'> & { id?: string }) => {
  const apartments = getApartments();
  
  if (apartment.id) {
    // Update existing
    const index = apartments.findIndex((a) => a.id === apartment.id);
    if (index !== -1) {
      apartments[index] = { ...apartments[index], ...apartment, id: apartment.id } as Apartment;
    }
  } else {
    // Create new
    const newApartment: Apartment = {
      ...apartment,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
    };
    apartments.unshift(newApartment);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apartments));
  return apartments;
};

export const deleteApartment = (id: string) => {
  const apartments = getApartments();
  const filtered = apartments.filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered;
};


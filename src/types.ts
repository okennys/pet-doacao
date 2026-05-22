export type Species = 'Cachorro' | 'Gato' | 'Ave' | 'Coelho' | 'Outro';
export type Gender = 'Macho' | 'Fêmea';
export type Size = 'Pequeno' | 'Médio' | 'Grande';
export type PetStatus = 'Disponível' | 'Adotado';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: Gender;
  size: Size;
  city: string;
  state: string;
  neighborhood: string;
  photos: string[];
  description: string;
  temperament: string;
  vaccinated: boolean;
  castrated: boolean;
  specialNeeds: boolean;
  specialNeedsDescription?: string;
  donationReason: string;
  ownerId: string;
  status: PetStatus;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  neighborhood: string;
  favorites: string[];
}

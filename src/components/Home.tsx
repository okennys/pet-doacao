import { MapPin, Heart, Plus, Search as SearchIcon, ArrowRight, Dog } from 'lucide-react';
import { Pet } from '../types';

interface HomeProps {
  onNavigate: (view: string, params?: any) => void;
  featuredPets: Pet[];
}

export function Home({ onNavigate, featuredPets }: HomeProps) {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <section className="px-4 md:px-8 flex-col pt-12 pb-8 bg-[#FDFBF7]">
        <h1 className="text-5xl md:text-[64px] leading-none font-black text-[#1A1A1A] tracking-tighter max-w-4xl">
          ENCONTRE UM NOVO<br/>AMIGO <span className="text-emerald-500 underline underline-offset-8">PERTO</span> DE VOCÊ
        </h1>
        <p className="text-lg font-bold text-[#555] mt-6 max-w-xl">
          Conectando doadores a pessoas prontas para dar um novo lar cheio de amor.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button 
            onClick={() => onNavigate('search')}
            className="px-8 py-4 bg-emerald-500 text-white font-black uppercase tracking-widest rounded-full shadow-lg shadow-emerald-200 hover:bg-emerald-600 active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            <SearchIcon className="w-5 h-5" />
            Quero Adotar
          </button>
          
          <button 
            onClick={() => onNavigate('donate')}
            className="px-8 py-4 bg-white text-[#1A1A1A] border-4 border-[#1A1A1A] font-black uppercase tracking-widest rounded-full hover:bg-gray-50 active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Quero Doar um Pet
          </button>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-sm font-black uppercase tracking-widest text-[#999]">Perto de você</h2>
          </div>
          <button 
            onClick={() => onNavigate('search')}
            className="text-emerald-600 text-sm font-black uppercase tracking-widest hover:text-emerald-700 flex items-center gap-1"
          >
            Ver todos <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPets.slice(0, 4).map(pet => (
            <div 
              key={pet.id} 
              className="bg-white rounded-[32px] overflow-hidden border border-[#E5E2DC] group flex flex-col cursor-pointer hover:shadow-lg transition-all"
              onClick={() => onNavigate('pet-detail', { id: pet.id })}
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#F5F3EF]">
                <img 
                  src={pet.photos[0]} 
                  alt={pet.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md text-[#555] hover:text-pink-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start">
                  <h4 className="text-xl font-black tracking-tight text-[#1A1A1A]">{pet.name}</h4>
                  <span className="px-2 py-1 bg-[#F5F3EF] rounded text-[10px] font-black uppercase text-[#1A1A1A]">
                    {pet.species}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#999] uppercase tracking-wider mt-1 truncate">
                  {pet.neighborhood}, {pet.city}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs font-bold text-[#555]">
                  <span>{pet.age}</span>
                  <span className="w-1 h-1 bg-[#E5E2DC] rounded-full" />
                  <span>{pet.gender}</span>
                </div>
                
                <div className="mt-auto pt-4 border-t border-[#E5E2DC] w-full">
                  <button className="w-full py-3 bg-[#1A1A1A] text-white text-xs font-black uppercase tracking-widest rounded-2xl group-hover:bg-emerald-500 transition-colors">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

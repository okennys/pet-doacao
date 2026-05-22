import { useState } from 'react';
import { SearchIcon, MapPin, Filter, X, Heart } from 'lucide-react';
import { Pet } from '../types';

interface SearchProps {
  pets: Pet[];
  onNavigate: (view: string, params?: any) => void;
}

export function Search({ pets, onNavigate }: SearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [species, setSpecies] = useState<string>('');
  const [size, setSize] = useState<string>('');
  
  const filteredPets = pets.filter(pet => {
    if (pet.status !== 'Disponível') return false;
    if (searchTerm && !pet.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !pet.city.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !pet.neighborhood.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (species && pet.species !== species) return false;
    if (size && pet.size !== size) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex gap-2">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar por cidade ou nome..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex-shrink-0 p-2 border border-gray-200 rounded-lg text-gray-600 bg-white hover:bg-gray-50"
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0 space-y-6`}>
          <div className="bg-white p-6 rounded-3xl border border-[#E5E2DC] shadow-sm flex flex-col gap-6">
            <div className="flex justify-between items-center md:hidden">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#999]">Filtros</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5 text-[#555]" />
              </button>
            </div>
            
            <div className="hidden md:block">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-4">Localização</h3>
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
                <input 
                  type="text" 
                  placeholder="Buscar local..."
                  className="w-full pl-9 pr-3 py-3 bg-[#F5F3EF] rounded-xl border border-transparent focus-within:border-emerald-500 text-sm font-medium focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-4">Espécie</h3>
              <select 
                className="w-full p-3 bg-[#F5F3EF] rounded-xl border border-transparent focus-within:border-emerald-500 text-sm font-medium focus:outline-none"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
              >
                <option value="">Todas</option>
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Ave">Ave</option>
                <option value="Coelho">Coelho</option>
              </select>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-4">Porte</h3>
              <select 
                className="w-full p-3 bg-[#F5F3EF] rounded-xl border border-transparent focus-within:border-emerald-500 text-sm font-medium focus:outline-none"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="">Todos</option>
                <option value="Pequeno">Pequeno</option>
                <option value="Médio">Médio</option>
                <option value="Grande">Grande</option>
              </select>
            </div>
            
            {(species || size || searchTerm) && (
              <button 
                onClick={() => { setSpecies(''); setSize(''); setSearchTerm(''); }}
                className="mt-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 w-full text-center"
              >
                Limpar Filtros
              </button>
            )}
            
            <div className="mt-auto p-4 bg-amber-50 rounded-2xl border border-amber-100 hidden md:block">
              <p className="text-[10px] uppercase font-black text-amber-700 tracking-tighter">Adoção Responsável</p>
              <p className="text-[11px] text-amber-800 leading-tight mt-1">Lembre-se: adotar é um compromisso para a vida toda.</p>
            </div>
          </div>
        </aside>

        {/* Results */}
        <main className="flex-1 overflow-hidden flex flex-col">
          <div className="mb-4 flex justify-between items-center">
            <span className="text-sm font-bold text-[#555]">
              Exibindo <span className="text-[#1A1A1A]">{filteredPets.length} pets</span> encontrados
            </span>
          </div>

          {filteredPets.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#E5E2DC] rounded-[32px]">
              <div className="w-16 h-16 bg-[#F5F3EF] rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-[#999]" />
              </div>
              <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] mb-2">Nenhum pet encontrado</h3>
              <p className="text-sm font-bold text-[#999]">Tente ajustar seus filtros para ver mais resultados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-8 pr-2 custom-scrollbar">
              {filteredPets.map(pet => (
                <div 
                  key={pet.id} 
                  className="bg-white rounded-[32px] overflow-hidden border border-[#E5E2DC] group flex flex-col cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => onNavigate('pet-detail', { id: pet.id })}
                >
                  <div className="relative h-48 w-full overflow-hidden flex-shrink-0 bg-[#F5F3EF]">
                    <img 
                      src={pet.photos[0]} 
                      alt={pet.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button 
                      className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md text-[#555] hover:text-pink-500 transition-colors"
                      onClick={(e) => { e.stopPropagation(); /* handle favorite toggle */ }}
                    >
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
                      <span className="w-1 h-1 bg-[#E5E2DC] rounded-full" />
                      <span>{pet.size}</span>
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
          )}
        </main>
      </div>
    </div>
  );
}

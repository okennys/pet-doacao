import { useState } from 'react';
import { Pet } from '../types';
import { Heart, Edit2, Trash2, CheckCircle } from 'lucide-react';

interface ProfileProps {
  onNavigate: (v: string, params?: any) => void;
  myPets: Pet[];
  favoritePets: Pet[];
}

export function Profile({ onNavigate, myPets, favoritePets }: ProfileProps) {
  const [activeTab, setActiveTab] = useState<'pets' | 'favorites'>('pets');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-[#1A1A1A] tracking-tighter mb-2">Meu Perfil</h1>
        <p className="text-sm font-bold text-[#555] uppercase tracking-wider">Gerencie seus pets cadastrados e seus favoritos.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E5E2DC] mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab('pets')}
          className={`pb-4 px-4 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors border-b-4 ${
            activeTab === 'pets'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-[#999] hover:text-[#1A1A1A]'
          }`}
        >
          Meus Pets Cadastrados
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`pb-4 px-4 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors border-b-4 flex items-center gap-2 ${
            activeTab === 'favorites'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-[#999] hover:text-[#1A1A1A]'
          }`}
        >
          <Heart className="w-4 h-4" /> Meus Favoritos
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'pets' && (
        <div>
          {myPets.length === 0 ? (
            <div className="text-center py-16 bg-[#FDFBF7] border-2 border-dashed border-[#E5E2DC] rounded-[32px]">
              <p className="text-[#555] font-bold mb-6">Você ainda não cadastrou nenhum pet para adoção.</p>
              <button 
                onClick={() => onNavigate('donate')}
                className="bg-[#1A1A1A] hover:bg-emerald-500 text-white px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-colors shadow-lg"
              >
                Cadastrar um Pet
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myPets.map(pet => (
                <div key={pet.id} className="bg-white border border-[#E5E2DC] rounded-3xl p-5 flex gap-5 shadow-sm items-center hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 flex-shrink-0 bg-[#F5F3EF] rounded-2xl overflow-hidden">
                    <img src={pet.photos[0]} alt={pet.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] truncate">{pet.name}</h3>
                      <span className={`text-[10px] uppercase font-black px-2 py-1 rounded tracking-widest ${pet.status === 'Adotado' ? 'bg-[#F5F3EF] text-[#999]' : 'bg-emerald-100 text-emerald-700'}`}>
                        {pet.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#999] uppercase tracking-wider mb-3 truncate">{pet.species} • {pet.age}</p>
                    
                    <div className="flex gap-2">
                      {pet.status !== 'Adotado' && (
                        <button className="p-2 border border-[#E5E2DC] bg-[#F5F3EF] text-[#1A1A1A] hover:bg-emerald-500 hover:text-white rounded-xl transition-colors" title="Marcar como Adotado">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 border border-[#E5E2DC] text-[#555] hover:bg-[#1A1A1A] hover:text-white rounded-xl transition-colors" title="Editar">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-colors" title="Remover">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div>
          {favoritePets.length === 0 ? (
            <div className="text-center py-16 bg-[#FDFBF7] border-2 border-dashed border-[#E5E2DC] rounded-[32px]">
              <div className="w-16 h-16 bg-[#F5F3EF] text-[#999] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] mb-2">Nenhum favorito ainda</h3>
              <p className="text-[#999] font-bold text-sm">Volte para a busca e favorite os pets que você mais gostou.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favoritePets.map(pet => (
                <div 
                  key={pet.id} 
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E5E2DC] hover:shadow-md transition-shadow cursor-pointer flex flex-col group"
                  onClick={() => onNavigate('pet-detail', { id: pet.id })}
                >
                  <div className="h-40 w-full overflow-hidden relative bg-[#F5F3EF]">
                    <img 
                      src={pet.photos[0]} 
                      alt={pet.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <button 
                      className="absolute top-4 right-4 p-2 bg-white rounded-full text-red-500 hover:text-[#1A1A1A] transition-colors shadow-sm"
                      onClick={(e) => { e.stopPropagation(); /* remove favorite */ }}
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="font-black text-xl text-[#1A1A1A]">{pet.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#999] mt-1">{pet.city} - {pet.state}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Pet, User } from '../types';
import { ArrowLeft, MapPin, Heart, MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface PetDetailProps {
  pet: Pet;
  onNavigate: (view: string) => void;
}

export function PetDetail({ pet, onNavigate }: PetDetailProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  if (!pet) return <div>Pet não encontrado</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <button 
        onClick={() => onNavigate('search')}
        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#555] hover:text-[#1A1A1A] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar para busca
      </button>

      <div className="bg-white rounded-[40px] overflow-hidden border border-[#E5E2DC] flex flex-col md:flex-row shadow-sm">
        {/* Gallery */}
        <div className="md:w-1/2 relative bg-[#F5F3EF]">
          <img 
            src={pet.photos[0]} 
            alt={pet.name} 
            className="w-full h-full object-cover min-h-[300px] md:min-h-full"
          />
          <button className="absolute top-6 right-6 p-4 bg-white rounded-full text-[#555] hover:text-pink-500 transition-colors shadow-lg">
            <Heart className="w-6 h-6" />
          </button>
        </div>

        {/* Info */}
        <div className="md:w-1/2 p-8 lg:p-12 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-[#1A1A1A] tracking-tighter mb-2">{pet.name}</h1>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#999]">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>{pet.neighborhood}, {pet.city} - {pet.state}</span>
              </div>
            </div>
            <span className="bg-[#F5F3EF] text-[#1A1A1A] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
              {pet.species}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#E5E2DC] my-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Idade</p>
              <p className="font-black text-[#1A1A1A] text-lg">{pet.age}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Sexo</p>
              <p className="font-black text-[#1A1A1A] text-lg">{pet.gender}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Porte</p>
              <p className="font-black text-[#1A1A1A] text-lg">{pet.size}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Raça</p>
              <p className="font-black text-[#1A1A1A] text-lg">{pet.breed}</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-3">Sobre o {pet.name}</h3>
            <p className="text-[#555] font-medium leading-relaxed">{pet.description}</p>
            <p className="text-[#555] font-medium leading-relaxed mt-4"><span className="font-black text-[#1A1A1A]">Temperamento:</span> {pet.temperament}</p>
          </div>
          
          <div className="mb-10 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-3">Saúde e Cuidados</h3>
            <div className="flex items-center gap-2 text-[#1A1A1A] font-bold text-sm">
              <CheckCircle2 className={`w-5 h-5 ${pet.vaccinated ? 'text-emerald-500' : 'text-[#999]'}`} />
              <span>{pet.vaccinated ? 'Vacinado' : 'Não vacinado'}</span>
            </div>
            <div className="flex items-center gap-2 text-[#1A1A1A] font-bold text-sm">
              <CheckCircle2 className={`w-5 h-5 ${pet.castrated ? 'text-emerald-500' : 'text-[#999]'}`} />
              <span>{pet.castrated ? 'Castrado' : 'Não castrado'}</span>
            </div>
            {pet.specialNeeds && (
              <div className="flex items-center gap-2 text-amber-600 mt-2 font-bold text-sm">
                <AlertCircle className="w-5 h-5" />
                <span>Necessidades Especiais</span>
              </div>
            )}
          </div>

          <div className="mt-auto">
            <button 
              onClick={() => setShowContactModal(true)}
              className="w-full bg-[#1A1A1A] hover:bg-emerald-500 text-white font-black uppercase tracking-widest py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Tenho Interesse
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Contato */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[32px] p-6 sm:p-8 max-w-md w-full shadow-2xl border border-[#E5E2DC]">
            <h2 className="text-2xl font-black text-[#1A1A1A] tracking-tight mb-4">Adote com Responsabilidade</h2>
            
            <div className="space-y-4 mb-6">
              <p className="text-[#555] font-medium text-sm">
                Antes de entrar em contato, certifique-se de que você:
              </p>
              
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-start pt-0.5">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-[#E5E2DC] accent-emerald-500 cursor-pointer"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />
                </div>
                <div className="text-sm font-bold text-[#1A1A1A]">
                  <p>Tenho condições financeiras para manter o animal (alimentação, veterinário, etc).</p>
                  <p className="mt-2 text-[#555]">Tenho espaço adequado e tempo para interação.</p>
                  <p className="mt-2 text-[#555]">Entendo que adoção é uma responsabilidade de longo prazo.</p>
                </div>
              </label>
            </div>

            <div className="mb-6">
              <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-2">Mensagem</label>
              <textarea 
                className="w-full p-4 border border-[#E5E2DC] rounded-2xl bg-[#F5F3EF] text-sm font-medium focus:outline-none focus:border-emerald-500 min-h-[100px] resize-none"
                defaultValue={`Olá, tenho interesse em adotar o(a) ${pet.name}. Podemos conversar?`}
              ></textarea>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowContactModal(false)}
                className="flex-1 px-4 py-4 border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-[#F5F3EF] transition-colors"
              >
                Cancelar
              </button>
              <button 
                disabled={!agreedToTerms}
                onClick={() => {
                  alert('Mensagem enviada com sucesso! O doador entrará em contato em breve.');
                  setShowContactModal(false);
                }}
                className={`flex-1 px-4 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white transition-colors
                  ${agreedToTerms ? 'bg-emerald-500 hover:bg-emerald-600 shadow-md' : 'bg-gray-300 cursor-not-allowed'}
                `}
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Camera, Upload, AlertCircle } from 'lucide-react';

export function Donate({ onNavigate }: { onNavigate: (v: string) => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onNavigate('home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Cadastro realizado!</h2>
        <p className="text-gray-600">O pet foi cadastrado para adoção e em breve encontrará um novo lar.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-[#1A1A1A] tracking-tighter mb-2">Cadastrar pet</h1>
        <p className="text-sm font-bold text-[#555] uppercase tracking-wider">Preencha as informações para doação.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex gap-3 text-amber-800">
        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Dica de Segurança</p>
          <p>Seu endereço exato não será exibido publicamente. Apenas sua cidade e bairro estarão visíveis no anúncio.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-sm border border-[#E5E2DC] rounded-[32px] p-6 sm:p-8 space-y-8">
        
        {/* Fotos */}
        <div>
          <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-4">Fotos do Pet</h3>
          <div className="border-2 border-dashed border-[#E5E2DC] bg-[#FDFBF7] rounded-[24px] p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#F5F3EF] transition-colors">
            <div className="w-12 h-12 bg-white shadow-sm text-emerald-500 rounded-full flex items-center justify-center mb-3">
              <Camera className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] mb-1">Clique para fazer upload</p>
            <p className="text-[10px] font-bold text-[#999] uppercase tracking-wider">ou arraste e solte as imagens aqui (Máx. 5 fotos)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Nome do pet</label>
            <input required type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: Rex" />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Espécie</label>
            <select required className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]">
              <option value="">Selecione...</option>
              <option value="cachorro">Cachorro</option>
              <option value="gato">Gato</option>
              <option value="ave">Ave</option>
              <option value="coelho">Coelho</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Raça</label>
            <input type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: SRD (Vira-lata)" />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Idade aproximada</label>
            <input required type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: 2 anos" />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Sexo</label>
            <select required className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]">
              <option value="">Selecione...</option>
              <option value="macho">Macho</option>
              <option value="femea">Fêmea</option>
            </select>
          </div>
          
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Porte</label>
            <select required className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]">
              <option value="">Selecione...</option>
              <option value="pequeno">Pequeno</option>
              <option value="medio">Médio</option>
              <option value="grande">Grande</option>
            </select>
          </div>
          
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Temperamento</label>
            <input type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: Calmo, dócil" />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Descrição</label>
          <textarea required rows={4} className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Fale um pouco sobre o comportamento..."></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center gap-3 p-4 border border-[#E5E2DC] bg-[#F5F3EF] rounded-2xl cursor-pointer hover:bg-emerald-50 focus-within:border-emerald-500 transition-colors group">
            <input type="checkbox" className="w-5 h-5 accent-emerald-500" />
            <span className="text-[#1A1A1A] text-[10px] font-black uppercase tracking-widest">É Vacinado?</span>
          </label>
          <label className="flex items-center gap-3 p-4 border border-[#E5E2DC] bg-[#F5F3EF] rounded-2xl cursor-pointer hover:bg-emerald-50 focus-within:border-emerald-500 transition-colors group">
            <input type="checkbox" className="w-5 h-5 accent-emerald-500" />
            <span className="text-[#1A1A1A] text-[10px] font-black uppercase tracking-widest">É Castrado?</span>
          </label>
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Motivo da doação</label>
          <textarea required rows={2} className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Breve explicação..."></textarea>
        </div>

        <hr className="border-[#E5E2DC]" />

        <div>
          <h3 className="text-xs font-black uppercase tracking-widest text-[#999] mb-4">Localização e Contato</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Estado</label>
              <input required type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: SP" />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Cidade</label>
              <input required type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Ex: São Paulo" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-[#999] mb-1">Bairro</label>
              <input required type="text" className="w-full p-4 border border-[#E5E2DC] rounded-2xl focus:outline-none focus:border-emerald-500 bg-[#F5F3EF] text-sm font-black text-[#1A1A1A]" placeholder="Apenas o bairro" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button 
            type="button" 
            onClick={() => onNavigate('home')}
            className="px-6 py-4 font-black uppercase tracking-widest text-[10px] text-[#555] hover:text-[#1A1A1A] transition-colors rounded-2xl hover:bg-[#F5F3EF]"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="bg-[#1A1A1A] hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-colors shadow-lg"
          >
            Cadastrar Pet
          </button>
        </div>

      </form>
    </div>
  );
}

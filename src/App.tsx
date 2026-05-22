import { useState } from 'react';
import { Dog, Menu, User, X } from 'lucide-react';
import { Home } from './components/Home';
import { Search } from './components/Search';
import { PetDetail } from './components/PetDetail';
import { Donate } from './components/Donate';
import { Profile } from './components/Profile';
import { mockPets, mockUsers } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [params, setParams] = useState<any>({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock logged in user
  const currentUser = mockUsers[0]; 

  const handleNavigate = (view: string, viewParams?: any) => {
    setCurrentView(view);
    setParams(viewParams || {});
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const activePet = currentView === 'pet-detail' ? mockPets.find(p => p.id === params.id) : null;
  const myPets = mockPets.filter(p => p.ownerId === currentUser.id);
  const favoritePets = mockPets.filter(p => currentUser.favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1A1A1A] flex flex-col">
      {/* Navbar */}
      <header className="h-16 px-4 md:px-8 flex items-center justify-between bg-white border-b border-[#E5E2DC] sticky top-0 z-40">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('home')}>
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Dog className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tight text-[#1A1A1A]">PetPorPerto</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <button 
            onClick={() => handleNavigate('search')}
            className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentView === 'search' ? 'text-emerald-600' : 'text-[#555] hover:text-[#1A1A1A]'}`}
          >
            Adotar
          </button>
          <button 
            onClick={() => handleNavigate('donate')}
            className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentView === 'donate' ? 'text-emerald-600' : 'text-[#555] hover:text-[#1A1A1A]'}`}
          >
            Doar
          </button>
          
          <button 
            onClick={() => handleNavigate('profile')}
            className="w-10 h-10 rounded-full bg-[#E5E2DC] flex items-center justify-center hover:bg-[#D5D2CC] transition-colors"
            title={currentUser.name}
          >
            <span className="text-xs font-bold text-[#1A1A1A]">{currentUser.name.substring(0, 2).toUpperCase()}</span>
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-white z-30 p-4 border-b border-[#E5E2DC]">
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => handleNavigate('search')}
              className="p-4 text-left text-sm font-black uppercase tracking-widest text-[#1A1A1A] bg-[#F5F3EF] rounded-2xl"
            >
              Quero Adotar
            </button>
            <button 
              onClick={() => handleNavigate('donate')}
              className="p-4 text-left text-sm font-black uppercase tracking-widest text-[#1A1A1A] bg-[#F5F3EF] rounded-2xl"
            >
              Quero Doar Pet
            </button>
            <div className="h-px bg-[#E5E2DC] my-2" />
            <button 
              onClick={() => handleNavigate('profile')}
              className="p-4 text-left text-sm font-black uppercase tracking-widest text-emerald-700 bg-emerald-100 rounded-2xl flex justify-between items-center"
            >
              Meu Perfil
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full">
        {currentView === 'home' && (
          <Home onNavigate={handleNavigate} featuredPets={mockPets} />
        )}
        
        {currentView === 'search' && (
          <Search onNavigate={handleNavigate} pets={mockPets} />
        )}
        
        {currentView === 'pet-detail' && activePet && (
          <PetDetail onNavigate={handleNavigate} pet={activePet} />
        )}
        
        {currentView === 'donate' && (
          <Donate onNavigate={handleNavigate} />
        )}
        
        {currentView === 'profile' && (
          <Profile onNavigate={handleNavigate} myPets={myPets} favoritePets={favoritePets} />
        )}
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-white border-t border-[#E5E2DC] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-[#999] text-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-[#E5E2DC] rounded flex items-center justify-center">
              <Dog className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-[#555] uppercase tracking-widest text-xs">PetPorPerto</span>
          </div>
          <p className="font-bold text-xs uppercase tracking-wider">© 2026 PetPorPerto. Adoção responsável.</p>
        </div>
      </footer>
    </div>
  );
}

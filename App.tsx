
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProgramCard from './components/ProgramCard';
import ImpactStats from './components/ImpactStats';
import GeminiAssistant from './components/GeminiAssistant';
import AdminPanel from './components/AdminPanel';
import ProgramDetail from './components/ProgramDetail';
import { INITIAL_PROGRAMS, CONTACT_WA } from './constants';
import { Program } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Semua' | 'Zakat' | 'Sedekah' | 'Wakaf'>('Semua');
  const [programs, setPrograms] = useState<Program[]>(INITIAL_PROGRAMS);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  const filteredPrograms = activeCategory === 'Semua' 
    ? programs 
    : programs.filter(p => p.category === activeCategory);

  const selectedProgram = programs.find(p => p.id === selectedProgramId);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900 bg-[#f8faf9]">
      <Navbar onNavClick={scrollTo} onAdminOpen={() => setIsAdminOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-28 md:py-40 overflow-hidden bg-emerald-900">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600 rounded-full blur-[150px] opacity-20"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-400 rounded-full blur-[150px] opacity-10"></div>
            {/* Subtle Islamic Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/islamic-art.png")' }}></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full text-emerald-300 text-xs font-black uppercase tracking-[0.2em] mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
              Platform Sedekah Amanah & Transparan
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Sedekah Mudah, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">Alirkan Pahala Jariyah.</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-100/80 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              Wujudkan kepedulian Anda untuk santri hafiz dan pelosok Aceh melalui zakat, sedekah, dan wakaf yang dikelola secara profesional.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button 
                onClick={() => scrollTo('programs')}
                className="bg-white text-emerald-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-emerald-50 transition-all shadow-2xl shadow-emerald-950/20 active:scale-95"
              >
                Mulai Berbagi Sekarang
              </button>
            </div>
          </div>
        </section>

        <ImpactStats />

        {/* Categories & Filter */}
        <section id="programs" className="py-24 bg-gray-50 relative">
           <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/islamic-art.png")' }}></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div>
                <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Program Kebaikan</h2>
                <p className="text-gray-500 font-medium text-lg">Pilih ladang amal jariyah Anda hari ini.</p>
              </div>
              <div className="flex flex-wrap gap-3 bg-white p-2 rounded-3xl shadow-sm border border-gray-100">
                {['Semua', 'Zakat', 'Sedekah', 'Wakaf'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-8 py-3 rounded-2xl text-sm font-black tracking-widest uppercase transition-all ${
                      activeCategory === cat 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                      : 'text-gray-400 hover:text-gray-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredPrograms.length > 0 ? filteredPrograms.map((program) => (
                <ProgramCard 
                  key={program.id} 
                  program={program} 
                  onClick={(id) => setSelectedProgramId(id)}
                />
              )) : (
                <div className="col-span-3 text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-200">
                  <div className="text-5xl mb-4">🍃</div>
                  <h3 className="text-xl font-bold text-gray-400">Belum ada program di kategori ini</h3>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Feature: Trust */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl aspect-square">
                  {/* Updated image: Muslimah volunteer in hijab giving donation to children/elderly */}
                  <img 
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover" 
                    alt="Relawan muslimah berjilbab sedang memberikan donasi kepada anak-anak dan orang tua" 
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-emerald-600 p-10 rounded-[2.5rem] shadow-2xl hidden md:block animate-bounce-slow">
                   <div className="text-5xl font-black text-white mb-2">100%</div>
                   <div className="text-emerald-100 text-xs font-black uppercase tracking-widest">Dana Tersalurkan</div>
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-black text-gray-900 mb-8 leading-tight">Kami Membangun Kepercayaan Melalui Transparansi.</h2>
                <div className="space-y-8">
                  {[
                    { title: 'Laporan Real-Time', desc: 'Setiap donasi dan pengeluaran dicatat secara publik di halaman progres program.', icon: '📊' },
                    { title: 'Verifikasi Ketat', desc: 'Hanya bekerja sama dengan lembaga yang memiliki izin resmi pemerintah.', icon: '✅' },
                    { title: 'Sesuai Syariat', desc: 'Pengelolaan dana diawasi oleh Dewan Pengawas Syariah yang kompeten.', icon: '📜' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="flex-shrink-0 w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                        <p className="text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-20 mt-auto relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-xl">S</div>
                <span className="text-2xl font-black text-white">Sedekah<span className="text-emerald-500">.online</span></span>
              </div>
              <p className="text-sm leading-relaxed mb-8">
                Platform inovatif untuk memudahkan ummat dalam berdonasi secara amanah dan profesional bagi Aceh & Santri Hafiz.
              </p>
            </div>
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Navigasi</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><button onClick={() => scrollTo('programs')} className="hover:text-white transition-colors">Program Pilihan</button></li>
                <li><button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">Tentang Kami</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Hubungi Kami</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li>Email: salam@sedekah.online</li>
                <li>WhatsApp: <span className="text-white">{CONTACT_WA}</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-8">Konfirmasi</h4>
              <p className="text-xs mb-6 leading-relaxed">Sudah transfer? Konfirmasi donasi Anda agar tim kami bisa segera memprosesnya.</p>
              <a 
                href={`https://wa.me/${CONTACT_WA}?text=Konfirmasi Donasi`}
                target="_blank"
                className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-emerald-700 shadow-xl shadow-emerald-950/20 active:scale-95 transition-all"
              >
                Konfirmasi Via WA
              </a>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 text-center text-[10px] font-bold uppercase tracking-widest relative">
            <p>&copy; 2024 Sedekah.online. Berizin Resmi Kemenag RI. </p>
            {/* Hidden Admin Access Link */}
            <button 
              onClick={() => setIsAdminOpen(true)}
              className="mt-2 opacity-5 hover:opacity-100 transition-opacity text-[8px] uppercase tracking-tighter"
            >
              System Management Console
            </button>
          </div>
        </div>
      </footer>

      {isAdminOpen && (
        <AdminPanel 
          programs={programs} 
          setPrograms={setPrograms} 
          onClose={() => setIsAdminOpen(false)} 
        />
      )}

      {selectedProgram && (
        <ProgramDetail 
          program={selectedProgram} 
          onClose={() => setSelectedProgramId(null)} 
        />
      )}

      <GeminiAssistant />
    </div>
  );
};

export default App;

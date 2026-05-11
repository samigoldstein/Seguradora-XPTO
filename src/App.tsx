import React from 'react';
import { ChatWindow } from './components/ChatWindow';
import { ShieldCheck, Info, HelpCircle, AlertCircle } from 'lucide-react';

export default function App() {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Navbar */}
      <nav className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="font-black text-xl tracking-tighter text-blue-600">XPTO</span>
          <span className="h-4 w-px bg-gray-200 mx-1" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Agente Virtual</span>
        </div>
        <div className="flex items-center gap-4">
           <div className="hidden md:flex items-center gap-2 py-1 px-3 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
             <ShieldCheck size={14} />
             Conexão Segura
           </div>
           <button className="text-gray-400 hover:text-blue-600 transition-colors">
              <HelpCircle size={20} />
           </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full p-4 md:p-6 gap-6 overflow-hidden">
        {/* Sidebar Info - Desktop Only */}
        <aside className="hidden lg:flex w-80 flex-col gap-6 shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Info size={16} className="text-blue-600" />
              Dicas Rápidas
            </h2>
            <ul className="space-y-4 text-xs font-medium text-gray-500">
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-blue-50 text-blue-600 rounded flex items-center justify-center shrink-0">1</div>
                <p>Pergunte sobre sua **franquia** para saber o valor participativo.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-blue-50 text-blue-600 rounded flex items-center justify-center shrink-0">2</div>
                <p>Em caso de quebra, peça um **guincho** diretamente por aqui.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-blue-50 text-blue-600 rounded flex items-center justify-center shrink-0">3</div>
                <p>Se houver feridos, informe **imediatamente** para escalação urgente.</p>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-2xl shadow-xl text-white">
            <h3 className="font-bold mb-2">Seguro Auto XPTO</h3>
            <p className="text-[11px] text-blue-100 leading-relaxed mb-4">
              Proteção completa para você e seu veículo com assistência 24h em todo o Brasil.
            </p>
            <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-blue-700 bg-blue-400" />
               ))}
               <div className="w-8 h-8 rounded-full border-2 border-blue-700 bg-white/20 flex items-center justify-center text-[10px] font-bold">
                 +10k
               </div>
            </div>
            <p className="text-[9px] mt-2 text-blue-200 font-bold uppercase tracking-widest">Usuários Online</p>
          </div>
        </aside>

        {/* Chat Section */}
        <section className="flex-1 min-h-[500px] flex flex-col relative h-[calc(100vh-140px)]">
          {!GEMINI_API_KEY ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
               <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                 <AlertCircle size={32} />
               </div>
               <h2 className="text-xl font-bold text-gray-900 mb-2">Configuração Necessária</h2>
               <p className="text-gray-500 text-sm max-w-sm mb-6">
                 Por favor, adicione sua **GEMINI_API_KEY** nas configurações para iniciar o Agente XPTO.
               </p>
               <code className="bg-gray-100 p-2 rounded text-[10px] font-mono">GEMINI_API_KEY missing</code>
            </div>
          ) : (
            <ChatWindow apiKey={GEMINI_API_KEY} />
          )}
        </section>
      </main>

      {/* Footer Info Mobile */}
      <footer className="lg:hidden p-4 text-center">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">© 2026 Seguradora XPTO</p>
      </footer>
    </div>
  );
}

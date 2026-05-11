import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, ShieldAlert, PhoneCall, AlertTriangle, AlertCircle, Info, Car, FileText, Settings } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { AIService, Message } from '../services/aiService';
import { cn } from '../lib/utils';

interface ChatWindowProps {
  apiKey: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ apiKey }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      parts: [{ text: "Olá! Sou o **Agente XPTO**, seu assistente virtual de Seguro Auto da Seguradora XPTO. Estou aqui para tirar dúvidas sobre coberturas, acionar serviços, orientar em caso de sinistro e muito mais. Como posso te ajudar hoje?" }]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const aiService = useRef(new AIService(apiKey));

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || isEscalated) return;

    const userMessage: Message = {
      role: 'user',
      parts: [{ text: input }]
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await aiService.current.sendMessage(messages, input);
      
      const modelMessage: Message = {
        role: 'model',
        parts: [{ text: response.text }],
        isEscalation: response.isEscalation
      };

      setMessages(prev => [...prev, modelMessage]);
      if (response.isEscalation) {
        setIsEscalated(true);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        role: 'model',
        parts: [{ text: "Desculpe, tive um problema técnico. Por favor, tente novamente em instantes." }]
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] overflow-hidden rounded-xl shadow-2xl border border-gray-200">
      {/* Header */}
      <header className="bg-white border-bottom border-gray-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg">
            <Car size={22} />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 tracking-tight">Agente XPTO</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500">Virtual Assistant v2.0</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
              <Settings size={18} />
           </button>
        </div>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-200"
      >
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex w-full items-start gap-3",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                m.role === 'user' ? "bg-gray-800 text-white" : "bg-blue-100 text-blue-600"
              )}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-2xl p-4 shadow-sm",
                m.role === 'user' 
                  ? "bg-gray-800 text-white rounded-tr-none" 
                  : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
              )}>
                <div className="prose prose-sm max-w-none">
                   <ReactMarkdown
                    components={{
                      strong: ({node, ...props}) => <span className="font-bold text-blue-600 dark:text-blue-400" {...props} />,
                      p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                      li: ({node, ...props}) => <li className="mb-1" {...props} />
                    }}
                   >
                     {m.parts[0].text}
                   </ReactMarkdown>
                </div>
                
                {m.isEscalation && (
                  <div className="mt-3 pt-3 border-t border-red-50 border-gray-100 flex items-center gap-2 text-[11px] font-bold text-red-500 uppercase tracking-widest">
                    <ShieldAlert size={14} />
                    Protocolo de Escalação Ativo
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-gray-400 text-xs font-medium ml-11"
          >
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
            </div>
            Agente XPTO está processando...
          </motion.div>
        )}
      </div>

      {/* Escalation Overlay */}
      {isEscalated && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mb-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-4 shadow-sm"
        >
          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
             <PhoneCall size={20} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-red-900 text-sm">Escalação para Especialista</h4>
            <p className="text-red-700 text-xs leading-relaxed">
              O atendimento automático foi interrompido para garantir sua segurança. Um humano assumirá sua solicitação em instantes.
            </p>
          </div>
          <button 
            onClick={() => setIsEscalated(false)}
            className="text-red-400 hover:text-red-600 transition-colors"
          >
             <AlertCircle size={18} />
          </button>
        </motion.div>
      )}

      {/* Input Area */}
      <footer className="p-4 bg-white border-t border-gray-100">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading || isEscalated}
            placeholder={isEscalated ? "Atendimento transferido para humano..." : "Digite sua dúvida ou serviço aqui..."}
            className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim() || isEscalated}
            className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-200 transition-all shadow-md active:scale-95"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="mt-3 text-[10px] text-center text-gray-400 font-medium tracking-wide">
          © 2026 Seguradora XPTO • Atendimento Prioritário Seguro Auto
        </p>
      </footer>
    </div>
  );
};

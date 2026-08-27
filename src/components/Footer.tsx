import React from 'react';
import { Network, Mail, Phone, Shield, ArrowUp, Send, Heart } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Network className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <span className="text-lg font-extrabold text-white tracking-tight">
                  TL <span className="text-cyan-400 font-light">SOLUÇÕES</span>
                </span>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Em Redes de Computadores
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Assessoria, configuração e instalação de redes corporativas. Cabeamento estruturado CAT6, organização de racks, switches gerenciáveis, servidores Linux e segurança com foco em suporte técnico especializado e agilidade.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-emerald-400 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 led-blink"></span>
                Atendimento Técnico Ativo
              </span>
            </div>
          </div>

          {/* Servicos Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Serviços
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Cabeamento Estruturado</a></li>
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Montagem de Racks</a></li>
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Switches L2+ Omada</a></li>
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Criação de VLANs</a></li>
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Servidores Linux Ubuntu</a></li>
              <li><a href="#servicos" className="hover:text-cyan-400 transition-colors">Wi-Fi de Visitantes</a></li>
            </ul>
          </div>

          {/* Infraestrutura e Hardware */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Tecnologias
            </h4>
            <ul className="space-y-2 text-slate-400 font-mono text-[11px]">
              <li>TP-Link Omada SG3428</li>
              <li>Ubiquiti EdgeRouter X (EdgeOS)</li>
              <li>Ubuntu Server LTS</li>
              <li>Docker & Samba smbd</li>
              <li>Patch Panels CAT6 / Furukawa</li>
              <li>Firewall & WireGuard</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Contato Direto
            </h4>
            <div className="space-y-2 text-slate-400">
              <p className="text-white font-semibold">Responsável: {COMPANY_INFO.founder}</p>
              <p className="font-mono text-cyan-400 truncate">{COMPANY_INFO.email}</p>
              <p>{COMPANY_INFO.regions}</p>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors mt-1"
              >
                <Send className="w-3.5 h-3.5" /> Chamar no WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <div>
            © {new Date().getFullYear()} TL Soluções em Redes. Todos os direitos reservados.
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

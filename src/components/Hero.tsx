import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Server, Network, Wifi, Activity, CheckCircle2, ChevronRight, Send, Terminal } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-grid-pattern">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Content Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge: Agility & Support */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-blue-500/30 text-xs text-slate-300 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 led-blink"></span>
              <span className="text-cyan-400 font-semibold">Suporte Especializado & Atendimento Ágil</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">São Paulo & Região</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Redes de Computadores de{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
                Alta Performance
              </span>{' '}
              para sua Empresa.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Assessoria técnica completa, cabeamento estruturado CAT6, montagem e organização de racks, configuração de switches gerenciáveis, servidores Linux e criação de VLANs com máxima segurança.
            </p>

            {/* Key Differentiator Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm text-slate-300 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Atendimento emergencial com resposta ágil</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>100% dos pontos identificados e certificados</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>VLANs isoladas: Visitantes, CFTV e ADM</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Servidores Linux Samba, Docker e Omada</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Preciso%20de%20um%20suporte%20ou%20or%C3%A7amento%20para%20minha%20rede%20com%20a%20TL%20Solu%C3%A7%C3%B5es.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-950/60 hover:shadow-emerald-700/50 transition-all text-sm group cursor-pointer"
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                <span>Solicitar Orçamento no WhatsApp</span>
              </a>

              <a
                href="#projetos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-800 transition-all text-sm"
              >
                <span>Ver Nossos Trabalhos Reais</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-left">
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono block">100%</span>
                <span className="text-[11px] sm:text-xs text-slate-400">Pontos Mapeados & Certificados</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono block">&lt; 15 min</span>
                <span className="text-[11px] sm:text-xs text-slate-400">Tempo de Resposta em Suporte</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono block">99.9%</span>
                <span className="text-[11px] sm:text-xs text-slate-400">Uptime em Infraestruturas TL</span>
              </div>
            </div>
          </div>

          {/* Right Hero Graphic (5 cols) - Live Network Status Node */}
          <div className="lg:col-span-5 relative">
            <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 led-blink"></div>
                  <span className="font-mono text-xs font-bold text-white tracking-wider">TL NETWORK CORE v3.2</span>
                </div>
                <span className="text-[10px] font-mono bg-blue-950 text-cyan-400 px-2 py-0.5 rounded border border-blue-800">
                  MONITORAMENTO ATIVO
                </span>
              </div>

              {/* Hardware Strip 1: Switch Omada SG3428 */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-cyan-400" />
                    Switch Omada SG3428 (Armário-03)
                  </span>
                  <span className="text-emerald-400 font-mono text-[10px]">24 Portas Gigabit UP</span>
                </div>
                {/* Mini LED Port Matrix */}
                <div className="grid grid-cols-12 gap-1 bg-slate-900 p-1.5 rounded border border-slate-800/80">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className={`w-1.5 h-1.5 rounded-full ${i < 18 ? 'bg-emerald-400 led-blink' : 'bg-slate-700'}`} />
                      <span className="text-[7px] font-mono text-slate-500 mt-0.5">{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hardware Strip 2: EdgeRouter X & VLANs */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    EdgeRouter X • Sub-redes Isoladas
                  </span>
                  <span className="text-cyan-400 font-mono text-[10px]">4 VLANs Ativas</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span className="text-slate-400">VLAN 88 (CFTV):</span>
                    <span className="text-red-400 font-bold">192.168.88.1</span>
                  </div>
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span className="text-slate-400">VLAN 100 (ADM):</span>
                    <span className="text-blue-400 font-bold">10.100.100.1</span>
                  </div>
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span className="text-slate-400">VLAN 172 (Visitantes):</span>
                    <span className="text-amber-400 font-bold">172.16.0.1</span>
                  </div>
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800 flex justify-between">
                    <span className="text-slate-400">VLAN 192 (Servidor):</span>
                    <span className="text-emerald-400 font-bold">192.168.1.1</span>
                  </div>
                </div>
              </div>

              {/* Hardware Strip 3: Ubuntu Linux Server */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-slate-300">ub-server-pmp (Samba + Docker)</span>
                </div>
                <span className="text-emerald-400 font-bold">Load: 1.44 (OK)</span>
              </div>

              {/* Bottom Assurance */}
              <div className="pt-2 text-center text-xs text-slate-400">
                <span className="text-cyan-400 font-semibold">Projetos Executados por Thiago Inácio</span> • TL Soluções em Redes
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

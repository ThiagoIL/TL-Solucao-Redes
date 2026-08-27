import React from 'react';
import { Zap, Clock, ShieldCheck, Headphones, Wrench, CheckCircle, Cpu, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const AgilityAndSupportBanner: React.FC = () => {
  return (
    <section id="diferenciais" className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5" /> Nosso Maior Compromisso
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Suporte Técnico Especializado & Atendimento Ágil
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Sabemos que um minuto de rede fora do ar é prejuízo direto para sua empresa. Por isso estruturamos nosso atendimento com tempos de resposta imediatos e especialistas de verdade.
          </p>
        </div>

        {/* 3 Pillar Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 1: Agilidade no Atendimento */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-blue-500/30 rounded-2xl p-6 sm:p-8 relative shadow-xl hover:border-blue-500/60 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-500/50 flex items-center justify-center text-blue-400 mb-5 shadow">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold block mb-1">RESPOSTA IMEDIATA</span>
            <h3 className="text-xl font-bold text-white mb-3">Agilidade Real no Atendimento</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
              Sem filas intermináveis de tickets burocráticos. Você fala diretamente no WhatsApp com o especialista técnico que entende da sua infraestrutura.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Suporte remoto em até 15 minutos</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Atendimento presencial com bancada portátil</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Plantão para imprevistos críticos e finais de semana</span>
              </li>
            </ul>
          </div>

          {/* Pillar 2: Especialistas Certificados e Práticos */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 relative shadow-xl hover:border-cyan-500/60 transition-all">
            <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400 mb-5 shadow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold block mb-1">EXPERTISE COMPROVADA</span>
            <h3 className="text-xl font-bold text-white mb-3">Suporte Técnico Especializado</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
              Domínio completo de sistemas operacionais Linux Server (Ubuntu/Debian), switches L2+/L3, roteadores EdgeOS, Mikrotik e cabeamento CAT6/6A.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Diagnósticos avançados via CLI e telemetria</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Criação de VLANs para isolamento de segurança</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Normas técnicas ABNT e EIA/TIA 568</span>
              </li>
            </ul>
          </div>

          {/* Pillar 3: Manutenção Preventiva Proativa */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 relative shadow-xl hover:border-emerald-500/60 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mb-5 shadow">
              <Wrench className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider font-bold block mb-1">PROATIVIDADE TOTAL</span>
            <h3 className="text-xl font-bold text-white mb-3">Prevenção que Evita Paradas</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
              Não espere a rede cair para agir. Nossos contratos de assessoria monitoram temperatura, carga de processamento e integridade dos cabos continuamente.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-3 border-t border-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Auditoria e limpeza periódica de racks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Backups automatizados de switches e roteadores</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Relatórios claros de saúde da infraestrutura</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Quick CTA banner */}
        <div className="mt-12 bg-slate-900 border border-blue-900/60 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">Sua empresa está sofrendo com lentidão ou quedas de rede?</h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Fale agora com a TL Soluções e receba uma avaliação técnica ágil do seu ambiente.
            </p>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Minha%20empresa%20est%C3%A1%20com%20problemas%20de%20rede%20e%20preciso%20de%20um%20atendimento%20%C3%A1gil.`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all shadow-lg text-xs sm:text-sm"
          >
            Chamar Suporte Especializado
          </a>
        </div>

      </div>
    </section>
  );
};

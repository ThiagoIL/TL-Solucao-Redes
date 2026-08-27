import React, { useState } from 'react';
import { Calculator, Check, Send, Sparkles, Shield, Server, Network, Wifi, Wrench, Clock, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const InteractiveBudgetSimulator: React.FC = () => {
  const [networkPoints, setNetworkPoints] = useState<number>(24);
  const [environmentType, setEnvironmentType] = useState<string>('escritorio');
  const [servicesSelected, setServicesSelected] = useState<string[]>([
    'cabeamento',
    'racks',
    'vlans',
    'wifi'
  ]);
  const [supportLevel, setSupportLevel] = useState<string>('prioritario');
  const [clientName, setClientName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');

  const toggleService = (id: string) => {
    if (servicesSelected.includes(id)) {
      setServicesSelected(servicesSelected.filter(s => s !== id));
    } else {
      setServicesSelected([...servicesSelected, id]);
    }
  };

  // Generate customized WhatsApp Link
  const handleSendWhatsApp = () => {
    const servicesListText = servicesSelected
      .map(s => {
        if (s === 'cabeamento') return '• Cabeamento Estruturado CAT6';
        if (s === 'racks') return '• Montagem e Organização de Rack/Patch Panel';
        if (s === 'switches') return '• Configuração de Switch Gerenciável L2+';
        if (s === 'vlans') return '• Segmentação de VLANs & Segurança';
        if (s === 'servidores') return '• Configuração de Servidor Linux / Omada';
        if (s === 'wifi') return '• Wi-Fi Corporativo & Rede de Visitantes';
        if (s === 'manutencao') return '• Contrato de Manutenção Preventiva Mensal';
        return `• ${s}`;
      })
      .join('\n');

    const message = `Olá Thiago! Gostaria de um orçamento para a *TL Soluções em Redes*.\n\n` +
      `*Nome:* ${clientName || 'Cliente'}\n` +
      `*Empresa:* ${companyName || 'Não informada'}\n` +
      `*Tipo de Ambiente:* ${environmentType.toUpperCase()}\n` +
      `*Quantidade Estimada de Pontos:* ${networkPoints} pontos de rede\n` +
      `*Nível de Suporte:* ${supportLevel === 'emergencial' ? 'Emergencial (Plantão)' : supportLevel === 'prioritario' ? 'Atendimento Prioritário' : 'Normal / Agendado'}\n\n` +
      `*Serviços Selecionados:*\n${servicesListText}\n\n` +
      `Gostaria de agendar uma visita técnica ou receber a proposta detalhada!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div id="simulador" className="w-full bg-slate-900/90 border border-blue-900/50 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-3">
          <Calculator className="w-3.5 h-3.5" /> Simulador de Projeto Personalizado
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Monte o Escopo do seu Projeto em Poucos Cliques
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Calcule a dimensão da infraestrutura necessária para sua empresa e receba um retorno com agilidade da equipe da TL Soluções.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Controls (8 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Environment Type */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2.5 font-bold">
              1. Tipo de Estabelecimento
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'escritorio', label: 'Escritório / Empresa' },
                { id: 'comercio', label: 'Comércio / Loja' },
                { id: 'clinica', label: 'Clínica / Consultório' },
                { id: 'industria', label: 'Galpão / Indústria' },
                { id: 'coworking', label: 'Coworking / Escola' },
                { id: 'residencial', label: 'Residencial Alto Padrão' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEnvironmentType(item.id)}
                  className={`p-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                    environmentType === item.id
                      ? 'bg-blue-600/20 border-blue-500 text-white font-bold shadow-sm'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Points Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                2. Quantidade Estimada de Pontos de Rede
              </label>
              <span className="text-sm font-bold font-mono text-cyan-400 bg-cyan-950/70 px-2.5 py-0.5 rounded border border-cyan-800">
                {networkPoints} pontos
              </span>
            </div>
            <input
              type="range"
              min="4"
              max="96"
              step="4"
              value={networkPoints}
              onChange={(e) => setNetworkPoints(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>Pequeno (4 a 12 pts)</span>
              <span>Médio (24 a 48 pts)</span>
              <span>Grande (48 a 96+ pts)</span>
            </div>
          </div>

          {/* Step 3: Required Services */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2.5 font-bold">
              3. Serviços Desejados
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'cabeamento', label: 'Cabeamento CAT6 / CAT6A', desc: 'Passagem, conectorização e identificação' },
                { id: 'racks', label: 'Montagem de Rack & Patch Panel', desc: 'Organização, guias e identificação' },
                { id: 'switches', label: 'Switch Gerenciável L2+ (Omada)', desc: 'Port security, LACP e QoS' },
                { id: 'vlans', label: 'Criação de VLANs & Firewall', desc: 'Isolamento de câmeras, ADM e visitantes' },
                { id: 'servidores', label: 'Servidor Linux Ubuntu / Samba', desc: 'Compartilhamento, Docker e backups' },
                { id: 'wifi', label: 'Wi-Fi Corporativo & Visitantes', desc: 'Access points de alta velocidade e portal' },
                { id: 'manutencao', label: 'Contrato de Manutenção Mensal', desc: 'Plantão ágil e vistorias preventivas' }
              ].map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => toggleService(svc.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                    servicesSelected.includes(svc.id)
                      ? 'bg-blue-600/15 border-blue-500/80 text-white'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                    servicesSelected.includes(svc.id)
                      ? 'bg-blue-500 border-blue-400 text-white'
                      : 'border-slate-700 bg-slate-900'
                  }`}>
                    {servicesSelected.includes(svc.id) && <Check className="w-3 h-3" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight">{svc.label}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-normal">{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 4: Contact info inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-[11px] text-slate-300 font-mono mb-1">Seu Nome / Responsável</label>
              <input
                type="text"
                placeholder="Ex: Carlos Mendes"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-300 font-mono mb-1">Nome da Empresa</label>
              <input
                type="text"
                placeholder="Ex: TransSul Logística"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Right Summary Card (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-5 sm:p-6 shadow-xl sticky top-24">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block font-bold">RESUMO DA PROPOSTA</span>
              <h4 className="text-base font-bold text-white">Dimensionamento Técnico</h4>
            </div>
            <span className="p-2 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>

          {/* Calculated Specs */}
          <div className="py-4 space-y-3 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-slate-900">
              <span className="text-slate-400">Tipo de Estrutura:</span>
              <span className="font-semibold text-white capitalize">{environmentType}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-900">
              <span className="text-slate-400">Pontos de Rede:</span>
              <span className="font-mono font-bold text-cyan-400">{networkPoints} Pontos CAT6</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-900">
              <span className="text-slate-400">Rack Recomendado:</span>
              <span className="font-semibold text-white">
                {networkPoints <= 12 ? 'Rack Parede 6U' : networkPoints <= 24 ? 'Rack Parede 9U/12U' : 'Rack Piso 16U/24U'}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-900">
              <span className="text-slate-400">Switches Necessários:</span>
              <span className="font-semibold text-white">
                {networkPoints <= 24 ? '1x Omada SG3428 24P' : `${Math.ceil(networkPoints / 24)}x Omada SG3428`}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-900">
              <span className="text-slate-400">Serviços Selecionados:</span>
              <span className="font-mono text-emerald-400 font-bold">{servicesSelected.length} módulos</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-400">Tempo de Atendimento:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Suporte Ágil
              </span>
            </div>
          </div>

          {/* Destaques de garantia */}
          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1.5 mb-5">
            <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              Garantia de Qualidade TL Soluções
            </div>
            <p className="text-slate-400 text-[11px]">
              • Identificação de 100% dos pontos de rede com etiquetas duráveis.<br />
              • Teste de atenuação e relatório de entrega.<br />
              • Suporte técnico especializado pós-instalação.
            </p>
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-950/60 flex items-center justify-center gap-2 transition-all group cursor-pointer text-sm"
          >
            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            Solicitar Orçamento no WhatsApp com 1 Clique
          </button>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            Resposta rápida direto com o especialista Thiago Inácio
          </p>
        </div>
      </div>
    </div>
  );
};

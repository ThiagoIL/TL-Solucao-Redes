import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Wifi, Server, Monitor, Video, Radio, ArrowRight, CheckCircle, Info, Lock } from 'lucide-react';

export const InteractiveTopologySimulator: React.FC = () => {
  const [simulationMode, setSimulationMode] = useState<'normal' | 'guest_isolation' | 'cctv_isolation'>('guest_isolation');
  const [activeSegment, setActiveSegment] = useState<string>('vlan172');

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-6 lg:p-8 relative overflow-hidden shadow-2xl">
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Arquitetura de Rede Segura TL
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Simulador de Topologia & Isolamento por VLANs
          </h3>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Veja como nossa configuração de VLANs protege os servidores confidenciais da sua empresa contra acessos de visitantes ou falhas em câmeras.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setSimulationMode('guest_isolation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              simulationMode === 'guest_isolation'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Lock className="w-3 h-3" /> Isolamento Visitantes
          </button>
          <button
            onClick={() => setSimulationMode('cctv_isolation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              simulationMode === 'cctv_isolation'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-3 h-3" /> Segregação CFTV
          </button>
          <button
            onClick={() => setSimulationMode('normal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              simulationMode === 'normal'
                ? 'bg-blue-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Visão Geral L2+/L3
          </button>
        </div>
      </div>

      {/* Top Core Diagram (Router -> Switch -> Segments) */}
      <div className="space-y-6">
        {/* Layer 1: Edge Router */}
        <div className="flex justify-center">
          <div className="bg-slate-950 border border-cyan-500/50 rounded-xl p-3 sm:px-6 sm:py-3.5 shadow-lg flex items-center gap-3 text-center">
            <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-500/60 flex items-center justify-center text-cyan-400 shrink-0">
              <Radio className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] uppercase font-mono text-cyan-400 tracking-wider block font-bold">ROTEADOR DE BORDA & FIREWALL</span>
              <p className="text-xs sm:text-sm font-bold text-white">Ubiquiti EdgeRouter X (EdgeOS)</p>
              <span className="text-[11px] font-mono text-slate-400">IP WAN: 177.37.166.61 | 4 Pools DHCP</span>
            </div>
          </div>
        </div>

        {/* Central Trunk Link */}
        <div className="flex justify-center items-center">
          <div className="h-6 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500 relative">
            <span className="absolute -left-16 top-1 text-[9px] font-mono text-cyan-400 bg-slate-950 px-1 rounded border border-slate-800">
              Trunk eth3 (802.1Q)
            </span>
          </div>
        </div>

        {/* Layer 2: Managed Switch */}
        <div className="flex justify-center">
          <div className="bg-slate-950 border border-blue-500/60 rounded-xl p-3 sm:px-6 sm:py-3.5 shadow-lg flex items-center gap-3 max-w-lg w-full">
            <div className="w-10 h-10 rounded-lg bg-blue-950 border border-blue-500/60 flex items-center justify-center text-blue-400 shrink-0">
              <Server className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-blue-400 tracking-wider font-bold">SWITCH GERENCIÁVEL L2+</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-800">
                  Armário 03
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white">TP-Link Omada SG3428 (24 Portas Gigabit)</p>
              <span className="text-[11px] font-mono text-slate-400">Tagged: VLANs 88, 100, 172, 192</span>
            </div>
          </div>
        </div>

        {/* Layer 3: The 4 VLAN Segments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          {/* Segment 1: VLAN 192 (ADM & Servers) */}
          <div 
            onClick={() => setActiveSegment('vlan192')}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              activeSegment === 'vlan192' 
                ? 'bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-950/50' 
                : 'bg-slate-950/80 border-slate-800 hover:border-emerald-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                VLAN 192
              </span>
              <span className="text-[10px] text-slate-400 font-mono">192.168.1.0/22</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <h4 className="font-bold text-sm text-white">Servidores & ADM</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Ubuntu Server, Banco de Dados, Samba e computadores da administração financeira.
            </p>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Status:</span>
              <span className="text-emerald-400 font-bold">100% Protegido</span>
            </div>
          </div>

          {/* Segment 2: VLAN 100 (Wi-Fi Corporativo) */}
          <div 
            onClick={() => setActiveSegment('vlan100')}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              activeSegment === 'vlan100' 
                ? 'bg-blue-950/40 border-blue-500 shadow-lg shadow-blue-950/50' 
                : 'bg-slate-950/80 border-slate-800 hover:border-blue-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-950 text-blue-300 border border-blue-800">
                VLAN 100
              </span>
              <span className="text-[10px] text-slate-400 font-mono">10.100.100.0/22</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Wifi className="w-4 h-4 text-blue-400" />
              <h4 className="font-bold text-sm text-white">Wi-Fi Corporativo</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Notebooks da diretoria e celulares corporativos com QoS de alta velocidade.
            </p>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Prioridade:</span>
              <span className="text-blue-400 font-bold">QoS Máxima</span>
            </div>
          </div>

          {/* Segment 3: VLAN 172 (Wi-Fi Visitantes) */}
          <div 
            onClick={() => setActiveSegment('vlan172')}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              activeSegment === 'vlan172' 
                ? 'bg-amber-950/40 border-amber-500 shadow-lg shadow-amber-950/50' 
                : 'bg-slate-950/80 border-slate-800 hover:border-amber-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950 text-amber-300 border border-amber-800">
                VLAN 172
              </span>
              <span className="text-[10px] text-slate-400 font-mono">172.16.0.0/22</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Wifi className="w-4 h-4 text-amber-400" />
              <h4 className="font-bold text-sm text-white">Wi-Fi Visitantes</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Rede de clientes e terceiros com portal e isolamento de tráfego interno (Client Isolation).
            </p>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Acesso Interno:</span>
              <span className="text-red-400 font-bold">BLOQUEADO (Drop)</span>
            </div>
          </div>

          {/* Segment 4: VLAN 88 (CFTV & Câmeras) */}
          <div 
            onClick={() => setActiveSegment('vlan88')}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              activeSegment === 'vlan88' 
                ? 'bg-red-950/40 border-red-500 shadow-lg shadow-red-950/50' 
                : 'bg-slate-950/80 border-slate-800 hover:border-red-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-950 text-red-300 border border-red-800">
                VLAN 88
              </span>
              <span className="text-[10px] text-slate-400 font-mono">192.168.88.0/24</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Video className="w-4 h-4 text-red-400" />
              <h4 className="font-bold text-sm text-white">CFTV / Câmeras IP</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Câmeras de segurança e gravação NVR em canal isolado para não sobrecarregar a rede.
            </p>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Banda:</span>
              <span className="text-red-400 font-bold">Canal Exclusivo</span>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Callout based on Selected Mode & Segment */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-blue-900/30 border border-blue-700/40 text-blue-400 shrink-0 mt-0.5">
            <Info className="w-4 h-4" />
          </div>
          <div className="text-xs text-slate-300 space-y-1">
            <p className="font-bold text-white">
              {simulationMode === 'guest_isolation' && 'Regra de Firewall em Execução: Isolamento de Clientes (VLAN 172 -> VLAN 192 = DROP)'}
              {simulationMode === 'cctv_isolation' && 'Regra de Tráfego: CFTV dedicado (VLAN 88 sem poluição de broadcast na VLAN ADM)'}
              {simulationMode === 'normal' && 'Topologia Centralizada: Switch TP-Link Omada SG3428 + EdgeRouter X com roteamento Inter-VLAN controlado'}
            </p>
            <p className="text-slate-400 leading-relaxed">
              {simulationMode === 'guest_isolation' && 'Mesmo que um dispositivo conectado no Wi-Fi de visitantes tente realizar varreduras de porta (Nmap/IP Scanner) ou injetar códigos, as regras stateful configuradas pela TL Soluções descartam todos os pacotes direcionados à sub-rede corporativa.'}
              {simulationMode === 'cctv_isolation' && 'Imagens em 4K e FullHD geram centenas de megabytes por segundo. Ao isolar na VLAN 88, os computadores dos funcionários continuam abrindo planilhas, sistemas e e-mails com velocidade instantânea.'}
              {simulationMode === 'normal' && 'Nossa equipe projeta a topologia exata para a necessidade da sua empresa, garantindo expansão futura, estabilidade e suporte técnico ágil.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

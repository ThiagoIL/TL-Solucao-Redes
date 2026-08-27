import React, { useState, useEffect } from 'react';
import { Activity, Shield, Wifi, Server, CheckCircle, RefreshCw, Filter, ExternalLink } from 'lucide-react';

export const EdgeRouterDashboardVisual: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ethernet' | 'vlan' | 'pppoe'>('all');
  const [selectedVlan, setSelectedVlan] = useState<string | null>('eth3.172');
  const [txRate, setTxRate] = useState<number>(42.74);
  const [rxRate, setRxRate] = useState<number>(93.43);

  // Small live simulation of rates
  useEffect(() => {
    const interval = setInterval(() => {
      setTxRate(prev => +(Math.max(15, Math.min(85, prev + (Math.random() * 4 - 2)))).toFixed(2));
      setRxRate(prev => +(Math.max(40, Math.min(120, prev + (Math.random() * 6 - 3)))).toFixed(2));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const interfaces = [
    {
      name: 'eth0',
      type: 'ethernet',
      ip: '192.168.0.254',
      mtu: 1500,
      tx: '1.82 Mbps',
      rx: '92.78 Mbps',
      status: 'Connected',
      desc: 'WAN Principal (Fibra Óptica)',
      category: 'ethernet',
      isVlan: false
    },
    {
      name: 'eth1',
      type: 'ethernet',
      ip: '-',
      mtu: 1500,
      tx: '0 bps',
      rx: '0 bps',
      status: 'Disconnected',
      desc: 'WAN Backup / Failover (Reserva)',
      category: 'ethernet',
      isVlan: false
    },
    {
      name: 'eth2',
      type: 'ethernet',
      ip: '-',
      mtu: 1500,
      tx: '0 bps',
      rx: '0 bps',
      status: 'Disconnected',
      desc: 'Link Direto DMZ',
      category: 'ethernet',
      isVlan: false
    },
    {
      name: 'eth3',
      type: 'ethernet',
      ip: '-',
      mtu: 1500,
      tx: `${txRate} Mbps`,
      rx: `${rxRate} Mbps`,
      status: 'Connected',
      desc: 'Trunk LACP Switch Principal (Omada SG3428)',
      category: 'ethernet',
      isVlan: false
    },
    {
      name: 'eth3.88',
      type: 'vlan',
      ip: '192.168.88.1/24',
      mtu: 1500,
      tx: '0 bps',
      rx: '0 bps',
      status: 'Connected',
      desc: 'VLAN88-CCTV (Câmeras IP e Gravação NVR)',
      category: 'vlan',
      isVlan: true,
      color: 'border-l-4 border-l-red-500'
    },
    {
      name: 'eth3.100',
      type: 'vlan',
      ip: '10.100.100.1/22',
      mtu: 1500,
      tx: '167.40 Kbps',
      rx: '568.74 Kbps',
      status: 'Connected',
      desc: 'VLAN100-WIFI-ADM (Diretoria & Equipe)',
      category: 'vlan',
      isVlan: true,
      color: 'border-l-4 border-l-blue-500'
    },
    {
      name: 'eth3.172',
      type: 'vlan',
      ip: '172.16.0.1/22',
      mtu: 1500,
      tx: '1.20 Mbps',
      rx: '25.22 Kbps',
      status: 'Connected',
      desc: 'VLAN172-WIFI-VISITANTES (Hotspot Isolado)',
      category: 'vlan',
      isVlan: true,
      color: 'border-l-4 border-l-amber-500'
    },
    {
      name: 'eth3.192',
      type: 'vlan',
      ip: '192.168.1.1/22',
      mtu: 1500,
      tx: '91.82 Mbps',
      rx: '1.08 Mbps',
      status: 'Connected',
      desc: 'VLAN192-ADM (Servidores & Desktops)',
      category: 'vlan',
      isVlan: true,
      color: 'border-l-4 border-l-emerald-500'
    },
    {
      name: 'eth4',
      type: 'ethernet',
      ip: '-',
      mtu: 1500,
      tx: '0 bps',
      rx: '0 bps',
      status: 'Disconnected',
      desc: 'Gerenciamento OOB',
      category: 'ethernet',
      isVlan: false
    },
    {
      name: 'pppoe0',
      type: 'pppoe',
      ip: '177.37.166.61/32',
      mtu: 1492,
      tx: '1.63 Mbps',
      rx: '92.24 Mbps',
      status: 'Connected',
      desc: 'Conexão PPPoE Autenticada',
      category: 'pppoe',
      isVlan: false
    }
  ];

  const filteredInterfaces = interfaces.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'ethernet') return item.type === 'ethernet';
    if (filter === 'vlan') return item.type === 'vlan';
    if (filter === 'pppoe') return item.type === 'pppoe';
    return true;
  });

  return (
    <div className="w-full bg-[#161c24] border border-slate-700/80 rounded-xl overflow-hidden shadow-2xl text-slate-200">
      {/* EdgeOS Top Bar */}
      <div className="bg-[#0f141a] px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center space-x-3">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded bg-cyan-500 flex items-center justify-center font-bold text-[10px] text-slate-950">U</span>
            <span className="font-bold text-white tracking-wide">EdgeRouter X</span>
          </div>
          <span className="text-slate-400 font-mono text-[11px]">EdgeRouter-X-5-Port 3.0.1</span>
        </div>

        {/* System Stats in real time */}
        <div className="flex items-center gap-4 text-[11px] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">CPU</span>
            <span className="text-cyan-400 font-bold">27%</span>
            <div className="w-12 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-400 rounded-full" style={{ width: '27%' }}></div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">RAM</span>
            <span className="text-cyan-400 font-bold">52%</span>
            <div className="w-12 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-400 rounded-full" style={{ width: '52%' }}></div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 led-blink"></span>
            Up to date
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Top Metric Strip: Uptime & Active Services */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#0c1015] p-3 rounded-lg border border-slate-800 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block">Uptime</span>
            <span className="font-mono text-white font-semibold">1 semana, 3 dias, 2 horas</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">VLANs Ativas</span>
            <span className="font-mono text-cyan-400 font-semibold">4 Sub-redes Isoladas</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Servidores DHCP</span>
            <span className="font-mono text-emerald-400 font-semibold">4 Pools Operantes</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Firewall Rules</span>
            <span className="font-mono text-amber-400 font-semibold">9 Regras de Proteção</span>
          </div>
        </div>

        {/* Live Traffic Graph Simulation (Tx Rate & Rx Rate) */}
        <div className="bg-[#0f141a] p-3.5 rounded-lg border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              Taxa de Transferência em Tempo Real (eth3 Trunk + VLANs)
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="flex items-center gap-1 text-cyan-400">
                <span className="w-2 h-2 rounded bg-cyan-400"></span> Tx: {txRate} Mbps
              </span>
              <span className="flex items-center gap-1 text-blue-400">
                <span className="w-2 h-2 rounded bg-blue-500"></span> Rx: {rxRate} Mbps
              </span>
            </div>
          </div>

          {/* Bar histogram simulation */}
          <div className="h-16 flex items-end gap-1 pt-2 border-b border-slate-800">
            {[45, 52, 38, 65, 80, 42, 58, 90, 75, 60, 48, 85, 92, 70, 64, 88, 76, 54, 68, 82, 95, 78, 62, 90].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                <div 
                  className="w-full bg-blue-500/80 rounded-t-xs hover:bg-cyan-400 transition-all" 
                  style={{ height: `${val}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1">
            <span>Últimos 30 minutos</span>
            <span>Tráfego balanceado sem gargalos de CPU</span>
            <span>Agora</span>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-xs">
            {(['all', 'ethernet', 'vlan', 'pppoe'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
                  filter === tab
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'Todas (10)' : tab === 'ethernet' ? 'Ethernet (5)' : tab === 'vlan' ? 'VLAN (4)' : 'PPPoE (1)'}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Configuração validada pela TL Soluções
          </span>
        </div>

        {/* Interfaces Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#0c1015] text-slate-400 text-[10px] uppercase border-b border-slate-800">
              <tr>
                <th className="py-2 px-3">Interface</th>
                <th className="py-2 px-3">Descrição & Finalidade</th>
                <th className="py-2 px-3">Tipo</th>
                <th className="py-2 px-3">Endereço IP / Sub-rede</th>
                <th className="py-2 px-3">Tx</th>
                <th className="py-2 px-3">Rx</th>
                <th className="py-2 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-[#0f141a]">
              {filteredInterfaces.map((iface) => (
                <tr 
                  key={iface.name} 
                  onClick={() => iface.isVlan && setSelectedVlan(iface.name)}
                  className={`hover:bg-slate-800/40 transition-colors cursor-pointer ${
                    selectedVlan === iface.name ? 'bg-cyan-950/30' : ''
                  }`}
                >
                  <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                    {iface.isVlan && (
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    )}
                    {iface.name}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans text-xs">
                    {iface.desc}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                      iface.type === 'vlan' 
                        ? 'bg-amber-950 text-amber-300 border border-amber-800' 
                        : iface.type === 'pppoe'
                          ? 'bg-purple-950 text-purple-300 border border-purple-800'
                          : 'bg-slate-800 text-slate-300'
                    }`}>
                      {iface.type}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-cyan-300 font-mono">
                    {iface.ip}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300">{iface.tx}</td>
                  <td className="py-2.5 px-3 text-slate-300">{iface.rx}</td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] ${
                      iface.status === 'Connected'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${iface.status === 'Connected' ? 'bg-emerald-400' : 'bg-slate-600'}`}></span>
                      {iface.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected VLAN Explanation Card */}
        {selectedVlan && (
          <div className="bg-slate-900/90 border border-cyan-500/40 rounded-lg p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white">
                  {selectedVlan === 'eth3.172' ? 'VLAN 172: Wi-Fi Visitantes (Totalmente Isolada)' : 
                   selectedVlan === 'eth3.88' ? 'VLAN 88: CFTV & Câmeras de Segurança' :
                   selectedVlan === 'eth3.100' ? 'VLAN 100: Wi-Fi Administrativo com Alta Prioridade' :
                   'VLAN 192: Rede Administrativa & Servidores'}
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {selectedVlan === 'eth3.172' 
                  ? 'Os usuários desta rede têm acesso liberado à Internet mas são estritamente proibidos pelas regras de firewall de acessar os IPs da VLAN 192 (servidores e arquivos) e da VLAN 88 (gravações de CFTV).'
                  : selectedVlan === 'eth3.88'
                  ? 'O fluxo contínuo de vídeo das câmeras roda exclusivamente nesta VLAN, garantindo que o tráfego pesado de gravação não gere travamentos ou lentidão nos computadores da recepção e do financeiro.'
                  : 'Sub-rede com regras prioritárias de QoS, garantindo latência mínima para sistemas em nuvem, ERPs e chamadas de vídeo.'}
              </p>
            </div>
            <div className="shrink-0 bg-slate-950 px-3 py-2 rounded border border-slate-800 text-center font-mono">
              <span className="text-[10px] text-slate-400 block">Pool DHCP</span>
              <span className="text-cyan-400 font-bold text-xs">Ativo & Seguro</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="bg-[#0f141a] px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span>© EdgeOS Ubiquiti Networks • Customizado & Otimizado por TL Soluções</span>
        <span className="text-emerald-400 flex items-center gap-1 font-mono">
          <CheckCircle className="w-3.5 h-3.5" /> 100% Protegido contra Invasões
        </span>
      </div>
    </div>
  );
};

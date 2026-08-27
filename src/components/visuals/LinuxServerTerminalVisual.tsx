import React, { useState } from 'react';
import { Terminal, Server, Play, CheckCircle2, Shield, Activity, HardDrive } from 'lucide-react';

export const LinuxServerTerminalVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'top' | 'systemctl' | 'samba' | 'omada'>('top');

  return (
    <div className="w-full bg-[#0d1117] border border-slate-700/80 rounded-xl overflow-hidden shadow-2xl font-mono text-slate-200">
      {/* Terminal Title Bar */}
      <div className="bg-[#161b22] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="text-xs text-slate-400 font-sans ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            server@ub-server-pmp: ~ (Ubuntu Server LTS)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-sans font-semibold">
            ● Uptime: 8 dias, 19:06
          </span>
        </div>
      </div>

      {/* Interactive Command Tabs */}
      <div className="bg-[#0f141c] px-4 py-2 border-b border-slate-800/80 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('top')}
            className={`px-3 py-1 rounded text-[11px] font-sans font-medium transition-all ${
              activeTab === 'top' 
                ? 'bg-blue-600 text-white font-semibold' 
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            $ top (CPU & Memória)
          </button>
          <button
            onClick={() => setActiveTab('systemctl')}
            className={`px-3 py-1 rounded text-[11px] font-sans font-medium transition-all ${
              activeTab === 'systemctl' 
                ? 'bg-blue-600 text-white font-semibold' 
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            $ systemctl list-units
          </button>
          <button
            onClick={() => setActiveTab('omada')}
            className={`px-3 py-1 rounded text-[11px] font-sans font-medium transition-all ${
              activeTab === 'omada' 
                ? 'bg-blue-600 text-white font-semibold' 
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            $ omada-controller (jsvc)
          </button>
          <button
            onClick={() => setActiveTab('samba')}
            className={`px-3 py-1 rounded text-[11px] font-sans font-medium transition-all ${
              activeTab === 'samba' 
                ? 'bg-blue-600 text-white font-semibold' 
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            $ smbd (Arquivos Samba)
          </button>
        </div>
        <span className="text-[10px] text-slate-500 font-sans">
          Clique nas abas para inspecionar
        </span>
      </div>

      {/* Terminal View Body */}
      <div className="p-4 sm:p-5 text-[11px] sm:text-xs leading-relaxed overflow-x-auto min-h-[300px]">
        {activeTab === 'top' && (
          <div className="space-y-3">
            <div className="text-emerald-400 font-bold">
              server@ub-server-pmp:~$ <span className="text-white">top</span>
            </div>
            
            {/* Top header stats */}
            <div className="space-y-0.5 text-slate-300 bg-slate-950/60 p-2.5 rounded border border-slate-800">
              <div className="flex justify-between flex-wrap">
                <span>top - 11:00:49 up 8 days, 19:06, 1 user, <span className="text-cyan-300 font-bold">load average: 1.44, 1.25, 1.31</span></span>
              </div>
              <div>Tasks: <span className="text-white font-bold">214 total</span>, 1 running, 213 sleeping, 0 stopped, 0 zombie</div>
              <div>%Cpu(s): <span className="text-cyan-400">2.2 us</span>, 1.5 sy, 0.0 ni, <span className="text-emerald-400 font-bold">85.0 id</span>, 11.2 wa, 0.0 hi, 0.1 si, 0.0 st</div>
              <div>MiB Mem : <span className="text-white">7633.7 total</span>, 228.8 free, <span className="text-amber-400">3148.9 used</span>, <span className="text-emerald-400">4567.9 buff/cache</span></div>
              <div>MiB Swap: <span className="text-white">4096.0 total</span>, 3083.8 free, 1012.2 used. <span className="text-cyan-400 font-bold">4484.8 avail Mem</span></div>
            </div>

            {/* Process List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-800/80 text-slate-300 text-[10px]">
                  <tr>
                    <th className="py-1 px-2">PID</th>
                    <th className="py-1 px-2">USER</th>
                    <th className="py-1 px-2">PR</th>
                    <th className="py-1 px-2">NI</th>
                    <th className="py-1 px-2">VIRT</th>
                    <th className="py-1 px-2">RES</th>
                    <th className="py-1 px-2">%CPU</th>
                    <th className="py-1 px-2">%MEM</th>
                    <th className="py-1 px-2">TIME+</th>
                    <th className="py-1 px-2">COMMAND</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 text-slate-300 text-[11px]">
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 text-cyan-400">3432</td>
                    <td className="py-1 px-2">root</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">3202728</td>
                    <td className="py-1 px-2">234460</td>
                    <td className="py-1 px-2 text-cyan-400 font-bold">5.6</td>
                    <td className="py-1 px-2">3.0</td>
                    <td className="py-1 px-2">14:09</td>
                    <td className="py-1 px-2 font-bold text-white">dockerd (Docker Daemon)</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 text-cyan-400">3461</td>
                    <td className="py-1 px-2">root</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">2530940</td>
                    <td className="py-1 px-2">84560</td>
                    <td className="py-1 px-2 text-cyan-400 font-bold">5.0</td>
                    <td className="py-1 px-2">1.1</td>
                    <td className="py-1 px-2">9:40</td>
                    <td className="py-1 px-2 font-bold text-white">containerd</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40 bg-blue-950/20">
                    <td className="py-1 px-2 text-cyan-400">3890084</td>
                    <td className="py-1 px-2 text-amber-300 font-bold">omada</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">6146904</td>
                    <td className="py-1 px-2">1.6g</td>
                    <td className="py-1 px-2 text-cyan-400">0.7</td>
                    <td className="py-1 px-2 text-amber-300 font-bold">21.5</td>
                    <td className="py-1 px-2">6:32.57</td>
                    <td className="py-1 px-2 text-cyan-300 font-bold">jsvc (Omada Controller Core)</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 text-cyan-400">3885949</td>
                    <td className="py-1 px-2 text-amber-300">mongodb</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">560324</td>
                    <td className="py-1 px-2">155680</td>
                    <td className="py-1 px-2">0.7</td>
                    <td className="py-1 px-2">2.0</td>
                    <td className="py-1 px-2">2:01.38</td>
                    <td className="py-1 px-2 text-slate-200">mongod (Banco Omada)</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 text-cyan-400">4718</td>
                    <td className="py-1 px-2">dnsmasq</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">2259392</td>
                    <td className="py-1 px-2">6220</td>
                    <td className="py-1 px-2">0.3</td>
                    <td className="py-1 px-2">0.1</td>
                    <td className="py-1 px-2">55:30.61</td>
                    <td className="py-1 px-2 text-slate-200">mysqld (Database)</td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 text-cyan-400">4146808</td>
                    <td className="py-1 px-2">server</td>
                    <td className="py-1 px-2">20</td>
                    <td className="py-1 px-2">0</td>
                    <td className="py-1 px-2">15156</td>
                    <td className="py-1 px-2">7288</td>
                    <td className="py-1 px-2">0.3</td>
                    <td className="py-1 px-2">0.1</td>
                    <td className="py-1 px-2">0:00.09</td>
                    <td className="py-1 px-2 text-emerald-400">sshd (Sessão Segura TL)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'systemctl' && (
          <div className="space-y-2">
            <div className="text-emerald-400 font-bold">
              server@ub-server-pmp:~$ <span className="text-white">systemctl list-units --type=service --state=running</span>
            </div>
            <div className="border border-slate-800 rounded bg-slate-950 p-2 text-[11px] space-y-1 text-slate-300">
              <div className="flex items-center justify-between text-slate-400 pb-1 border-b border-slate-800 text-[10px]">
                <span>UNIT</span>
                <span>LOAD / ACTIVE / SUB / DESCRIÇÃO</span>
              </div>
              {[
                { name: 'apache2.service', status: 'active (running)', desc: 'Servidor Web e Painéis Internos' },
                { name: 'docker.service', status: 'active (running)', desc: 'Docker Application Container Engine' },
                { name: 'containerd.service', status: 'active (running)', desc: 'Container Runtime Daemon' },
                { name: 'smbd.service', status: 'active (running)', desc: 'Samba SMB/CIFS File Server Corporativo' },
                { name: 'nmbd.service', status: 'active (running)', desc: 'Samba NetBIOS Name Server' },
                { name: 'ssh.service', status: 'active (running)', desc: 'OpenSSH Server Criptografado' },
                { name: 'mongod.service', status: 'active (running)', desc: 'Banco de Dados MongoDB da Rede' },
                { name: 'cron.service', status: 'active (running)', desc: 'Rotinas Automáticas de Backup Noturno' }
              ].map(svc => (
                <div key={svc.name} className="flex items-center justify-between py-1 border-b border-slate-900 last:border-0 hover:bg-slate-900/60 px-1 rounded">
                  <span className="text-cyan-400 font-bold">{svc.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 text-[10px] bg-emerald-950/80 px-1.5 py-0.2 rounded border border-emerald-800">
                      ● {svc.status}
                    </span>
                    <span className="text-slate-400 text-[10px] hidden sm:inline font-sans">{svc.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'omada' && (
          <div className="space-y-3">
            <div className="text-emerald-400 font-bold">
              server@ub-server-pmp:~$ <span className="text-white">curl -I https://localhost:8043/login</span>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
              <p className="text-cyan-400">HTTP/1.1 200 OK</p>
              <p>Server: TP-Link Omada Software Controller</p>
              <p>X-Frame-Options: SAMEORIGIN</p>
              <p>Content-Type: text/html;charset=UTF-8</p>
              <div className="pt-2 mt-2 border-t border-slate-800 text-slate-400 font-sans text-xs">
                <span className="text-emerald-400 font-semibold block mb-1">Status da Controladora Central:</span>
                • Gerenciando switches TP-Link Omada SG3428 e Access Points Wi-Fi em tempo real.<br />
                • Backup em nuvem ativado e sincronização contínua de configurações.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'samba' && (
          <div className="space-y-3">
            <div className="text-emerald-400 font-bold">
              server@ub-server-pmp:~$ <span className="text-white">smbstatus --shares</span>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
              <p className="text-slate-400">Service      pid     machine       Connected at</p>
              <p className="text-slate-400">-------------------------------------------------------</p>
              <p><span className="text-amber-300 font-bold">Financeiro</span>   41829   192.168.1.45  Thu Aug 27 10:14:02</p>
              <p><span className="text-amber-300 font-bold">Diretoria</span>    41830   192.168.1.12  Thu Aug 27 08:30:19</p>
              <p><span className="text-amber-300 font-bold">Backups_TI</span>   41831   192.168.1.80  Thu Aug 27 00:00:01</p>
              <div className="pt-2 mt-2 border-t border-slate-800 text-slate-400 font-sans text-xs">
                <span className="text-cyan-400 font-semibold">Configuração de Permissões:</span> Somente usuários autenticados da VLAN 192 (ADM) têm acesso aos compartilhamentos confidenciais.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Terminal Footer */}
      <div className="bg-[#161b22] px-4 py-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 font-sans">
        <span className="flex items-center gap-1.5">
          <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
          Servidor Linux Ubuntu Configurado & Monitorado por TL Soluções
        </span>
        <span className="text-emerald-400 font-mono text-[11px]">
          Desempenho Estável: 85% de CPU Livre
        </span>
      </div>
    </div>
  );
};

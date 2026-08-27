import React, { useState } from 'react';
import { Cpu, Power, Zap, CheckCircle2, Shield, Activity, RefreshCw } from 'lucide-react';

export const RackArmarioVisual: React.FC = () => {
  const [activePort, setActivePort] = useState<number | null>(7);
  const [isPowered, setIsPowered] = useState<boolean>(true);

  // 24 ports mock data
  const ports = Array.from({ length: 24 }, (_, i) => {
    const portNum = i + 1;
    const isConnected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 19, 21, 22, 24].includes(portNum);
    const isPoE = [1, 2, 3, 4, 11, 12, 13, 14].includes(portNum);
    const speed = portNum === 24 || portNum === 23 ? '1000M' : isConnected ? '1000M' : 'Down';
    const label = portNum <= 10 ? `RK-pk-${portNum}` : `PP02-C${portNum}`;
    const color = [1, 2, 3, 4].includes(portNum) ? 'red' : [5, 6, 7, 8, 9, 10].includes(portNum) ? 'yellow' : 'blue';
    return {
      num: portNum,
      connected: isConnected,
      poe: isPoE,
      speed,
      label,
      color,
      traffic: isConnected ? `${(Math.random() * 45 + 5).toFixed(1)} Mbps` : '0 Mbps'
    };
  });

  return (
    <div className="w-full bg-slate-900 border border-slate-700/70 rounded-xl overflow-hidden shadow-2xl">
      {/* Rack Header Plate */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-red-600 border border-red-400"></div>
          <span className="font-mono text-xs text-slate-400 tracking-wider">RACK 19" • ARMARIO-03 • CAT6 GIGABIT</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 led-blink"></span>
            ORGANIZAÇÃO PADRÃO TL
          </span>
          <button 
            onClick={() => setIsPowered(!isPowered)}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Alternar Energia do Switch"
          >
            <Power className={`w-3.5 h-3.5 ${isPowered ? 'text-emerald-400' : 'text-slate-500'}`} />
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4 bg-gradient-to-b from-slate-900 to-slate-950">
        {/* 1U: TP-Link Omada Managed Switch SG3428 */}
        <div className="bg-slate-950 border border-slate-700 rounded-lg p-3 relative shadow-inner">
          <div className="flex flex-wrap items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px]">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="text-cyan-400 font-bold text-xs tracking-tighter">tp-link</span>
                <span className="text-slate-400 text-xs">|</span>
                <span className="text-white font-semibold text-xs">Omāda</span>
              </div>
              <span className="text-slate-400 font-mono text-[10px]">SG3428 24-Port Gigabit L2+ Managed Switch</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                PWR <span className={`w-1.5 h-1.5 rounded-full ${isPowered ? 'bg-emerald-400 shadow-[0_0_6px_#22c55e]' : 'bg-red-900'}`}></span>
              </span>
              <span className="flex items-center gap-1">
                SYS <span className={`w-1.5 h-1.5 rounded-full ${isPowered ? 'bg-emerald-400 led-blink' : 'bg-slate-700'}`}></span>
              </span>
              <span className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300 text-[9px] border border-slate-700">PATRIMÔNIO: 002349</span>
            </div>
          </div>

          {/* Switch RJ45 Ports Matrix (24 ports in 2 rows of 12) */}
          <div className="grid grid-cols-12 gap-1 sm:gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
            {ports.map((port) => (
              <button
                key={port.num}
                onClick={() => setActivePort(port.num)}
                className={`relative flex flex-col items-center justify-center p-1 rounded transition-all ${
                  activePort === port.num 
                    ? 'bg-blue-600/30 border border-blue-400 scale-105 z-10' 
                    : 'bg-slate-950 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {/* Link LED */}
                <div className="flex items-center gap-0.5 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    isPowered && port.connected ? (port.num % 2 === 0 ? 'bg-emerald-400 led-blink' : 'bg-emerald-400') : 'bg-slate-800'
                  }`} />
                  {port.poe && isPowered && (
                    <div className="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_3px_#f59e0b]" />
                  )}
                </div>
                {/* Port Jack visual */}
                <div className="w-full h-3 sm:h-4 bg-slate-900 rounded-sm border border-slate-700 flex items-center justify-center">
                  <div className={`w-3 sm:w-4 h-1.5 rounded-xs ${
                    port.connected 
                      ? port.color === 'red' 
                        ? 'bg-red-500' 
                        : port.color === 'yellow' 
                          ? 'bg-amber-400' 
                          : 'bg-blue-500'
                      : 'bg-slate-800'
                  }`} />
                </div>
                <span className="text-[8px] font-mono text-slate-400 mt-0.5">{port.num}</span>
              </button>
            ))}
          </div>

          {/* SFP 1G/10G Uplink Slots */}
          <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400">
              <span>SFP GIGABIT FIBRA:</span>
              <div className="flex gap-1">
                <span className="px-1.5 py-0.5 bg-slate-900 border border-emerald-700/60 text-emerald-400 rounded text-[8px] flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-400"></span> 25-SFP (BACKBONE)
                </span>
                <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-500 rounded text-[8px]">
                  26-SFP (RESERVA)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 1U: Horizontal Cable Organizer & Guide Bar */}
        <div className="bg-slate-950 border border-slate-800 rounded p-2 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <span className="w-2 h-5 bg-slate-800 rounded"></span>
              <span className="w-2 h-5 bg-slate-800 rounded"></span>
              <span className="w-2 h-5 bg-slate-800 rounded"></span>
            </div>
            <span className="text-[10px] text-slate-500">GUIA DE CABOS HORIZONTAL 1U • PASSAGEM FRONTAL PROTEGIDA</span>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold">CABOS CAT6 HOMOLOGADOS</span>
        </div>

        {/* 1U: Patch Panel 24 Portas CAT6 (PP02 / PP01) */}
        <div className="bg-slate-950 border border-slate-700 rounded-lg p-3 shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-red-950 text-red-400 border border-red-800 text-[10px] font-mono font-bold rounded">
                CAT 6
              </span>
              <span className="text-xs font-mono font-semibold text-slate-200">PATCH PANEL 24 PORTAS • PP02</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> 100% TESTADO & IDENTIFICADO
              </span>
            </div>
          </div>

          {/* Patch Panel Keystone Ports with real label tags as in user photo */}
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 bg-slate-900 p-2 rounded border border-slate-800">
            {ports.map((port) => (
              <div 
                key={`patch-${port.num}`}
                className="bg-slate-950 border border-slate-800 rounded p-1 flex flex-col items-center justify-center text-center"
              >
                <div className="w-full h-2.5 bg-slate-800 rounded-xs mb-1 flex items-center justify-center">
                  <div className={`w-1.5 h-1.5 rounded-full ${port.connected ? 'bg-emerald-500' : 'bg-slate-700'}`}></div>
                </div>
                <span className="text-[8px] font-mono text-slate-400">P{port.num.toString().padStart(2, '0')}</span>
                <span className="text-[7px] font-mono text-amber-300 bg-amber-950/60 px-0.5 rounded mt-0.5 truncate max-w-full">
                  {port.num <= 10 ? `RK-${port.num}` : `${port.num}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Port Inspector Detail */}
        {activePort && (
          <div className="bg-slate-950/90 border border-blue-500/40 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-mono font-bold">
                #{activePort}
              </div>
              <div>
                <p className="font-semibold text-white flex items-center gap-2">
                  Porta {activePort}: {ports[activePort - 1].label}
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {ports[activePort - 1].connected ? 'Conectada (Link Ativo)' : 'Disponível / Reserva'}
                  </span>
                </p>
                <p className="text-[11px] text-slate-400 font-mono">
                  Tráfego Atual: <span className="text-cyan-300">{ports[activePort - 1].traffic}</span> • Velocidade: {ports[activePort - 1].speed} • Patch Cord: CAT6 Blindado
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">VLAN Vinculada:</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                {activePort <= 4 ? 'VLAN 88 (CFTV)' : activePort <= 10 ? 'VLAN 100 (WIFI-ADM)' : 'VLAN 192 (ADM)'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Rack Footer Highlights */}
      <div className="bg-slate-950 px-4 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-slate-300">
            <Shield className="w-3.5 h-3.5 text-blue-400" /> Aterramento & Proteção contra Surtos
          </span>
          <span className="flex items-center gap-1 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" /> Numeração e Etiquetas de Alta Durabilidade
          </span>
        </div>
        <span className="text-[11px] text-cyan-400 font-mono">Padrão TL Soluções em Redes</span>
      </div>
    </div>
  );
};

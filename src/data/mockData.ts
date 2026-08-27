import { ServiceItem, ProjectCase, FaqItem, TestimonialItem } from '../types';

export const COMPANY_INFO = {
  name: 'TL Soluções em Redes',
  founder: 'Thiago Inácio',
  email: 'thiagoinaciog3@gmail.com',
  phone: '(11) 99999-9999', // standard placeholder for UI, direct whatsapp link works
  whatsappNumber: '5511999999999',
  slogan: 'Conectividade de Alta Performance, Suporte Especializado e Atendimento Ágil',
  availability: 'Atendimento Rápido e Plantão para Emergências',
  regions: 'São Paulo, Grande SP, Interior e Litoral',
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'cabeamento-estruturado',
    title: 'Cabeamento Estruturado',
    iconName: 'Network',
    category: 'Infraestrutura Física',
    badge: 'CAT6 / CAT6A / Óptico',
    shortDesc: 'Instalação, conectorização, identificação e certificação de pontos de rede de alta velocidade.',
    fullDesc: 'Executamos projetos completos de cabeamento estruturado seguindo rigorosamente as normas EIA/TIA 568. Garantimos organização impecável, cabos identificados numericamente em ambas as pontas e máxima velocidade de transmissão sem interferências eletromagnéticas.',
    benefits: [
      'Identificação de cada ponto de rede de ponta a ponta',
      'Certificação de continuidade e atenuação de sinal',
      'Eliminação total de lentidões e oscilações físicas',
      'Layout limpo com canaletas, eletrocalhas e patch panels'
    ],
    specs: ['Categorias CAT5e, CAT6 e CAT6A', 'Conectorização T568A / T568B', 'Patch Cords sob medida', 'Passagem em leitos e forros']
  },
  {
    id: 'organizacao-racks',
    title: 'Organização e Montagem de Racks',
    iconName: 'Server',
    category: 'Infraestrutura de TI',
    badge: 'Racks & Patch Panels',
    shortDesc: 'Montagem de armários de parede e piso, patch panels, organizadores e fixação profissional.',
    fullDesc: 'Transformamos armários desorganizados (efeito "ninho de cabos") em racks de padrão industrial com identificação precisa, guias de cabos frontais, distribuição de energia e ventilação adequada para preservar os equipamentos de rede.',
    benefits: [
      'Facilidade imediata para manutenções e novas adições',
      'Melhor circulação de ar e aumento da vida útil dos switches',
      'Identificação visual clara (PP01, PP02, Armário 01, 02, 03)',
      'Fixação reforçada com ferramentas pneumáticas e elétricas'
    ],
    specs: ['Racks 6U, 9U, 12U até 44U', 'Patch Panels 24/48 portas CAT6', 'Organizadores Horizontais 1U/2U', 'Réguas PDU de Energia']
  },
  {
    id: 'configuracao-switches',
    title: 'Configuração de Switches Gerenciáveis',
    iconName: 'Cpu',
    category: 'L2+ / L3 Switching',
    badge: 'Omada, Cisco, Mikrotik',
    shortDesc: 'Configuração de switches L2+/L3, agregação de links (LACP), QoS e controle de portas.',
    fullDesc: 'Configuração avançada de switches de marcas líderes como TP-Link Omada (ex: SG3428), Ubiquiti, Mikrotik e Cisco. Otimizamos a largura de banda, criamos loops protection (STP/RSTP) e garantimos redundância física.',
    benefits: [
      'Maior vazão de dados entre setores da empresa',
      'Prevenção contra loops de rede e tempestades de broadcast',
      'Priorização de tráfego crítico (VoIP, CFTV e ERP)',
      'Gerenciamento centralizado em nuvem ou controladora local'
    ],
    specs: ['Port Isolation & Port Security', 'Link Aggregation (LACP)', 'QoS / CoS Prioritário', 'STP / RSTP / MSTP']
  },
  {
    id: 'criacao-vlans',
    title: 'Criação e Segmentação de VLANs',
    iconName: 'ShieldCheck',
    category: 'Segurança Lógica',
    badge: 'Isolamento Total',
    shortDesc: 'Segmentação de rede para separar CFTV, financeiro, Wi-Fi administrativo e visitantes.',
    fullDesc: 'A segmentação por VLANs impede que dispositivos não autorizados ou câmeras de segurança tenham acesso a servidores e computadores administrativos. Criamos sub-redes independentes com regras de tráfego personalizadas.',
    benefits: [
      'Isolamento estrito: Visitantes não acessam dados da empresa',
      'Câmeras CFTV segregadas para não saturar a rede de computadores',
      'Contenção de malwares e ataques em sub-redes isoladas',
      'Políticas de firewall dedicadas por setor'
    ],
    specs: ['VLAN 88 (CFTV/CCTV)', 'VLAN 100 (Wi-Fi Corporativo)', 'VLAN 172 (Wi-Fi Visitantes)', 'VLAN 192 (ADM/Servidores)']
  },
  {
    id: 'configuracao-servidores',
    title: 'Configuração de Servidores Linux & Windows',
    iconName: 'Terminal',
    category: 'Sistemas & Controladoras',
    badge: 'Ubuntu Server / Docker',
    shortDesc: 'Servidores de arquivos Samba, Omada Controller, Docker, Apache/Nginx, SSH seguro e backups.',
    fullDesc: 'Instalação e endurecimento (hardening) de servidores dedicados baseados em Linux (Ubuntu Server/Debian) e Windows Server. Gerenciamento de serviços via systemctl, controle de permissões, compartilhamento corporativo e controladoras de rede.',
    benefits: [
      'Servidor de arquivos com controle rígido de acesso por usuário',
      'Controladora Omada/UniFi rodando em alta disponibilidade',
      'Containers Docker para serviços isolados e escaláveis',
      'Acesso SSH seguro com chaves criptográficas'
    ],
    specs: ['Ubuntu Server 22.04/24.04 LTS', 'Docker & Docker Compose', 'Samba (smbd) File Server', 'Monitoramento com top e htop']
  },
  {
    id: 'seguranca-firewall',
    title: 'Segurança de Rede & Roteadores de Borda',
    iconName: 'Lock',
    category: 'Perímetro & Borda',
    badge: 'EdgeRouter / EdgeOS',
    shortDesc: 'Firewall com filtragem de pacotes, NAT, VPNs corporativas e balanceamento de links.',
    fullDesc: 'Implementação de roteadores de borda profissionais (EdgeRouter X, Mikrotik RouterOS, pfSense/OPNsense). Configuração de regras de firewall, redirecionamento NAT seguro, túneis VPN para filiais/home office e failover automático de internet.',
    benefits: [
      'Proteção contra invasões e varreduras externas',
      'VPN IPsec e WireGuard para home office seguro',
      'Failover de internet (se o Link 1 cai, o Link 2 assume)',
      'Controle rigoroso de portas abertas e regras de NAT'
    ],
    specs: ['EdgeOS / EdgeRouter-X', 'Regras de Firewall Stateful', 'WireGuard / OpenVPN / IPsec', 'PPPoE Client & Dual-WAN']
  },
  {
    id: 'wifi-visitantes',
    title: 'Redes Wi-Fi Corporativas & Visitantes',
    iconName: 'Wifi',
    category: 'Conectividade Sem Fio',
    badge: 'Hotspot Seguro & LGPD',
    shortDesc: 'Wi-Fi de alta densidade, roaming contínuo e rede de visitantes com isolamento e controle de banda.',
    fullDesc: 'Projetamos redes Wi-Fi com múltiplos Access Points gerenciados centralmente. Criamos redes para visitantes com limite de velocidade por dispositivo e isolamento absoluto dos servidores da sua empresa.',
    benefits: [
      'Visitantes navegam com alta velocidade sem comprometer o ERP',
      'Roaming rápido: o usuário anda pelo prédio sem a conexão cair',
      'Conformidade com a LGPD e termos de consentimento',
      'Limitação de consumo de banda por usuário'
    ],
    specs: ['Access Points Wi-Fi 6 Mesh', 'Captive Portal / Voucher', 'Isolamento de Clientes (Client Isolation)', 'Band Steering 2.4/5GHz']
  },
  {
    id: 'manutencao-preventiva',
    title: 'Manutenção Preventiva e Suporte Ágil',
    iconName: 'Wrench',
    category: 'Continuidade de Negócio',
    badge: 'SLA Rápido & Plantão',
    shortDesc: 'Auditorias periódicas, testes de throughput, relatórios técnicos e atendimento emergencial prioritário.',
    fullDesc: 'Contratos mensais de assessoria e visitas avulsas com atendimento ágil. Monitoramos o estado de carga dos servidores, tráfego de switches e integridade física para solucionar problemas antes que afetem sua operação.',
    benefits: [
      'Menos paradas não planejadas e perda de faturamento',
      'Tempo de resposta rápido em chamados críticos',
      'Relatórios transparentes de saúde da infraestrutura',
      'Atendimento remoto imediato e visitas in loco'
    ],
    specs: ['Monitoramento de Carga de CPU/RAM', 'Auditoria de Conexões e Cabos', 'Limpeza física de equipamentos', 'Backups de configurações']
  }
];

export const REAL_PROJECTS_GALLERY: ProjectCase[] = [
  {
    id: 'rack-armario-03',
    title: 'Montagem e Padronização de Armário de Rede Rack 03',
    category: 'racks',
    tag: 'Racks & Armários',
    description: 'Instalação física de switch gerenciável TP-Link Omada SG3428 de 24 portas Gigabit L2+, Patch Panel CAT6 (PP01/PP02) e organizador de cabos com etiquetagem individual.',
    clientContext: 'Ambiente corporativo com expansão de pontos de rede, necessitando de organização modular para evitar desconexões acidentais.',
    technicalDetails: [
      'Fixação no rack padrão 19" com parafusos de porca gaiola de precisão',
      'Conectorização de patch panel CAT6 (PP02) e conectorização de cabos de dados e PoE',
      'Etiquetagem de identificação em cada ramal (RK-pk, PP02, Armário-03)',
      'Organização de sobra de cabos traseira com abraçadeiras de velcro antichamas'
    ],
    deliverables: [
      '24 portas gigabit mapeadas e testadas',
      'Distribuição elétrica com régua de tomadas aterrada',
      'Patch cords curtos de 0.3m para eliminar nós e excesso de volume',
      'Documentação de portas entregue ao cliente'
    ],
    specs: [
      { label: 'Equipamento', value: 'TP-Link Omada SG3428 24P Gigabit' },
      { label: 'Patch Panel', value: '24 portas CAT6 PP02' },
      { label: 'Identificação', value: 'Tags numeradas e codificadas' },
      { label: 'Armário', value: 'Rack de parede Armário-03' }
    ],
    type: 'rack_setup',
    imageCaption: 'Armário 03: Switch Omada SG3428, Patch Panel CAT6 e organização de cabos.'
  },
  {
    id: 'edgerouter-vlans',
    title: 'Configuração de Roteador de Borda EdgeRouter X & Segmentação de VLANs',
    category: 'vlans',
    tag: 'VLANs & Segurança',
    description: 'Implementação de EdgeRouter X com sistema EdgeOS v3.0.1, criação de 4 VLANs lógicas isoladas e controle de tráfego em tempo real.',
    clientContext: 'Empresa necessitava separar o tráfego pesado de câmeras de segurança IP e a rede de Wi-Fi de clientes para não impactar o sistema de faturamento.',
    technicalDetails: [
      'VLAN 88 - CFTV: Sub-rede 192.168.88.1/24 isolada para tráfego de câmeras e NVR',
      'VLAN 100 - Wi-Fi ADM: Sub-rede 10.100.100.1/22 com alta prioridade para diretoria e gerência',
      'VLAN 172 - Wi-Fi Visitantes: Sub-rede 172.16.0.1/22 com isolamento de clientes e bloqueio à LAN interna',
      'VLAN 192 - ADM Local: Sub-rede 192.168.1.1/22 com MTU 1500 e DHCP dedicado',
      'Interface PPPoE com WAN redundante e regras de Firewall stateful'
    ],
    deliverables: [
      'Dashboard EdgeOS operacional com monitoramento de taxa Tx/Rx por interface',
      'Servidores DHCP independentes por VLAN (4 pools ativos)',
      'Regras de NAT e Firewall que bloqueiam cruzamento de pacotes entre VLANs',
      'Zero interferência de câmeras no sistema administrativo'
    ],
    specs: [
      { label: 'Roteador', value: 'Ubiquiti EdgeRouter X (EdgeOS v3.0.1)' },
      { label: 'VLANs Criadas', value: 'VLAN88, VLAN100, VLAN172, VLAN192' },
      { label: 'DHCP Servers', value: '4 servidores ativos independentes' },
      { label: 'Uptime', value: '1 semana, 3 dias com 0 quedas' }
    ],
    type: 'router_os',
    imageCaption: 'Dashboard EdgeOS: Interface gráfica de monitoramento de tráfego e sub-redes configuradas.'
  },
  {
    id: 'instalacao-switch-omada',
    title: 'Instalação Física e Conectorização de Switch Omada SG3428',
    category: 'switches',
    tag: 'Configurações de Switch',
    description: 'Instalação de switch L2+ gerenciável no rack, terminação de cabos de rede com numeração sequencial (11 a 24) e parafusamento profissional.',
    clientContext: 'Migração de switch não gerenciável para switch L2+ de alta capacidade para suportar mais de 30 novos pontos de rede.',
    technicalDetails: [
      'Crimpagem com conectores RJ45 CAT6 blindados',
      'Numeração de identificação adesiva em cada cabo de rede (11, 12, 13, 14, 15...)',
      'Montagem com parafusadeira Hanabi 21V de alto torque para fixação segura',
      'Organização de cabos por cores (azul para estações, vermelho para servidores/links, amarelo para APs)'
    ],
    deliverables: [
      'Switch fixado com alinhamento perfeito de 1U',
      'Cabos conectorizados e testados com testador de cabos digital',
      'Sem cabos esticados ou sob tensão mecânica',
      'Etiquetas de identificação em padrão industrial'
    ],
    specs: [
      { label: 'Equipamento', value: 'TP-Link Omada SG3428 24P L2+' },
      { label: 'Numeração', value: 'Cabos 11, 12, 13, 14, 15 sequenciais' },
      { label: 'Ferramentas', value: 'Parafusadeira Hanabi 21V Pro, crimpador CAT6' },
      { label: 'Codificação', value: 'Azul (Dados) / Vermelho (Uplink)' }
    ],
    type: 'switch_install',
    imageCaption: 'Montagem de switch TP-Link Omada com numeração manual e fixação precisa.'
  },
  {
    id: 'servidor-linux-omada',
    title: 'Configuração de Servidor Linux Ubuntu (ub-server-pmp)',
    category: 'servidores',
    tag: 'Servidores & Controladoras',
    description: 'Servidor Ubuntu Linux dedicado para hospedagem de controladora Omada, Docker, Samba File Server, Apache2 e monitoramento contínuo de serviços.',
    clientContext: 'Centralização de serviços de rede em um único servidor Linux de alta performance e baixo consumo de energia.',
    technicalDetails: [
      'Configuração de serviços systemctl: apache2, docker, containerd, mongodb, omada controller (jsvc)',
      'Compartilhamento de arquivos em rede com Samba (smbd/nmbd)',
      'Otimização de memória e carga de CPU (Load average estável em 1.44, 214 tasks)',
      'Ambiente Docker com containers isolados e MySQL/DNSMasq para serviços locais',
      'Acesso seguro via SSH (porta customizada e autenticação por chaves)'
    ],
    deliverables: [
      'Controladora Omada centralizando todos os switches e Access Points da empresa',
      'Servidor de arquivos corporativo rápido e com backup automatizado',
      'Monitoramento de integridade de processos em tempo real via terminal',
      'Sistema operando com 8 dias de uptime contínuo sem reinicializações'
    ],
    specs: [
      { label: 'SO', value: 'Ubuntu Server (ub-server-pmp)' },
      { label: 'Controladora', value: 'Omada Controller (jsvc / mongodb)' },
      { label: 'Serviços', value: 'Docker, Samba smbd, Apache2, SSH' },
      { label: 'Memória', value: '7.6GB RAM (3.1GB em uso, 4.5GB buffer/cache)' }
    ],
    type: 'server_terminal',
    imageCaption: 'Terminal Linux ub-server-pmp: systemctl e comando top com serviços ativos.'
  },
  {
    id: 'atendimento-campo-diagnostico',
    title: 'Atendimento em Campo e Configuração Direta em Rack',
    category: 'cabeamento',
    tag: 'Suporte On-Site',
    description: 'Técnico especializado da TL Soluções em campo realizando diagnóstico de portas, testes de link e parametrização com notebook console direto no armário elevado.',
    clientContext: 'Resolução ágil de instabilidade em ramais elevados com reconfiguração imediata de parâmetros de porta e VLANs no local.',
    technicalDetails: [
      'Acesso console via cabo serial/ethernet conectado diretamente ao switch',
      'Utilização de escada de segurança e equipamentos de proteção individual (EPI)',
      'Validação de throughput e testes de latência para cada porta conectada',
      'Ajuste fino de portas Trunk e portas Access em tempo real'
    ],
    deliverables: [
      'Diagnóstico concluído em menos de 45 minutos no local',
      'Restauração imediata da conectividade nos pontos corporativos afetados',
      'Sem necessidade de desmontar o rack ou paralisar o escritório',
      'Relatório técnico entregue ao gestor de TI'
    ],
    specs: [
      { label: 'Atendimento', value: 'Presencial / In Loco' },
      { label: 'Método', value: 'Console Direta + Software de Gerenciamento' },
      { label: 'Tempo de Resposta', value: 'Atendimento Ágil com Ferramental Completo' },
      { label: 'Infraestrutura', value: 'Armário de teto com eletrocalhas' }
    ],
    type: 'field_work',
    imageCaption: 'Técnico da TL Soluções realizando configuração de switch em armário de parede.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Carlos Eduardo Mendes',
    role: 'Diretor de Operações',
    company: 'Logística & Distribuição TransSul',
    text: 'A TL Soluções em Redes resolveu um problema crônico de lentidão na nossa expedição. O Thiago e a equipe organizaram nosso rack, criaram VLANs separando as câmeras dos computadores e o sistema nunca mais caiu. Atendimento extremamente rápido e técnico!',
    rating: 5,
    serviceType: 'Cabeamento & VLANs'
  },
  {
    id: 'test-2',
    name: 'Dra. Mariana Vasconcellos',
    role: 'Gestora Administrativa',
    company: 'Clínica Médica Integrada',
    text: 'Precisávamos de um Wi-Fi para os pacientes que fosse 100% isolado do nosso prontuário eletrônico. A TL configurou o roteador EdgeRouter com VLANs e portal de visitantes. Ficou perfeito, seguro e dentro da LGPD.',
    rating: 5,
    serviceType: 'Wi-Fi Visitantes & Segurança'
  },
  {
    id: 'test-3',
    name: 'Roberto Silveira',
    role: 'Sócio-Fundador',
    company: 'Coworking Hub Central',
    text: 'Nosso rack parecia um labirinto antes da TL Soluções intervir. Em um final de semana refizeram todo o cabeamento, identificaram cada ponta e subiram um servidor Linux com a controladora Omada. Profissionalismo de primeiro nível!',
    rating: 5,
    serviceType: 'Organização de Racks & Linux'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Qual é o tempo médio de resposta para chamados de emergência?',
    answer: 'Na TL Soluções em Redes priorizamos a agilidade máxima no atendimento. Para chamados emergenciais em empresas de São Paulo e região metropolitana, nosso tempo de resposta para suporte remoto é de até 15 minutos e para atendimento presencial de 1 a 3 horas dependendo da localização.',
    category: 'suporte'
  },
  {
    question: 'Por que a criação de VLANs é essencial para a minha empresa?',
    answer: 'As VLANs (Virtual Local Area Networks) criam divisões lógicas dentro do mesmo switch físico. Isso impede, por exemplo, que um cliente no Wi-Fi de visitantes ou uma câmera infectada por malware consiga "enxergar" ou invadir os servidores administrativos e financeiros da sua empresa.',
    category: 'servicos'
  },
  {
    question: 'Vocês realizam organização de racks que já estão montados e desorganizados?',
    answer: 'Sim! Somos especialistas em "Revitalização e Limpeza de Racks". Mapeamos todos os pontos existentes, identificamos cada cabo com etiquetas numéricas, instalamos patch panels e organizadores, e substituímos cabos compridos por patch cords curtos sob medida, sem interromper as operações do seu negócio.',
    category: 'servicos'
  },
  {
    question: 'Vocês trabalham com quais marcas de equipamentos de rede?',
    answer: 'Trabalhamos com os principais fabricantes do mercado corporativo, incluindo TP-Link Omada, Ubiquiti (UniFi e EdgeRouter), Mikrotik RouterOS, Cisco, Intelbras e servidores Linux (Ubuntu Server/Debian) ou Windows Server.',
    category: 'servicos'
  },
  {
    question: 'Como funciona a assessoria mensal de manutenção preventiva?',
    answer: 'Nosso contrato de assessoria preventiva inclui visitas periódicas, monitoramento de saúde de servidores e switches, auditoria de portas, backups de arquivos de configuração dos roteadores e prioridade máxima no SLA de atendimento presencial e remoto.',
    category: 'suporte'
  },
  {
    question: 'Como solicitar uma visita técnica ou orçamento?',
    answer: 'Você pode utilizar nosso simulador de orçamento nesta página ou clicar diretamente no botão do WhatsApp. Nós analisamos a sua necessidade e agendamos uma visita técnica no seu local para fazer o levantamento detalhado sem compromisso.',
    category: 'prazos'
  }
];

export type ProjectCategory = 'all' | 'racks' | 'switches' | 'vlans' | 'servidores' | 'cabeamento';

export interface ProjectCase {
  id: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  description: string;
  clientContext: string;
  technicalDetails: string[];
  deliverables: string[];
  specs: {
    label: string;
    value: string;
  }[];
  // Visual type and metadata
  type: 'rack_setup' | 'router_os' | 'server_terminal' | 'field_work' | 'switch_install';
  imageCaption: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  category: string;
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  specs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'servicos' | 'suporte' | 'prazos' | 'pagamento';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  serviceType: string;
}

export interface TopologyNode {
  id: string;
  name: string;
  type: 'gateway' | 'switch' | 'server' | 'vlan' | 'cctv' | 'wifi_adm' | 'wifi_guest' | 'workstation';
  ip: string;
  vlan?: string;
  status: 'online' | 'warning' | 'isolated';
}

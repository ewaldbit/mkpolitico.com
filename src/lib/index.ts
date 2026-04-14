export const ROUTE_PATHS = {
  HOME: '/'
} as const;

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Pain {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Bonus {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const PAINS: Pain[] = [
  {
    id: 'conflicts',
    title: 'Conflitos de Interesses',
    description: 'Planejamentos de campanhas enfrentam múltiplas opiniões e necessidades, gerando conflitos e falta de comunicação. Esses conflitos não resolvidos podem levar a uma desorganização total, onde decisões importantes são retardadas ou simplesmente não acontecem. Imagine a ruína financeira e organizacional que isso pode causar, desviando o foco da campanha e desperdiçando recursos valiosos.',
    icon: 'Users'
  },
  {
    id: 'overload',
    title: 'Sobrecarga de Tarefas',
    description: 'Assessores diretos são frequentemente sobrecarregados e têm dificuldades em se comunicar com a gerência. A sobrecarga não só reduz a eficiência, mas também aumenta o risco de erros críticos. Esses erros podem custar caro, tanto financeiramente quanto na imagem pública da campanha, colocando em risco todo o seu investimento.',
    icon: 'AlertTriangle'
  },
  {
    id: 'distribution',
    title: 'Distribuição Ineficiente',
    description: 'Gerentes de campanha lutam para distribuir agendas e tarefas de forma clara e eficaz. Sem uma distribuição eficiente, eventos e tarefas podem ser mal executados ou esquecidos, resultando em perda de oportunidades cruciais. A má gestão do tempo e dos recursos pode levar a uma campanha desorganizada, afastando eleitores e apoiadores importantes.',
    icon: 'Calendar'
  },
  {
    id: 'control',
    title: 'Falta de Controle Centralizado',
    description: 'Coordenadores de marketing, financeiro, político, administrativo e jurídico enfrentam dificuldades devido à falta de um sistema que centralize informações e recursos. A falta de controle centralizado significa que decisões são tomadas com base em informações incompletas ou desatualizadas. Isso pode resultar em má alocação de recursos, despesas desnecessárias e até mesmo problemas legais, ameaçando a viabilidade da campanha.',
    icon: 'Database'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'users',
    title: 'Cadastro de Usuários Franqueados',
    description: 'Tenha controle total sobre quem está participando da campanha. Todos os envolvidos, desde o conselho até os voluntários, podem ser cadastrados, garantindo que cada pessoa tenha suas responsabilidades e tarefas bem definidas.',
    icon: 'UserPlus'
  },
  {
    id: 'areas',
    title: 'Cadastro de Áreas do Organograma',
    description: 'Estruture sua campanha de maneira organizada e clara. Cada área, desde o marketing até a logística, pode ser detalhadamente cadastrada, facilitando a comunicação e a distribuição de tarefas.',
    icon: 'Network'
  },
  {
    id: 'planning',
    title: 'Cadastro de Planejamento',
    description: 'Crie um planejamento detalhado com metas e estratégias claras. Isso permite que todos na campanha saibam exatamente o que precisa ser feito e quando, evitando conflitos e garantindo que todos estejam na mesma página.',
    icon: 'Target'
  },
  {
    id: 'tasks',
    title: 'Cadastro de Tarefas por Área',
    description: 'Defina tarefas específicas para cada área do organograma. Isso ajuda a distribuir a carga de trabalho de maneira equilibrada e a monitorar o progresso de cada equipe, reduzindo a sobrecarga e aumentando a eficiência.',
    icon: 'CheckSquare'
  },
  {
    id: 'events',
    title: 'Cadastro de Eventos',
    description: 'Planeje eventos com antecedência, garantindo que todos os detalhes sejam cobertos. Desde comícios até reuniões menores, cada evento pode ser cadastrado com todas as informações necessárias, evitando surpresas de última hora.',
    icon: 'CalendarDays'
  },
  {
    id: 'materials',
    title: 'Cadastro de Recursos Materiais',
    description: 'Mantenha um inventário detalhado de todos os recursos materiais disponíveis. Isso evita desperdícios e garante que todos os materiais necessários estejam disponíveis quando e onde forem precisos.',
    icon: 'Package'
  },
  {
    id: 'distribution',
    title: 'Distribuição de Recursos por Demanda',
    description: 'Garanta que os recursos sejam distribuídos de acordo com as necessidades específicas de cada tarefa ou evento. Isso ajuda a evitar desperdícios e a maximizar a utilização dos recursos disponíveis.',
    icon: 'TruckIcon'
  },
  {
    id: 'team',
    title: 'Cadastro de Equipe',
    description: 'Tenha um registro detalhado de todos os membros da equipe, com suas respectivas funções e responsabilidades. Isso facilita a comunicação e a coordenação entre os diferentes membros da equipe.',
    icon: 'Users'
  },
  {
    id: 'meetings',
    title: 'Cadastro de Reuniões',
    description: 'Agende e registre todas as reuniões, garantindo que todos os participantes estejam informados e preparados. Isso melhora a comunicação e ajuda a manter todos na mesma página.',
    icon: 'Video'
  },
  {
    id: 'agenda',
    title: 'Agenda de Eventos e Tarefas',
    description: 'Mantenha uma agenda centralizada que todos possam acessar. Isso garante que todos estejam cientes dos próximos eventos e tarefas, facilitando a coordenação e a execução.',
    icon: 'Calendar'
  },
  {
    id: 'task-distribution',
    title: 'Distribuição de Tarefas por Equipe',
    description: 'Assegure que cada membro da equipe saiba exatamente o que precisa ser feito e quando. Isso reduz a sobrecarga de trabalho e melhora a eficiência da equipe.',
    icon: 'ListChecks'
  },
  {
    id: 'checklist',
    title: 'Checklist de Recursos',
    description: 'Garanta que todos os recursos necessários estejam disponíveis para cada evento e tarefa. Isso evita surpresas de última hora e garante que tudo corra conforme o planejado.',
    icon: 'ClipboardCheck'
  },
  {
    id: 'reports',
    title: 'Relatórios Detalhados',
    description: 'Tenha acesso a relatórios detalhados que mostram como os recursos estão sendo utilizados, o progresso dos eventos e o status das tarefas. Isso permite uma gestão mais eficaz e a identificação de áreas que precisam de melhorias.',
    icon: 'FileText'
  }
];

export const BONUSES: Bonus[] = [
  {
    id: 'dashboard',
    title: 'Dashboard Gráfico',
    description: 'Visualize o progresso da sua campanha de maneira clara e intuitiva. Com gráficos detalhados, você pode acompanhar o desempenho de todas as áreas da campanha em tempo real, facilitando a tomada de decisões rápidas e informadas.',
    icon: 'BarChart3'
  },
  {
    id: 'cloud',
    title: 'Sistema em Nuvem',
    description: 'Acesse todas as informações da sua campanha de qualquer lugar e a qualquer momento. Com nosso sistema em nuvem, você tem a segurança de que seus dados estão protegidos e sempre disponíveis, não importa onde você esteja.',
    icon: 'Cloud'
  },
  {
    id: 'support',
    title: 'Suporte Online',
    description: 'Conte com um suporte dedicado para resolver qualquer problema que surgir. Nossa equipe está sempre pronta para ajudar, garantindo que sua campanha nunca pare por causa de problemas técnicos.',
    icon: 'Headphones'
  }
];

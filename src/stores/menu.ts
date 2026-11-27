export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Menu',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Clínica',
    items: [
      { label: 'Pacientes', icon: 'users', href: '/pacientes' },
      { label: 'Consultas', icon: 'calendar', href: '/consultas' },
      { label: 'Tratamentos', icon: 'activity', href: '/tratamentos' },
      { label: 'Procedimentos', icon: 'zap', href: '/procedimentos' },
      { label: 'Dentistas', icon: 'stethoscope', href: '/dentistas' },
    ],
  },
  {
    title: 'Financeiro',
    items: [
      {
        label: 'Financeiro',
        icon: 'dollar',
        children: [
          { label: 'Faturas', icon: 'dollar', href: '/invoice' },
          { label: 'Cobrança', icon: 'tag', href: '/billing' },
        ],
      },
    ],
  },
  {
    title: 'Comunicação',
    items: [
      { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '3' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]

import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const MONTHLY = [
  { label: 'Jan', value: 55, total: 132 },
  { label: 'Fev', value: 68, total: 164 },
  { label: 'Mar', value: 48, total: 115 },
  { label: 'Abr', value: 82, total: 197 },
  { label: 'Mai', value: 91, total: 218 },
  { label: 'Jun', value: 74, total: 178 },
]

const DENTISTAS = [
  { label: 'Dra. Ana Lima', consultas: '48', delta: '+12,5%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Dr. Carlos Melo', consultas: '41', delta: '+8,3%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Dra. Patrícia Nunes', consultas: '35', delta: '+5,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Dr. Roberto Dias', consultas: '28', delta: '-3,2%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Dra. Fernanda Cruz', consultas: '26', delta: '+1,7%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const CONSULTAS_RECENTES = [
  { id: 1, paciente: 'Marina Costa', initials: 'MC', dentista: 'Dra. Ana Lima', tipo: 'Avaliação', status: 'Confirmada', hora: 'Hoje, 09:00' },
  { id: 2, paciente: 'Lucas Pereira', initials: 'LP', dentista: 'Dr. Carlos Melo', tipo: 'Limpeza', status: 'Em andamento', hora: 'Hoje, 10:30' },
  { id: 3, paciente: 'Aline Souza', initials: 'AS', dentista: 'Dra. Patrícia Nunes', tipo: 'Ortodontia', status: 'Confirmada', hora: 'Hoje, 11:00' },
  { id: 4, paciente: 'Rafael Lima', initials: 'RL', dentista: 'Dr. Roberto Dias', tipo: 'Implante', status: 'Cancelada', hora: 'Ontem, 15:00' },
  { id: 5, paciente: 'Bianca Rocha', initials: 'BR', dentista: 'Dra. Ana Lima', tipo: 'Clareamento', status: 'Concluída', hora: '25/06' },
]

function statusClass(status: string) {
  if (status === 'Confirmada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Em andamento') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Concluída') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  if (status === 'Cancelada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral da clínica nos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Nova consulta
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Pacientes ativos" value="1.248" icon="users" accent="brand" trend="up" trendValue="8,4%" />
        <StatsCard title="Consultas hoje" value="24" icon="calendar" accent="success" trend="up" trendValue="14,3%" />
        <StatsCard title="Receita mensal" value="R$ 38.720" icon="dollar" accent="warning" trend="up" trendValue="6,2%" />
        <StatsCard title="Procedimentos" value="178" icon="activity" accent="info" trend="down" trendValue="1,5%" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Consultas mensais" subtitle="Total de atendimentos por mês" icon="calendar" className="xl:col-span-2">
          <div className="space-y-4">
            {MONTHLY.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-16 text-right text-sm font-medium text-heading">{row.total} cons.</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Dentistas destaque" subtitle="Consultas no mês" icon="stethoscope">
          <ul className="space-y-4">
            {DENTISTAS.map((d) => (
              <li key={d.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${d.bg}`}>
                    {d.label.split(' ').find((w) => w.length > 2)?.[0] ?? d.label[0]}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{d.label}</p>
                    <p className="text-xs text-muted">{d.consultas} consultas</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${d.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {d.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Consultas recentes" subtitle="Últimas agendadas e realizadas" icon="calendar">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Dentista</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data/Hora</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {CONSULTAS_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <span className="text-heading">{row.paciente}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.dentista}</td>
                  <td className="py-3 pr-4">{row.tipo}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.hora}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

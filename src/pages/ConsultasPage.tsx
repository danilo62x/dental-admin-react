import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

interface Consulta {
  id: string
  paciente: string
  dentista: string
  tipo: string
  dataHora: string
  duracao: string
  status: 'Confirmada' | 'Em andamento' | 'Concluída' | 'Cancelada' | 'Aguardando'
}

const CONSULTAS: Consulta[] = [
  { id: '1', paciente: 'Marina Costa', dentista: 'Dra. Ana Lima', tipo: 'Avaliação', dataHora: '28/06/2026 09:00', duracao: '30 min', status: 'Confirmada' },
  { id: '2', paciente: 'Lucas Pereira', dentista: 'Dr. Carlos Melo', tipo: 'Limpeza', dataHora: '28/06/2026 10:30', duracao: '45 min', status: 'Em andamento' },
  { id: '3', paciente: 'Aline Souza', dentista: 'Dra. Patrícia Nunes', tipo: 'Ortodontia', dataHora: '28/06/2026 11:00', duracao: '60 min', status: 'Confirmada' },
  { id: '4', paciente: 'Rafael Lima', dentista: 'Dr. Roberto Dias', tipo: 'Implante', dataHora: '27/06/2026 15:00', duracao: '90 min', status: 'Cancelada' },
  { id: '5', paciente: 'Bianca Rocha', dentista: 'Dra. Ana Lima', tipo: 'Clareamento', dataHora: '27/06/2026 09:00', duracao: '60 min', status: 'Concluída' },
  { id: '6', paciente: 'Pedro Alves', dentista: 'Dr. Carlos Melo', tipo: 'Restauração', dataHora: '29/06/2026 14:00', duracao: '50 min', status: 'Aguardando' },
  { id: '7', paciente: 'Carla Mendes', dentista: 'Dra. Fernanda Cruz', tipo: 'Extração', dataHora: '29/06/2026 16:30', duracao: '40 min', status: 'Confirmada' },
  { id: '8', paciente: 'Eduardo Santos', dentista: 'Dr. Roberto Dias', tipo: 'Avaliação', dataHora: '30/06/2026 08:30', duracao: '30 min', status: 'Aguardando' },
]

function statusClass(status: string) {
  if (status === 'Confirmada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Em andamento') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Concluída') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  if (status === 'Cancelada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}

export default function ConsultasPage() {
  usePageTitle('Consultas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      CONSULTAS.filter((r) => {
        if (search && !r.paciente.toLowerCase().includes(search.toLowerCase()) && !r.dentista.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Consultas</h1>
          <p className="mt-1 text-sm text-muted">Agenda de consultas e atendimentos.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Agendar consulta
        </button>
      </div>

      <CardComponent
        title="Agenda de consultas"
        subtitle="Filtre por status ou pesquise por paciente / dentista"
        icon="calendar"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Confirmada">Confirmada</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Concluída">Concluída</option>
              <option value="Cancelada">Cancelada</option>
              <option value="Aguardando">Aguardando</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {CONSULTAS.length} consultas</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'consulta selecionada' : 'consultas selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Cancelar
              </button>
            </div>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th className="py-3 pr-4 font-medium">#</th>
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Dentista</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Data / Hora</th>
                <th className="py-3 pr-4 font-medium">Duração</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id.padStart(4, '0')}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.paciente}</td>
                  <td className="py-3 pr-4 text-muted">{row.dentista}</td>
                  <td className="py-3 pr-4">{row.tipo}</td>
                  <td className="py-3 pr-4 text-muted">{row.dataHora}</td>
                  <td className="py-3 pr-4 text-muted">{row.duracao}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                        <IconBase name="trash" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhuma consulta encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

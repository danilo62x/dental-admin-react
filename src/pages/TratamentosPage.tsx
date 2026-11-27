import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

interface Tratamento {
  id: string
  paciente: string
  dentista: string
  tratamento: string
  inicio: string
  previsaoFim: string
  sessoes: string
  valor: string
  status: 'Em curso' | 'Concluído' | 'Pausado' | 'Cancelado'
}

const TRATAMENTOS: Tratamento[] = [
  { id: '1', paciente: 'Aline Souza', dentista: 'Dra. Patrícia Nunes', tratamento: 'Ortodontia com aparelho fixo', inicio: '10/01/2026', previsaoFim: '10/01/2028', sessoes: '12 / 24', valor: '8.400,00', status: 'Em curso' },
  { id: '2', paciente: 'Marina Costa', dentista: 'Dr. Carlos Melo', tratamento: 'Implante dentário (2 dentes)', inicio: '15/03/2026', previsaoFim: '15/09/2026', sessoes: '3 / 6', valor: '6.200,00', status: 'Em curso' },
  { id: '3', paciente: 'Eduardo Santos', dentista: 'Dra. Ana Lima', tratamento: 'Tratamento de canal — molar', inicio: '02/05/2026', previsaoFim: '20/07/2026', sessoes: '2 / 4', valor: '1.800,00', status: 'Em curso' },
  { id: '4', paciente: 'Rafael Lima', dentista: 'Dra. Fernanda Cruz', tratamento: 'Clareamento dental', inicio: '05/04/2026', previsaoFim: '20/05/2026', sessoes: '4 / 4', valor: '1.200,00', status: 'Concluído' },
  { id: '5', paciente: 'Bianca Rocha', dentista: 'Dr. Roberto Dias', tratamento: 'Periodontia — gengivite', inicio: '10/02/2026', previsaoFim: '10/06/2026', sessoes: '3 / 4', valor: '2.400,00', status: 'Pausado' },
  { id: '6', paciente: 'Carla Mendes', dentista: 'Dr. Carlos Melo', tratamento: 'Prótese total superior', inicio: '20/05/2026', previsaoFim: '20/08/2026', sessoes: '1 / 5', valor: '3.500,00', status: 'Em curso' },
  { id: '7', paciente: 'Lucas Pereira', dentista: 'Dra. Ana Lima', tratamento: 'Facetas de porcelana (6 dentes)', inicio: '01/06/2026', previsaoFim: '01/09/2026', sessoes: '1 / 3', valor: '7.800,00', status: 'Em curso' },
  { id: '8', paciente: 'Thiago Barbosa', dentista: 'Dra. Patrícia Nunes', tratamento: 'Reabilitação oral completa', inicio: '15/11/2025', previsaoFim: '15/05/2026', sessoes: '8 / 8', valor: '15.000,00', status: 'Cancelado' },
]

function statusClass(status: string) {
  if (status === 'Em curso') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Concluído') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pausado') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function TratamentosPage() {
  usePageTitle('Tratamentos')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      TRATAMENTOS.filter((r) => {
        if (search && !r.paciente.toLowerCase().includes(search.toLowerCase()) && !r.tratamento.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Tratamentos</h1>
          <p className="mt-1 text-sm text-muted">Tratamentos em andamento e histórico da clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo tratamento
        </button>
      </div>

      <CardComponent
        title="Lista de tratamentos"
        subtitle="Filtre por status ou pesquise por paciente / tratamento"
        icon="activity"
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
              <option value="Em curso">Em curso</option>
              <option value="Concluído">Concluído</option>
              <option value="Pausado">Pausado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {TRATAMENTOS.length} tratamentos</span>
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
              {selected.length} {selected.length === 1 ? 'tratamento selecionado' : 'tratamentos selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Excluir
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
                <th className="py-3 pr-4 font-medium">Paciente</th>
                <th className="py-3 pr-4 font-medium">Dentista</th>
                <th className="py-3 pr-4 font-medium">Tratamento</th>
                <th className="py-3 pr-4 font-medium">Início</th>
                <th className="py-3 pr-4 font-medium">Sessões</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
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
                  <td className="py-3 pr-4 font-medium text-heading">{row.paciente}</td>
                  <td className="py-3 pr-4 text-muted">{row.dentista}</td>
                  <td className="py-3 pr-4 max-w-[200px] truncate" title={row.tratamento}>{row.tratamento}</td>
                  <td className="py-3 pr-4 text-muted">{row.inicio}</td>
                  <td className="py-3 pr-4">
                    <span className="font-mono text-xs">{row.sessoes}</span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.valor}</td>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum tratamento encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

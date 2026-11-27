import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

interface Dentista {
  id: string
  nome: string
  cro: string
  especialidade: string
  email: string
  consultasHoje: number
  consultasMes: number
  status: 'Ativo' | 'Inativo' | 'Férias'
}

const DENTISTAS: Dentista[] = [
  { id: '1', nome: 'Dra. Ana Lima', cro: 'SP-45231', especialidade: 'Implantodontia', email: 'ana.lima@odontopanel.com', consultasHoje: 8, consultasMes: 48, status: 'Ativo' },
  { id: '2', nome: 'Dr. Carlos Melo', cro: 'SP-38920', especialidade: 'Ortodontia', email: 'carlos.melo@odontopanel.com', consultasHoje: 7, consultasMes: 41, status: 'Ativo' },
  { id: '3', nome: 'Dra. Patrícia Nunes', cro: 'SP-52104', especialidade: 'Endodontia', email: 'patricia.nunes@odontopanel.com', consultasHoje: 6, consultasMes: 35, status: 'Ativo' },
  { id: '4', nome: 'Dr. Roberto Dias', cro: 'SP-29873', especialidade: 'Periodontia', email: 'roberto.dias@odontopanel.com', consultasHoje: 5, consultasMes: 28, status: 'Férias' },
  { id: '5', nome: 'Dra. Fernanda Cruz', cro: 'SP-61450', especialidade: 'Dentística Estética', email: 'fernanda.cruz@odontopanel.com', consultasHoje: 4, consultasMes: 26, status: 'Ativo' },
  { id: '6', nome: 'Dr. Marcelo Teixeira', cro: 'SP-41188', especialidade: 'Cirurgia Buco-maxilofacial', email: 'marcelo.t@odontopanel.com', consultasHoje: 0, consultasMes: 0, status: 'Inativo' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Férias') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

export default function DentistasPage() {
  usePageTitle('Dentistas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      DENTISTAS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.especialidade.toLowerCase().includes(search.toLowerCase()) && !r.cro.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Dentistas</h1>
          <p className="mt-1 text-sm text-muted">Equipe de profissionais da clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Cadastrar dentista
        </button>
      </div>

      <CardComponent
        title="Equipe clínica"
        subtitle="Filtre por status ou pesquise por nome / CRO / especialidade"
        icon="stethoscope"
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
              <option value="Ativo">Ativo</option>
              <option value="Férias">Férias</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {DENTISTAS.length} dentistas</span>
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
              {selected.length} {selected.length === 1 ? 'dentista selecionado' : 'dentistas selecionados'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar
              </button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">
                Desativar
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
                <th className="py-3 pr-4 font-medium">Profissional</th>
                <th className="py-3 pr-4 font-medium">CRO</th>
                <th className="py-3 pr-4 font-medium">Especialidade</th>
                <th className="py-3 pr-4 font-medium">Consultas hoje</th>
                <th className="py-3 pr-4 font-medium">Consultas no mês</th>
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
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').filter((w) => !['Dr.', 'Dra.'].includes(w)).map((w) => w[0]).slice(0, 2).join('')}
                      </span>
                      <div>
                        <p className="font-medium text-heading">{row.nome}</p>
                        <p className="text-xs text-muted">{row.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.cro}</td>
                  <td className="py-3 pr-4">{row.especialidade}</td>
                  <td className="py-3 pr-4">
                    <span className={`font-semibold ${row.consultasHoje > 0 ? 'text-heading' : 'text-muted'}`}>{row.consultasHoje}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`font-semibold ${row.consultasMes > 0 ? 'text-heading' : 'text-muted'}`}>{row.consultasMes}</span>
                  </td>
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
                  <td colSpan={8} className="py-8 text-center text-sm text-muted">Nenhum dentista encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

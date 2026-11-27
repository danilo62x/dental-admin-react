import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

interface Procedimento {
  id: string
  codigo: string
  nome: string
  especialidade: string
  duracao: string
  valor: string
  totalMes: number
  status: 'Ativo' | 'Inativo'
}

const PROCEDIMENTOS: Procedimento[] = [
  { id: '1', codigo: 'PRO-001', nome: 'Consulta de avaliação', especialidade: 'Clínica Geral', duracao: '30 min', valor: '150,00', totalMes: 87, status: 'Ativo' },
  { id: '2', codigo: 'PRO-002', nome: 'Limpeza / profilaxia', especialidade: 'Preventiva', duracao: '45 min', valor: '200,00', totalMes: 64, status: 'Ativo' },
  { id: '3', codigo: 'PRO-003', nome: 'Restauração composta (resina)', especialidade: 'Dentística', duracao: '60 min', valor: '320,00', totalMes: 52, status: 'Ativo' },
  { id: '4', codigo: 'PRO-004', nome: 'Extração simples', especialidade: 'Cirurgia', duracao: '40 min', valor: '280,00', totalMes: 31, status: 'Ativo' },
  { id: '5', codigo: 'PRO-005', nome: 'Tratamento de canal (unirradicular)', especialidade: 'Endodontia', duracao: '90 min', valor: '900,00', totalMes: 18, status: 'Ativo' },
  { id: '6', codigo: 'PRO-006', nome: 'Clareamento dental (consultório)', especialidade: 'Estética', duracao: '60 min', valor: '600,00', totalMes: 22, status: 'Ativo' },
  { id: '7', codigo: 'PRO-007', nome: 'Implante osseointegrado', especialidade: 'Implantodontia', duracao: '120 min', valor: '3.500,00', totalMes: 9, status: 'Ativo' },
  { id: '8', codigo: 'PRO-008', nome: 'Faceta de porcelana (por dente)', especialidade: 'Estética', duracao: '90 min', valor: '1.300,00', totalMes: 14, status: 'Ativo' },
  { id: '9', codigo: 'PRO-009', nome: 'Aparelho ortodôntico fixo (instalação)', especialidade: 'Ortodontia', duracao: '90 min', valor: '700,00', totalMes: 7, status: 'Ativo' },
  { id: '10', codigo: 'PRO-010', nome: 'Cirurgia de siso', especialidade: 'Cirurgia', duracao: '60 min', valor: '850,00', totalMes: 0, status: 'Inativo' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

export default function ProcedimentosPage() {
  usePageTitle('Procedimentos')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      PROCEDIMENTOS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.especialidade.toLowerCase().includes(search.toLowerCase()) && !r.codigo.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Procedimentos</h1>
          <p className="mt-1 text-sm text-muted">Catálogo de procedimentos e tabela de preços.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo procedimento
        </button>
      </div>

      <CardComponent
        title="Catálogo de procedimentos"
        subtitle="Pesquise por nome, código ou especialidade"
        icon="zap"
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
              <option value="Inativo">Inativo</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {PROCEDIMENTOS.length} procedimentos</span>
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
              {selected.length} {selected.length === 1 ? 'procedimento selecionado' : 'procedimentos selecionados'}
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
                <th className="py-3 pr-4 font-medium">Código</th>
                <th className="py-3 pr-4 font-medium">Procedimento</th>
                <th className="py-3 pr-4 font-medium">Especialidade</th>
                <th className="py-3 pr-4 font-medium">Duração</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
                <th className="py-3 pr-4 font-medium">Qtd. no mês</th>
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
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.codigo}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.nome}</td>
                  <td className="py-3 pr-4 text-muted">{row.especialidade}</td>
                  <td className="py-3 pr-4 text-muted">{row.duracao}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.valor}</td>
                  <td className="py-3 pr-4">
                    <span className={`font-semibold ${row.totalMes > 0 ? 'text-heading' : 'text-muted'}`}>{row.totalMes}</span>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum procedimento encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

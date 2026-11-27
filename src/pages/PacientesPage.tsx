import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

interface Paciente {
  id: string
  nome: string
  cpf: string
  telefone: string
  email: string
  ultimaConsulta: string
  status: 'Ativo' | 'Inativo' | 'Novo'
}

const PACIENTES: Paciente[] = [
  { id: '1', nome: 'Marina Costa', cpf: '123.456.789-00', telefone: '(11) 99841-3210', email: 'marina@email.com', ultimaConsulta: '20/06/2026', status: 'Ativo' },
  { id: '2', nome: 'Lucas Pereira', cpf: '234.567.890-11', telefone: '(11) 98732-4521', email: 'lucas@email.com', ultimaConsulta: '18/06/2026', status: 'Ativo' },
  { id: '3', nome: 'Aline Souza', cpf: '345.678.901-22', telefone: '(11) 97623-5632', email: 'aline@email.com', ultimaConsulta: '15/06/2026', status: 'Ativo' },
  { id: '4', nome: 'Rafael Lima', cpf: '456.789.012-33', telefone: '(11) 96514-6743', email: 'rafael@email.com', ultimaConsulta: '01/03/2026', status: 'Inativo' },
  { id: '5', nome: 'Bianca Rocha', cpf: '567.890.123-44', telefone: '(11) 95405-7854', email: 'bianca@email.com', ultimaConsulta: '10/06/2026', status: 'Ativo' },
  { id: '6', nome: 'Pedro Alves', cpf: '678.901.234-55', telefone: '(11) 94396-8965', email: 'pedro@email.com', ultimaConsulta: '—', status: 'Novo' },
  { id: '7', nome: 'Carla Mendes', cpf: '789.012.345-66', telefone: '(11) 93287-9076', email: 'carla@email.com', ultimaConsulta: '22/06/2026', status: 'Ativo' },
  { id: '8', nome: 'Eduardo Santos', cpf: '890.123.456-77', telefone: '(11) 92178-0187', email: 'edu@email.com', ultimaConsulta: '19/06/2026', status: 'Ativo' },
  { id: '9', nome: 'Juliana Ferreira', cpf: '901.234.567-88', telefone: '(11) 91069-1298', email: 'juliana@email.com', ultimaConsulta: '—', status: 'Novo' },
  { id: '10', nome: 'Thiago Barbosa', cpf: '012.345.678-99', telefone: '(11) 90950-2309', email: 'thiago@email.com', ultimaConsulta: '05/01/2026', status: 'Inativo' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Novo') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

export default function PacientesPage() {
  usePageTitle('Pacientes')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      PACIENTES.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.cpf.includes(search)) return false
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
          <h1 className="text-title-sm font-bold text-heading">Pacientes</h1>
          <p className="mt-1 text-sm text-muted">Cadastro de pacientes da clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo paciente
        </button>
      </div>

      <CardComponent
        title="Lista de pacientes"
        subtitle="Filtre por status ou pesquise por nome / CPF"
        icon="users"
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
              <option value="Novo">Novo</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {PACIENTES.length} pacientes</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'paciente selecionado' : 'pacientes selecionados'}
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
                <th className="py-3 pr-4 font-medium">CPF</th>
                <th className="py-3 pr-4 font-medium">Telefone</th>
                <th className="py-3 pr-4 font-medium">Última consulta</th>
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
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                      </span>
                      <div>
                        <p className="font-medium text-heading">{row.nome}</p>
                        <p className="text-xs text-muted">{row.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.cpf}</td>
                  <td className="py-3 pr-4">{row.telefone}</td>
                  <td className="py-3 pr-4 text-muted">{row.ultimaConsulta}</td>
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
                  <td colSpan={7} className="py-8 text-center text-sm text-muted">Nenhum paciente encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

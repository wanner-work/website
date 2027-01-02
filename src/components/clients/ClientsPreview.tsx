import { useQuery } from '@tanstack/react-query'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'

// The cover of Clients on the apps page: how many there are and who.
export default function ClientsPreview() {
  const clients = useQuery(clientsQuery())
  const projects = useQuery(projectsQuery())
  const list = clients.data ?? []
  const count = projects.data?.length ?? 0
  const shown = list.slice(0, 3)

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-meta md:p-5">
      <div className="flex justify-between gap-4">
        <span>
          Fig. 4 <span className="text-muted">Clients</span>
        </span>
        <span className="text-muted tabular-nums">
          {count} {count === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <p className="font-sans text-display font-medium tabular-nums md:text-title">
        {list.length}
        <span className="ml-2 text-lead text-muted">
          {list.length === 1 ? 'client' : 'clients'}
        </span>
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {shown.map((client) => (
          <li key={client.id}>{client.name}</li>
        ))}
        {list.length > shown.length && (
          <li className="text-faint">+{list.length - shown.length}</li>
        )}
      </ul>
    </div>
  )
}

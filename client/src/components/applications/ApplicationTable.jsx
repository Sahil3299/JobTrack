import { ExternalLink, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../common/StatusBadge.jsx'
import EmptyState from '../common/EmptyState.jsx'
import { dateOnly } from '../../utils/date.js'
export default function ApplicationTable({ applications = [], onEdit, onDelete }) {
  if (!applications.length) return <EmptyState title="No applications match" description="Try changing filters or add your first opportunity." />
  return <div className="table-wrap"><table><thead><tr><th>Opportunity</th><th>Status</th><th>Priority</th><th>Applied</th><th aria-label="Actions" /></tr></thead><tbody>{applications.map((application) => <tr key={application._id}><td><Link className="table-title" to={`/applications/${application._id}`}>{application.company}<span>{application.jobTitle} · {application.location || application.workArrangement}</span></Link></td><td><StatusBadge value={application.status} /></td><td><StatusBadge value={application.priority} priority /></td><td>{dateOnly(application.applicationDate)}</td><td className="row-actions"><Link className="icon-button" to={`/applications/${application._id}`} aria-label={`View ${application.company}`}><MoreHorizontal size={18} /></Link>{application.jobUrl && <a className="icon-button" href={application.jobUrl} target="_blank" rel="noreferrer" aria-label="Open job post"><ExternalLink size={16} /></a>}<button className="icon-button" onClick={() => onEdit(application)} aria-label={`Edit ${application.company}`}><Pencil size={16} /></button><button className="icon-button danger" onClick={() => onDelete(application)} aria-label={`Delete ${application.company}`}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>
}

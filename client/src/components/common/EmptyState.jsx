import { BriefcaseBusiness } from 'lucide-react'
export default function EmptyState({ title = 'Nothing here yet', description, action }) { return <div className="empty-state"><BriefcaseBusiness size={26} /><h3>{title}</h3>{description && <p>{description}</p>}{action}</div> }

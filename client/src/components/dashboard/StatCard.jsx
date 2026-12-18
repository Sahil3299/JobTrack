import { ArrowUpRight } from 'lucide-react'
export default function StatCard({ label, value = 0, icon: Icon, tone = '' }) { return <section className={`stat-card ${tone}`}>{Icon && <span className="stat-icon"><Icon size={18} /></span>}<p>{label}</p><strong>{value}</strong><span className="stat-foot"><ArrowUpRight size={14} />Live data</span></section> }

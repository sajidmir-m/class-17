import { useMemo, useState } from 'react'
import { epsonKolkataBusiness, formatVisitDate } from '../data/epsonKolkataBusiness'

export default function KolkataBusinessLog() {
  const [query, setQuery] = useState('')
  const { visits } = epsonKolkataBusiness

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return visits
    return visits.filter(
      (visit) => visit.company.toLowerCase().includes(q) || formatVisitDate(visit.date).toLowerCase().includes(q)
    )
  }, [query, visits])

  const groups = useMemo(() => {
    const map = new Map()
    filtered.forEach((visit) => {
      if (!map.has(visit.date)) map.set(visit.date, [])
      map.get(visit.date).push(visit.company)
    })
    return [...map.entries()]
  }, [filtered])

  return (
    <section id="kolkata-business" className="card overflow-hidden">
      <header className="border-b border-zinc-200 p-6 md:p-8">
        <p className="eyebrow mb-4">Epson for Business · Kolkata</p>
        <h2 className="text-3xl text-ink-950">Companies visited</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
          {visits.length} visits from {formatVisitDate(epsonKolkataBusiness.start)} to{' '}
          {formatVisitDate(epsonKolkataBusiness.end)}, taken from the Kolkata business activity record.
        </p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a company"
          aria-label="Search companies visited in Kolkata"
          className="input-dark mt-6 max-w-md"
        />
      </header>

      {groups.length === 0 ? (
        <p className="p-8 text-sm text-zinc-600">No company matches that search.</p>
      ) : (
        <div className="divide-y divide-zinc-200">
          {groups.map(([date, companies]) => (
            <div key={date} className="grid grid-cols-1 gap-3 px-6 py-5 md:grid-cols-[11rem_1fr] md:px-8">
              <p className="text-sm font-semibold text-gold-700">{formatVisitDate(date)}</p>
              <ul className="space-y-2">
                {companies.map((company) => (
                  <li key={`${date}-${company}`} className="text-sm text-ink-950">
                    {company}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

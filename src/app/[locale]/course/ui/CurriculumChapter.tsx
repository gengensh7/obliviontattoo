import type { ReactNode } from 'react'

export function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="container">
      <div className="grid items-start gap-6 border-t border-zinc-800 py-10 sm:py-14 lg:grid-cols-3 lg:gap-12">
        <h2 className="text-3xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight">{title}</h2>
        <div className="grid min-w-0 gap-5 lg:col-span-2">{children}</div>
      </div>
    </section>
  )
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-x-10 gap-y-2 ps-5 text-zinc-200 marker:text-brand-red sm:grid-cols-2">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

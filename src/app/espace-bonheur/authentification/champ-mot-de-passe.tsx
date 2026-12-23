'use client'

import { Eye, EyeOff } from 'lucide-react'
import { useId, useState } from 'react'

export function ChampMotDePasse({
  libelle,
  name,
  autoComplete,
  minLength,
  maxLength,
  className,
}: {
  libelle: string
  name: string
  autoComplete: 'current-password' | 'new-password'
  minLength?: number
  maxLength?: number
  className?: string
}) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const action = `${visible ? 'Masquer' : 'Afficher'} : ${libelle}`
  const Icone = visible ? EyeOff : Eye

  return (
    <div className={`grid gap-1 ${className ?? ''}`}>
      <label htmlFor={id}>{libelle}</label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          maxLength={maxLength}
          required
          className="w-full rounded-lg border border-slate-400 bg-white py-2 pl-3 pr-12 text-slate-950"
        />
        <button
          type="button"
          aria-label={action}
          title={action}
          onClick={() => setVisible((etat) => !etat)}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-700 hover:text-cyan-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-700"
        >
          <Icone aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

import { CATEGORIES, type PhotoMeta } from '@/lib/types'

export type MetaDraft = Omit<PhotoMeta, 'year'> & { year: string }

export const EMPTY_META: MetaDraft = {
  title: '',
  category: CATEGORIES[0],
  commonName: '',
  scientificName: '',
  location: '',
  country: '',
  year: '',
  observation: '',
}

export function toDraft(meta: PhotoMeta): MetaDraft {
  return { ...meta, year: meta.year ? String(meta.year) : '' }
}

const inputClass =
  'w-full border border-input bg-midnight px-3 py-2.5 text-sm text-pearl focus-visible:border-sunlit focus-visible:outline-none'

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs uppercase tracking-[0.16em] text-seafoam">
        {label}
      </label>
      {children}
    </div>
  )
}

export function PhotoFields({
  idPrefix,
  value,
  onChange,
}: {
  idPrefix: string
  value: MetaDraft
  onChange: (value: MetaDraft) => void
}) {
  const set = <K extends keyof MetaDraft>(key: K, next: MetaDraft[K]) => onChange({ ...value, [key]: next })
  const id = (name: string) => `${idPrefix}-${name}`

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id={id('title')} label="Title *">
        <input
          id={id('title')}
          required
          maxLength={120}
          value={value.title}
          onChange={(e) => set('title', e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field id={id('category')} label="Category *">
        <select
          id={id('category')}
          value={value.category}
          onChange={(e) => set('category', e.target.value as MetaDraft['category'])}
          className={inputClass}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>
      <Field id={id('common')} label="Common species name">
        <input
          id={id('common')}
          maxLength={120}
          value={value.commonName}
          onChange={(e) => set('commonName', e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field id={id('scientific')} label="Scientific name">
        <input
          id={id('scientific')}
          maxLength={160}
          value={value.scientificName}
          onChange={(e) => set('scientificName', e.target.value)}
          className={`${inputClass} font-serif text-base italic`}
        />
      </Field>
      <Field id={id('location')} label="Dive location">
        <input
          id={id('location')}
          maxLength={120}
          value={value.location}
          onChange={(e) => set('location', e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field id={id('country')} label="Country">
        <input
          id={id('country')}
          maxLength={80}
          value={value.country}
          onChange={(e) => set('country', e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field id={id('year')} label="Year photographed">
        <input
          id={id('year')}
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          value={value.year}
          onChange={(e) => set('year', e.target.value.replace(/\D/g, ''))}
          className={inputClass}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field id={id('observation')} label="Natural-history observation">
          <textarea
            id={id('observation')}
            rows={3}
            maxLength={2000}
            value={value.observation}
            onChange={(e) => set('observation', e.target.value)}
            className={`${inputClass} leading-relaxed`}
          />
        </Field>
      </div>
    </div>
  )
}

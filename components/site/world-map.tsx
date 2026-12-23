import { geoEqualEarth, geoPath } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import { feature } from 'topojson-client'
import world110 from 'world-atlas/countries-110m.json'
import world50 from 'world-atlas/countries-50m.json'
import { DIVE_COUNTRIES } from '@/lib/content'

const WIDTH = 960
const HEIGHT = 470

type Countries = FeatureCollection<Geometry, { name: string }>

function countries(topology: unknown) {
  const topo = topology as Parameters<typeof feature>[0]
  return feature(topo, topo.objects.countries) as unknown as Countries
}

// The Maldives are too small for the 110m atlas, so its outline comes from the 50m dataset.
const base = countries(world110).features.filter((country) => country.id !== '010')
const maldives = countries(world50).features.find((country) => country.id === '462')
const highlightIds = new Set(DIVE_COUNTRIES.map((country) => country.id))

const projection = geoEqualEarth().fitExtent(
  [
    [8, 8],
    [WIDTH - 8, HEIGHT - 8],
  ],
  { type: 'FeatureCollection', features: base } as Countries,
)
const path = geoPath(projection)

const highlighted: Feature<Geometry, { name: string }>[] = [
  ...base.filter((country) => highlightIds.has(String(country.id))),
  ...(maldives ? [maldives] : []),
]

export function WorldMap() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-labelledby="world-map-title"
      className="h-auto w-full"
    >
      <title id="world-map-title">
        World map highlighting India, Thailand, the Maldives, Indonesia and Kenya
      </title>
      <g fill="none" stroke="var(--pearl)" strokeOpacity={0.22} strokeWidth={0.6}>
        {base
          .filter((country) => !highlightIds.has(String(country.id)))
          .map((country) => (
            <path key={String(country.id ?? country.properties.name)} d={path(country) ?? undefined} />
          ))}
      </g>
      <g fill="var(--sunlit)" stroke="var(--sunlit)" strokeWidth={0.6}>
        {highlighted.map((country) => (
          <path key={String(country.id)} d={path(country) ?? undefined} />
        ))}
      </g>
      <g fill="none" stroke="var(--sunlit)" strokeWidth={1}>
        {highlighted.map((country) => {
          const [x, y] = path.centroid(country)
          return Number.isFinite(x) ? <circle key={`ring-${country.id}`} cx={x} cy={y} r={9} /> : null
        })}
      </g>
    </svg>
  )
}

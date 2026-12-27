import { en, type StringKey } from './en'

export type { StringKey }
export type Params = Record<string, string | number>

/**
 * Look up a text (English only) and fill in its {params}. A param value that is itself
 * a string key is looked up too.
 */
export function t(key: string, params?: Params): string {
  const template = en[key as StringKey] ?? key
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const v = params[name]
    if (v === undefined) return `{${name}}`
    if (typeof v === 'number') return formatNumber(v)
    return v in en ? t(v) : v
  })
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n)
}

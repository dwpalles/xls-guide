import raw from '../../../SABER_PLANILHAS_FINAL.json'

export const categories = raw.categories
export const categoryI18n = raw.category_i18n
export const functions = raw.functions

const UNAVAILABLE_PREFIXES = ['—', 'N/A', 'Não disponível', 'No disponible', 'Non disponible']

export function isUnavailable(value) {
  if (!value) return true
  return UNAVAILABLE_PREFIXES.some(p => String(value).startsWith(p))
}

export function getPlatformFilter(fn) {
  const hasExcel  = !isUnavailable(fn.excel)
  const hasOO     = fn.openoffice_available !== false && !isUnavailable(fn.openoffice_pt)
  const hasGoogle = !isUnavailable(fn.google)
  if (fn.google_exclusive)  return 'google'
  if (fn.excel_exclusive || (!hasOO && !hasGoogle && hasExcel)) return 'excel'
  if (!hasExcel && !hasGoogle && hasOO)  return 'openoffice'
  if (hasExcel && hasOO && hasGoogle)    return 'cross'
  return 'cross'
}

// EN uses Excel names as proxy — OO/LibreOffice in English uses the same identifiers
export function getOOName(fn, lang) {
  if (fn.openoffice_available === false) return null
  if (lang === 'en') return fn.excel  // LibreOffice EN = same as Excel names
  if (lang === 'es') return fn.openoffice_es
  if (lang === 'fr') return fn.openoffice_fr
  return fn.openoffice_pt
}

export function getOOSyntax(fn, lang) {
  if (fn.openoffice_available === false) return null
  if (lang === 'en') return fn.syntax?.excel   // EN syntax mirrors Excel
  if (lang === 'es') return fn.syntax?.openoffice_es
  if (lang === 'fr') return fn.syntax?.openoffice_fr
  return fn.syntax?.openoffice_pt
}

export function buildDocUrl(platform, name) {
  const enc = encodeURIComponent(name)
  if (platform === 'excel') {
    return `https://support.microsoft.com/en-us/search/results?query=${enc}+function+excel`
  }
  if (platform === 'openoffice') {
    return `https://wiki.openoffice.org/wiki/Documentation/How_Tos/Calc:_${enc}_function`
  }
  // google
  return `https://support.google.com/docs/search?q=${enc}&hl=en`
}

export function searchFunctions(query) {
  if (!query || query.length < 1) return []
  const q = query.replace(/^=/, '').toUpperCase().trim()
  return functions.filter(fn =>
    (fn.aliases || []).some(a => a.toUpperCase().includes(q)) ||
    fn.id.toUpperCase().includes(q) ||
    fn.excel?.toUpperCase().includes(q) ||
    fn.google?.toUpperCase().includes(q) ||
    fn.openoffice_pt?.toUpperCase().includes(q)
  )
}

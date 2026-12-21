const validKey = key => /^[A-Z][A-Z0-9_]{0,63}$/.test(key)
const integer = /^-?(0|[1-9][0-9]*)$/
const has = Object.hasOwn

function validate(rule, key) {
  const fail = () => { throw new TypeError('Invalid schema for ' + key) }
  if (!rule || typeof rule !== 'object' || !has(rule, 'type')) fail()
  const fields = new Set(['type', 'default'])
  switch (rule.type) {
    case 'integer':
      for (const field of ['min', 'max']) {
        fields.add(field)
        if (has(rule, field) && !Number.isSafeInteger(rule[field])) fail()
      }
      if (rule.min > rule.max) fail()
      break
    case 'boolean':
    case 'string':
      break
    case 'enum': {
      fields.add('values')
      if (!has(rule, 'values') || !Array.isArray(rule.values) || !rule.values.length) fail()
      for (const value of rule.values) {
        if (typeof value !== 'string' || !value.trim()) fail()
      }
      break
    }
    default: fail()
  }
  for (const field of Reflect.ownKeys(rule)) {
    if (!fields.has(field)) fail()
  }
  if (has(rule, 'default') && !matches(rule, rule.default)) fail()
}

function matches(rule, value) {
  if (rule.type === 'integer') {
    return Number.isSafeInteger(value) && (!has(rule, 'min') || value >= rule.min) &&
      (!has(rule, 'max') || value <= rule.max)
  }
  if (rule.type === 'boolean') return typeof value === 'boolean'
  if (rule.type === 'enum') return rule.values.includes(value)
  return typeof value === 'string' && value.trim().length > 0
}

export function parseConfig(schema, source, prefix = 'SKYMP_') {
  if (typeof prefix !== 'string' || !validKey(prefix) || !prefix.endsWith('_')) {
    throw new TypeError('Expected an uppercase namespace ending in underscore')
  }
  if (!source || typeof source !== 'object' || Array.isArray(source) ||
      !schema || typeof schema !== 'object' || Array.isArray(schema)) {
    throw new TypeError('Expected schema and source objects')
  }

  const result = {}
  for (const key of Reflect.ownKeys(schema)) {
    if (typeof key !== 'string' || !validKey(key)) throw new TypeError('Invalid schema key')
    const rule = schema[key]
    validate(rule, key)
    const name = prefix + key
    const raw = has(source, name) ? source[name] : undefined
    if (raw === undefined) {
      if (!has(rule, 'default')) throw new TypeError('Missing ' + name)
      result[key] = rule.default
      continue
    }
    const fail = () => { throw new TypeError('Invalid value for ' + name) }
    if (typeof raw !== 'string') fail()
    let value = raw
    if (rule.type === 'integer') {
      if (!integer.test(raw)) fail()
      value = Number(raw)
    }
    if (rule.type === 'boolean') {
      if (raw !== 'true' && raw !== 'false') fail()
      value = raw === 'true'
    }
    if (!matches(rule, value)) fail()
    result[key] = value
  }

  for (const name of Object.keys(source)) {
    if (name.startsWith(prefix) && !has(result, name.slice(prefix.length))) {
      throw new TypeError('Unrecognized setting in ' + prefix)
    }
  }
  return Object.freeze(result)
}

const valid = name => typeof name === 'string' && /^[a-z][a-z0-9_.-]{0,63}$/.test(name)

function list(rule, key) {
  if (!Object.hasOwn(rule, key)) return []
  const values = rule[key]
  if (!Array.isArray(values)) throw new TypeError('Expected an array of names')
  for (const name of values) {
    if (!valid(name)) throw new TypeError('Invalid policy name')
  }
  return values
}

function checkRecord(record) {
  if (!record || typeof record !== 'object' ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(record))) {
    throw new TypeError('Expected a policy object')
  }
}

export function compilePolicy(rules) {
  checkRecord(rules)
  const compiled = new Map()
  const visiting = new Set()

  function resolve(name) {
    if (!valid(name) || !Object.hasOwn(rules, name)) throw new TypeError('Unknown role')
    if (compiled.has(name)) return compiled.get(name)
    if (visiting.has(name)) throw new TypeError('Cyclic role inheritance')

    visiting.add(name)
    const rule = rules[name]
    checkRecord(rule)
    for (const key of Reflect.ownKeys(rule)) {
      if (!['allow', 'deny', 'inherits'].includes(key)) throw new TypeError('Unknown policy field')
    }
    const allow = new Set(list(rule, 'allow'))
    const deny = new Set(list(rule, 'deny'))
    for (const parent of list(rule, 'inherits')) {
      const inherited = resolve(parent)
      for (const action of inherited.allow) allow.add(action)
      for (const action of inherited.deny) deny.add(action)
    }
    visiting.delete(name)
    const result = { allow, deny }
    compiled.set(name, result)
    return result
  }

  const roles = Reflect.ownKeys(rules)
  if (roles.length > 128) throw new RangeError('Policy exceeds 128 roles')
  for (const name of roles) resolve(name)

  return Object.freeze({
    can(roles, action) {
      if (!Array.isArray(roles) || !valid(action)) return false
      let granted = false
      for (const name of roles) {
        const rule = compiled.get(name)
        if (!rule || rule.deny.has(action)) return false
        if (rule.allow.has(action)) granted = true
      }
      return granted
    }
  })
}

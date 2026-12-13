// Only match known public copy. Never replace HTML, form values or link destinations.
export function translatePublic(dictionary, locale) {
  const originals = new Map()
  const attributes = ['aria-label', 'title', 'alt']
  const skip = 'script,style,svg,textarea,input,code,pre,form,[contenteditable],[translate="no"]'
  function change(node, key, read, write) {
    const source = read()
    if (!source) return
    const id = source.trim().replace(/\s+/g, ' ')
    if (!Object.prototype.hasOwnProperty.call(dictionary, id)) return
    const output = source.replace(/\S[\s\S]*\S|\S/, () => dictionary[id])
    if (source === output) return
    if (!originals.has(node)) originals.set(node, new Map())
    originals.get(node).set(key, {source, output, read, write})
    write(output)
  }

  function restore() {
    for (const fields of originals.values()) {
      for (const {source, output, read, write} of fields.values()) {
        if (read() === output) write(source)
      }
    }
    originals.clear()
  }

  const observer = new MutationObserver(apply)
  function apply() {
    observer.disconnect()
    restore()
    document.querySelectorAll('header,header *,main,main *,footer,footer *').forEach(el => {
      if (el.closest(skip)) return
      for (const node of el.childNodes) {
        if (node.nodeType === 3) {
          change(node, 'text', () => node.data, value => { node.data = value })
        }
      }
      for (const name of attributes) {
        change(el, name, () => el.getAttribute(name), value => el.setAttribute(name, value))
      }
    })
    observer.observe(document.body, {
      subtree: true, childList: true, characterData: true, attributeFilter: attributes
    })
  }

  const previous = document.documentElement.lang
  document.documentElement.lang = locale
  apply()
  return () => {
    observer.disconnect()
    restore()
    document.documentElement.lang = previous
  }
}

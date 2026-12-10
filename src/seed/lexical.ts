// Tiny markdown-ish → Lexical JSON converter used only for seeding demo content.
// Supports: "## h2", "### h3", "- bullet", "1. numbered", "> quote", paragraphs, **bold**, [links](/url).

type Node = Record<string, unknown>

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

const textNode = (text: string, bold = false): Node => ({
  type: 'text',
  text,
  format: bold ? 1 : 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const formatted = (text: string): Node[] =>
  text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => (part.startsWith('**') && part.endsWith('**') ? textNode(part.slice(2, -2), true) : textNode(part)))

/** Inline text with **bold** and [links](/path). External links open in a new tab. */
const inline = (text: string): Node[] =>
  text
    .split(/(\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .flatMap((part) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (!link) return formatted(part)
      const external = /^https?:\/\//.test(link[2])
      return [
        {
          ...base,
          type: 'link',
          version: 3,
          fields: { linkType: 'custom', url: link[2], newTab: external },
          children: formatted(link[1]),
        },
      ]
    })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const toLexical = (source: string): any => {
  const children: Node[] = []
  let list: Node | null = null

  for (const raw of source.trim().split('\n')) {
    const line = raw.trim()
    const bullet = line.match(/^- (.*)/)
    const numbered = line.match(/^\d+\. (.*)/)

    if (bullet || numbered) {
      const listType = bullet ? 'bullet' : 'number'
      if (!list || list.listType !== listType) {
        list = { ...base, type: 'list', listType, start: 1, tag: bullet ? 'ul' : 'ol', children: [] }
        children.push(list)
      }
      const items = list.children as Node[]
      items.push({ ...base, type: 'listitem', value: items.length + 1, children: inline((bullet ?? numbered)![1]) })
      continue
    }
    list = null
    if (!line) continue

    if (line.startsWith('### ')) children.push({ ...base, type: 'heading', tag: 'h3', children: inline(line.slice(4)) })
    else if (line.startsWith('## ')) children.push({ ...base, type: 'heading', tag: 'h2', children: inline(line.slice(3)) })
    else if (line.startsWith('> ')) children.push({ ...base, type: 'quote', children: inline(line.slice(2)) })
    else children.push({ ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: inline(line) })
  }

  return { root: { ...base, type: 'root', children } }
}

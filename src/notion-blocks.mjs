// Converts the small Markdown subset used in wiki/ to Notion API blocks.
// Supported: #/##/### headings, paragraphs, - bullets, - [ ] / - [x] to-dos, 1. numbered items
// (nested by two spaces), "> 💡 text" callouts, "> text" quotes, --- dividers, pipe tables,
// and inline **bold**, *italic*, `code` and [text](https://…) links.

const MAX_TEXT = 2000;

export function richText(src) {
  const out = [];
  const push = (content, annotations = {}, link = null) => {
    for (let i = 0; i < content.length; i += MAX_TEXT)
      out.push({
        type: "text",
        text: { content: content.slice(i, i + MAX_TEXT), link: link ? { url: link } : null },
        annotations: { bold: false, italic: false, code: false, ...annotations },
      });
  };
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\w*])\*(?!\s)(.+?)\*(?![\w*])/g;
  let last = 0;
  for (const m of src.matchAll(re)) {
    if (m.index > last) push(src.slice(last, m.index));
    if (m[1] != null) push(m[1], { bold: true });
    else if (m[2] != null) push(m[2], { code: true });
    else if (m[3] != null) push(m[3], {}, /^https?:\/\//.test(m[4]) ? m[4] : null);
    else push(m[5], { italic: true });
    last = m.index + m[0].length;
  }
  if (last < src.length) push(src.slice(last));
  return out.map((t) => ({ ...t, text: { ...t.text, content: t.text.content.replace(/\\([$*_`[\]|])/g, "$1") } }));
}

const block = (type, text, extra = {}) => ({ object: "block", type, [type]: { rich_text: richText(text), ...extra } });
const LIST = /^(\s*)(?:([-*])\s+(?:\[([ xX])\]\s+)?|(\d+)\.\s+)(.*)$/;
const EMOJI = /^(\p{Extended_Pictographic}️?)\s+/u;
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim());

export function mdToBlocks(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks = [];
  const stack = []; // [{indent, block}] for nested list items
  let para = [];
  const flushPara = () => {
    if (para.length) blocks.push(block("paragraph", para.join("\n")));
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { flushPara(); stack.length = 0; continue; }

    const list = line.match(LIST);
    if (list) {
      flushPara();
      const [, ws, bullet, check, num, text] = list;
      const indent = ws.length;
      const b = check != null
        ? block("to_do", text, { checked: check.toLowerCase() === "x" })
        : block(num != null ? "numbered_list_item" : "bulleted_list_item", text);
      while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
      if (stack.length) {
        const parent = stack[stack.length - 1].block;
        (parent[parent.type].children ||= []).push(b);
      } else blocks.push(b);
      stack.push({ indent, block: b });
      continue;
    }
    stack.length = 0;

    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) { flushPara(); blocks.push(block(`heading_${h[1].length}`, h[2])); continue; }

    if (/^---+\s*$/.test(line)) { flushPara(); blocks.push({ object: "block", type: "divider", divider: {} }); continue; }

    if (line.startsWith(">")) {
      flushPara();
      const quoted = [];
      while (i < lines.length && lines[i].startsWith(">")) quoted.push(lines[i++].replace(/^>\s?/, ""));
      i--;
      const text = quoted.join("\n");
      const e = text.match(EMOJI);
      blocks.push(e
        ? block("callout", text.slice(e[0].length), { icon: { type: "emoji", emoji: e[1] }, color: "gray_background" })
        : block("quote", text));
      continue;
    }

    if (line.trim().startsWith("|") && lines[i + 1] && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      flushPara();
      const rows = [cells(line)];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(cells(lines[i++]));
      i--;
      const width = rows[0].length;
      blocks.push({
        object: "block",
        type: "table",
        table: {
          table_width: width,
          has_column_header: true,
          has_row_header: false,
          children: rows.map((r) => ({
            object: "block",
            type: "table_row",
            table_row: { cells: Array.from({ length: width }, (_, k) => richText(r[k] || "")) },
          })),
        },
      });
      continue;
    }

    para.push(line.trim());
  }
  flushPara();
  return blocks;
}

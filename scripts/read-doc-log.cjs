const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'docs/CHANGELOG.md');
const INDEX = path.join(ROOT, 'docs/changelog-index.json');
const VERSION = 1;
const digest = text => crypto.createHash('sha256').update(text).digest('hex');
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const FEATURES = {
  documentation: ['docs', 'documentation', 'tai lieu', 'nhat ky'],
  subtraction_river: ['subtraction_river', 'song phep tru', 'sông', 'sr_'],
  addition_village: ['addition_village', 'lang phep cong', 'av_'],
  gallery: ['gallery', 'thumbnail', 'anh modal', 'anh thu vien'],
  auth: ['oauth', 'google login', 'dang nhap', 'auth'],
  performance: ['performance', 'hieu nang', 'iphone', 'fps'],
  celebration: ['celebration', 'chinh phuc', 'firstcompletion'],
  asset: ['asset', 'prompt', 'texture', 'sprite'],
};
function parse(text) {
  const lines = text.split('\n');
  const starts = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; return; }
    if (!fenced) {
      const match = line.match(/^<a id="([^"]+)"[^>]*><\/a>\s*$/);
      if (match && !match[1].startsWith("doc-moved-")) starts.push({anchor: match[1], startLine: i + 1});
    }
  });
  if (new Set(starts.map(e => e.anchor)).size !== starts.length) throw Error('Duplicate log anchor');
  const entries = starts.map((entry, i) => {
    const endLine = i + 1 < starts.length ? starts[i + 1].startLine - 1 : lines.length;
    const body = lines.slice(entry.startLine - 1, endLine).join('\n');
    const metaMatch = body.match(/<!-- log-meta: (\{[^\n]*\}) -->/);
    let meta = {};
    if (metaMatch) {
      meta = JSON.parse(metaMatch[1]);
      if (!['open','in_progress','closed','historical'].includes(meta.status)) throw Error(`Invalid log status: ${entry.anchor}`);
      if (!Array.isArray(meta.features) || !Array.isArray(meta.ids)) throw Error(`Missing metadata arrays: ${entry.anchor}`);
      for (const key of ['eventDate','updatedAt']) if (meta[key] && !/^\d{4}-\d{2}-\d{2}(?:T[\d:.]+Z)?$/.test(meta[key])) throw Error(`Invalid ${key}: ${entry.anchor}`);
      if (meta.taskId && meta.taskId !== entry.anchor) throw Error(`Task ID/anchor mismatch: ${entry.anchor}`);
    }
    const title = body.split('\n').find(line => /^#{1,4} /.test(line))?.replace(/^#+ /, '') || entry.anchor;
    // Legacy import order is not chronology. Only title dates are hints; status is unknown.
    const iso = title.match(/20\d\d-\d\d-\d\d/)?.[0];
    const vn = title.match(/(\d{2})\/(\d{2})\/(20\d\d)/);
    const date = meta.eventDate || iso || (vn ? `${vn[3]}-${vn[2]}-${vn[1]}` : null);
    const bodyNormalized = normalize(body);
    const features = meta.features || Object.entries(FEATURES).filter(([, terms]) => terms.some(term => bodyNormalized.includes(normalize(term)))).map(([name]) => name);
    const ids = meta.ids || [...new Set(body.match(/\b(?:sr|av|nf)_\d{3}\b/g) || [])];
    return {...entry, endLine, title, taskId:meta.taskId || entry.anchor, eventDate:date, updatedAt:meta.updatedAt || date,
      dateConfidence:meta.eventDate ? 'explicit' : date ? 'legacy_title' : 'unknown',
      status:meta.status || 'unknown', decisionStatus:meta.decisionStatus || 'unknown',
      owner:meta.owner || null, features, ids, legacy:!metaMatch, contentHash:digest(body)};
  });
  return {version:VERSION, source:'docs/CHANGELOG.md', sourceHash:digest(text), entries};
}
function select(index, text, options = {}) {
  const lines = text.split('\n');
  const needle = normalize(options.feature || options.id || '');
  const alias = options.feature ? FEATURES[options.feature] : null;
  const terms = alias ? [options.feature, ...alias].map(normalize) : needle ? [needle] : [];
  const matches = index.entries.filter(entry => {
    const body = normalize(lines.slice(entry.startLine - 1, entry.endLine).join('\n'));
    const metadata = normalize([...entry.features,...entry.ids,entry.taskId,entry.title].join(' '));
    const relevant = !terms.length || terms.some(term => metadata.includes(term) || (entry.legacy || options.id) && body.includes(term));
    return relevant && (!options.status || entry.status === options.status);
  });
  const protectedEntry = e => ['open','in_progress'].includes(e.status) || e.decisionStatus === 'active';
  const eligible = matches.filter(e => protectedEntry(e) || (options.history || e.status !== 'historical' && e.decisionStatus !== 'superseded') && (!options.since || e.eventDate && e.eventDate.slice(0,10) >= options.since));
  const sorted = eligible.sort((a,b) => (b.updatedAt || '').localeCompare(a.updatedAt || '') || Number(['open','in_progress'].includes(b.status)) - Number(['open','in_progress'].includes(a.status)) || a.anchor.localeCompare(b.anchor));
  const chosen = [...new Map([...sorted.slice(0,options.limit || 3),...sorted.filter(protectedEntry)].map(e => [e.anchor,e])).values()];
  return {matches:matches.length, entries:chosen.map(entry => {
    const body = lines.slice(entry.startLine - 1, entry.endLine);
    const maxLines = options.maxLines || 60;
    let offset = 0;
    if (body.length > maxLines && terms.length) {
      const hit = body.findIndex(line => terms.some(term => normalize(line).includes(term)));
      if (hit >= 0) offset = Math.max(0, hit - 5);
    }
    return {...entry, excerptStartLine:entry.startLine + offset, excerptEndLine:Math.min(entry.endLine, entry.startLine + offset + maxLines - 1),
      truncated:body.length > maxLines, excerpt:body.slice(offset,offset + maxLines).join('\n')};
  })};
}
function getIndex(text, file = INDEX, checkOnly = false) {
  let existing;
  try { existing = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
  const expected = parse(text);
  const valid = existing?.version === VERSION && JSON.stringify(existing) === JSON.stringify(expected);
  if (checkOnly && !valid) throw Error('Log index missing/stale/corrupt. Run pnpm docs:log -- --build.');
  if (!valid && !checkOnly) fs.writeFileSync(file, JSON.stringify(expected,null,2) + '\n');
  return {index:valid ? existing : expected, rebuilt:!valid};
}
function cli(args) {
  const options = {};
  for (let i=0;i<args.length;i++) {
    const flag = args[i]; if (flag === '--') continue;
    if (['--build','--check','--history','--metadata'].includes(flag)) options[flag.slice(2)] = true;
    else if (['--feature','--id','--limit','--max-lines','--since','--status'].includes(flag)) {
      if (!args[i+1] || args[i+1].startsWith('--')) throw Error(`Missing value: ${flag}`);
      options[flag.slice(2).replace('-lines','Lines')] = args[++i];
    } else throw Error(`Unknown flag: ${flag}`);
  }
  if (options.feature && options.id) throw Error('Use either --feature or --id');
  options.limit = Number(options.limit || 3); options.maxLines = Number(options.maxLines || 60);
  if (!Number.isInteger(options.limit) || options.limit < 1 || options.limit > 20 || !Number.isInteger(options.maxLines) || options.maxLines < 5 || options.maxLines > 200) throw Error('limit must be 1–20; max-lines 5–200');
  if (options.since && !/^\d{4}-\d{2}-\d{2}$/.test(options.since)) throw Error('since must be YYYY-MM-DD');
  if (options.status && !['open','in_progress','closed','historical','unknown'].includes(options.status)) throw Error('Invalid status');
  const text = fs.readFileSync(SOURCE,'utf8');
  const {index,rebuilt} = getIndex(text,INDEX,options.check);
  if (options.build || options.check) { console.log(`${options.check ? 'PASS' : 'Built'}: ${index.entries.length} metadata entries; source SHA256 ${index.sourceHash}`); return; }
  if (!options.feature && !options.id) throw Error('Specify --feature or --id (or --build/--check)');
  const result = select(index,text,options);
  console.log(JSON.stringify({source:index.source, sourceHash:index.sourceHash, rebuilt, matches:result.matches,
    notice:'Legacy status/date may be unknown; verify owner. Open tasks and active decisions can exceed limit/since. Truncated excerpts are not complete evidence; read indicated range when needed.',
    entries:result.entries.map(e => options.metadata ? Object.fromEntries(Object.entries(e).filter(([key]) => key !== 'excerpt')) : e)},null,2));
}
module.exports = {parse,select,getIndex,normalize};
if (require.main === module) {try {cli(process.argv.slice(2));} catch(error) {console.error(error.message);process.exitCode=1;}}

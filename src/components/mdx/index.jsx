import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'
import { ArrowRight } from 'lucide-react'
import useLightImage from '../../lib/useLightImage'
// All components render nothing when data is missing; no fallback numbers exist anywhere.
export function Callout({ title, children }) {
  return <aside className="border-l-2 border-signal bg-surface px-5 py-4 my-6 font-sans text-base">{title && <p className="font-semibold mb-1">{title}</p>}{children}</aside>
}
export function Placeholder({ children }) {
  return <div className="border border-dashed border-muted/50 px-5 py-4 my-6 font-sans text-base text-muted"><strong className="text-ink">Placeholder.</strong> {children || 'Content for this section has not been written yet.'}</div>
}
export function Figure({ n, caption, children }) {
  return <figure className="my-8 font-sans">{children}{caption && <figcaption className="text-sm text-muted mt-2">{n && <span className="text-ink">Figure {n}. </span>}{caption}</figcaption>}</figure>
}
// data: [{ epoch, train, val }]
export function TrainingCurves({ data, label = 'Accuracy', n, caption }) {
  if (!data?.length) return null
  return <Figure n={n} caption={caption}><div className="h-72 border border-line p-3"><ResponsiveContainer>
    <LineChart data={data}><CartesianGrid stroke="#16224A" /><XAxis dataKey="epoch" stroke="#8D9BC2" /><YAxis stroke="#8D9BC2" label={{ value: label, angle: -90, position: 'insideLeft', fill: '#8D9BC2' }} />
    <Tooltip contentStyle={{ background: '#0A1330', border: '1px solid #16224A' }} /><Legend />
    <Line dataKey="train" name="Training" stroke="#5AA2FF" dot={false} /><Line dataKey="val" name="Validation" stroke="#7C5CFF" dot={false} strokeDasharray="5 3" /></LineChart>
  </ResponsiveContainer></div></Figure>
}
// labels: [..], matrix: rows = true class, cols = predicted
export function ConfusionMatrix({ labels, matrix, n, caption }) {
  if (!labels?.length || !matrix?.length) return null
  return <Figure n={n} caption={caption}><div className="overflow-x-auto"><table className="text-sm"><thead><tr><th></th>{labels.map((l) => <th key={l} className="px-2">{l}</th>)}</tr></thead>
    <tbody>{matrix.map((row, i) => { const sum = row.reduce((a, b) => a + b, 0) || 1; return <tr key={i}><th className="pr-3 text-right">{labels[i]}</th>
      {row.map((v, j) => <td key={j} className="text-center px-3 py-2" style={{ background: `rgba(90,162,255,${(v / sum) * 0.8})` }}>{v}</td>)}</tr> })}</tbody></table></div></Figure>
}
// columns: ['Model','Accuracy',...], rows: [[...], ...]
export function MetricsTable({ columns, rows, n, caption }) {
  if (!columns?.length || !rows?.length) return null
  return <Figure n={n} caption={caption}><div className="overflow-x-auto"><table><thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody></table></div></Figure>
}

// ---- Components for application (software) pages ----
// <FeatureGrid><Feature title="..." text="..." /></FeatureGrid>; an odd last card stretches to fill its row.
export function FeatureGrid({ children }) { return <div className="flex flex-wrap gap-4 my-6">{children}</div> }
export function Feature({ title, text }) {
  return <div className="grow basis-full sm:basis-[calc(50%-0.5rem)] border border-line bg-surface/60 rounded-md p-4"><p className="font-semibold text-ink">{title}</p>{text && <p className="text-sm text-muted mt-1">{text}</p>}</div>
}
// <Pipeline steps={[{ title, text }]} /> draws the flow of a system as connected steps.
export function Pipeline({ steps, n, caption }) {
  if (!steps?.length) return null
  return <Figure n={n} caption={caption}><ol className="border border-line bg-surface/40 rounded-md p-5 sm:p-6">{steps.map((s, i) => (
    <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
      {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-4 top-8 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-accent/60 to-violet/30" />}
      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-bg font-mono text-xs text-accent">{i + 1}</span>
      <div className="min-w-0 pt-1"><p className="text-ink font-medium leading-6">{s.title}</p>{s.text && <p className="text-sm text-muted mt-0.5">{s.text}</p>}</div>
    </li>))}</ol></Figure>
}
// <Screenshot src={importedImage} alt="..." caption="..." /> shows a placeholder until you pass an image.
// Charts and diagrams on a light background are shown in dark mode automatically. Add `raw` to show an image untouched.
export function Screenshot({ src, alt = '', n, caption, raw }) {
  const light = useLightImage(raw ? undefined : src)
  if (!src) return <Placeholder>Add a screenshot of the app here.</Placeholder>
  return <Figure n={n} caption={caption}><div className="border border-line rounded-md overflow-hidden isolate bg-bg">
    <img src={src} alt={alt} className={`block w-full transition-opacity duration-200 ${light === null ? 'opacity-0' : ''} ${light ? 'dark-chart' : ''}`} /></div></Figure>
}
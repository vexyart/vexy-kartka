import './styles.css'
// `tldraw` and `tldraw/tldraw.css` do not come from the npm registry. They
// resolve to the vendored copy under vendor/tldraw-3.15.6/ through the
// `file:` specifiers in package.json — see README "Why tldraw is vendored".
import 'tldraw/tldraw.css'
import { Tldraw } from 'tldraw'
import { type EnvironmentStatus, vexyEnvironments } from './vexyEnvironments'

const statusLabels: Record<EnvironmentStatus, string> = {
  ready: 'Ready',
  planned: 'Planned',
  research: 'Research',
}

function EnvironmentPanel() {
  return (
    <aside className="vexy-panel" aria-label="Vexy editing environments">
      <div className="vexy-panel__header">
        <p className="vexy-kicker">Vexy Kartka</p>
        <h1>Pluggable editing environments</h1>
        <p>
          A fork-development starter around tldraw 3.15.6 for vector drawings, future rich text, pixel rooms,
          and collaboration adapters.
        </p>
      </div>

      <div className="vexy-environment-list">
        {vexyEnvironments.map((environment) => (
          <article className="vexy-environment-card" key={environment.id}>
            <div className="vexy-environment-card__topline">
              <h2>{environment.name}</h2>
              <span className={`vexy-status vexy-status--${environment.status}`}>
                {statusLabels[environment.status]}
              </span>
            </div>
            <p>{environment.summary}</p>
            <ul>
              {environment.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </aside>
  )
}

// The tldraw canvas paints its own watermark. This app-level notice sits
// alongside it to satisfy the tldraw license: keep the "Made with tldraw"
// attribution visible and state that Vexy Kartka is not affiliated with
// tldraw Inc. Removing, hiding, or altering either mark breaks the license
// (README "Source and License Policy"), so this element must always render.
function LegalWatermarkNotice() {
  return (
    <div className="vexy-legal-notice" role="note" aria-label="Legal and watermark notice">
      <strong>Made with tldraw.</strong>
      <span> Vexy Kartka keeps the tldraw watermark visible and is not affiliated with tldraw Inc.</span>
    </div>
  )
}

export function App() {
  return (
    <main className="vexy-app">
      <section className="vexy-canvas-shell" aria-label="Vexy Kartka canvas">
        {/* `<Tldraw>` mounts the full editor. `persistenceKey` tells it to
            store the document in the browser's IndexedDB under this name, so a
            reload restores the last drawing. */}
        <Tldraw persistenceKey="vexy-kartka-starter" />
        <LegalWatermarkNotice />
      </section>
      <EnvironmentPanel />
    </main>
  )
}

export default function ValueSkeleton({ width = '100%', height = '1em' }: { width?: string; height?: string }) {
  return <span className="value-skeleton" style={{ width, height }} aria-hidden="true" />;
}

export function ApplicationCardSkeleton() {
  return <article className="application-card" aria-busy="true" aria-label="Loading application values">
    <header><h2><ValueSkeleton width="80%" /></h2><ValueSkeleton width="85px" height="24px" /></header>
    <div className="application-team"><ValueSkeleton width="38px" height="38px" /><div><ValueSkeleton width="130px" /><ValueSkeleton width="160px" /></div></div>
    <div className="application-stack"><ValueSkeleton width="85px" height="24px" /><ValueSkeleton width="70px" height="24px" /></div>
    <div className="application-metrics">{['Tests', 'Agent activity', 'Last updated'].map(label => <div key={label}><span>{label}</span><ValueSkeleton width="100px" /></div>)}</div>
    <div className="application-card-actions"><button className="secondary-action" disabled>Open Workspace</button><button className="secondary-action" disabled>Preview</button></div>
  </article>;
}

export function PlanValuesSkeleton() {
  return <div className="generated-plan-content" aria-busy="true" aria-label="Loading plan values">
    <h2><ValueSkeleton width="65%" /></h2><p><ValueSkeleton /><ValueSkeleton width="80%" /></p>
    <div className="plan-summary-grid">{['Project type', 'Complexity', 'Planned agents', 'Requirements'].map(label => <article key={label}><small>{label}</small><ValueSkeleton width="75%" height="22px" /></article>)}</div>
    <section className="generated-plan-section"><h3>Technology stack</h3>{[0, 1, 2].map(i => <p key={i}><ValueSkeleton width={`${90 - i * 15}%`} /></p>)}</section>
  </div>;
}

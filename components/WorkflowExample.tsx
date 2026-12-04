export function WorkflowExample() {
  return (
    <section className="workflow-example" aria-labelledby="workflow-example-title">
      <header>
        <p className="example-label">Illustrative workflow</p>
        <h2 id="workflow-example-title">A closing file with one outstanding item</h2>
        <p>A signed addendum arrives after the closing packet has been assembled.</p>
      </header>
      <dl className="example-stages">
        <div><dt>File coordinator</dt><dd>Attach the signed copy to the correct file and update the document checklist.</dd></div>
        <div><dt>Closing coordinator</dt><dd>Flag the changed packet for the closing owner before the scheduled handoff.</dd></div>
        <div><dt>Licensed reviewer</dt><dd>Confirm whether the document satisfies the condition and authorize the next step.</dd></div>
      </dl>
    </section>
  );
}

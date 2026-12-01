export default function ProjectFigure({ id }) {
  if (id === 'orbit')
    return (
      <figure className="project-figure orbit-figure">
        <div className="figure-label">
          Measured locally · 8,000 jobs per run
        </div>
        <div className="chart-heading">
          <strong>Worker scaling</strong>
          <span>Dispatches / second</span>
        </div>
        <div
          className="worker-chart"
          role="img"
          aria-label="Dispatch throughput with 1, 2, 4 and 8 workers was 361, 796, 997 and 1086 jobs per second in a local Docker benchmark."
        >
          {[
            [1, 361],
            [2, 796],
            [4, 997],
            [8, 1086],
          ].map(([workers, value]) => (
            <div className="chart-column" key={workers}>
              <span className="chart-value">{value.toLocaleString()}</span>
              <div className="bar-track">
                <div
                  className="chart-bar"
                  style={{ height: `${value / 11}%` }}
                />
              </div>
              <span className="chart-worker">
                {workers} {workers === 1 ? 'worker' : 'workers'}
              </span>
            </div>
          ))}
        </div>
        <figcaption>
          All workers and control-plane processes shared one Apple Silicon
          laptop.
        </figcaption>
      </figure>
    );
  if (id === 'onramp')
    return (
      <figure className="project-figure onramp-figure">
        <div className="figure-label">Workflow architecture</div>
        <div
          className="workflow"
          aria-label="A case passes through checks and investigation to an operator review. An action gateway validates any approved change."
        >
          <div className="workflow-step">
            <span>Case intake</span>
            <small>Identity and incident time</small>
          </div>
          <div className="workflow-branches">
            <div>
              <span>Policy checks</span>
              <small>Resolve known cases</small>
            </div>
            <div>
              <span>Investigation</span>
              <small>Read-only evidence tools</small>
            </div>
          </div>
          <div className="workflow-step">
            <span>Operator review</span>
            <small>Evidence, proposal, approval</small>
          </div>
          <div className="workflow-step gateway">
            <span>Action gateway</span>
            <small>Revalidate before a write</small>
          </div>
        </div>
        <figcaption>
          The action gateway revalidates policy, evidence, and approval before
          executing a proposed change.
        </figcaption>
      </figure>
    );
  return (
    <figure className="project-figure rivet-figure">
      <div className="figure-label">Write acknowledgement path</div>
      <div className="replica-client">Client sends a write</div>
      <div className="replica-nodes">
        <div className="replica leader">
          <small>Leader</small>
          <strong>Node A</strong>
          <span>Persist log</span>
        </div>
        <div className="replica">
          <small>Follower</small>
          <strong>Node B</strong>
          <span>Persist log</span>
        </div>
        <div className="replica">
          <small>Follower</small>
          <strong>Node C</strong>
          <span>Persist log</span>
        </div>
      </div>
      <div className="quorum-note">
        <span>Majority persisted</span>
        <span>Leader applied</span>
      </div>
      <p className="replica-result">
        Return success after quorum persistence and local application.
      </p>
      <figcaption>
        A majority requires two of three replicas. Each replica maintains its
        own log and snapshots.
      </figcaption>
    </figure>
  );
}

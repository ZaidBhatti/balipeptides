import { process } from '../data.js'

export default function Process() {
  return (
    <section id="process" className="wrap section reveal">
      <div className="sec-head">
        <div>
          <div className="sec-num">02 / VERIFICATION</div>
          <h2>How a batch gets cleared</h2>
        </div>
        <p className="sec-desc">Every lot passes the same four checkpoints before it's listed.</p>
      </div>

      <div className="process-grid">
        {process.map((s) => (
          <div className="step" key={s.step}>
            <div className="step-mono">{s.step}</div>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

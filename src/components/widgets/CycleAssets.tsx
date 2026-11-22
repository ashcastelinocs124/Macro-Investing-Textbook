import { useState } from 'react';
import { PHASES, RATINGS, SOURCES, SPANS, TREND_Y, cyclePath, phaseRows } from '../../lib/cycle-assets.js';

// Pick a phase of the business cycle; see which assets and stock sectors have tended to lead or lag in it.
export default function CycleAssets() {
	const [id, setId] = useState('early');
	const phase = PHASES.find((p) => p.id === id)!;
	const rows = phaseRows(id);

	return (
		<div className="not-content">
			<div className="macro-widget cycle-assets">
				<h3>Which assets lead in each phase?</h3>
				<p className="sub">Rules of thumb from history, not a forecast. No phase has looked the same every time.</p>
				<div role="group" aria-label="Phase of the cycle" className="cycle-pills">
					{PHASES.map((p) => (
						<button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => setId(p.id)}>
							{p.name}
						</button>
					))}
				</div>
				<svg viewBox="0 0 640 120" className="cycle-curve" role="img" aria-label={`Business cycle curve, ${phase.name} phase highlighted`}>
					<line x1={0} x2={640} y1={TREND_Y} y2={TREND_Y} className="trend" />
					{PHASES.map((p) => {
						const span = SPANS[p.id as keyof typeof SPANS];
						const on = p.id === id;
						return (
							<g key={p.id} onClick={() => setId(p.id)} className={on ? 'on' : undefined}>
								<path d={cyclePath(span)} className="seg" />
								<text x={(span[0] + span[1]) / 2} y={114} textAnchor="middle">{p.name}</text>
							</g>
						);
					})}
				</svg>
				<div className="cycle-econ" aria-live="polite">
					{phase.economy.map(([k, v]) => (
						<div key={k}><b>{k}</b>{v}</div>
					))}
				</div>
				<table className="cycle-table">
					<thead>
						<tr><th scope="col">Asset</th><th scope="col">Tended to</th><th scope="col">Why</th></tr>
					</thead>
					<tbody>
						{rows.map((r) => (
							<tr key={r.label}>
								<th scope="row">{r.label}</th>
								<td><span className={`chip ${r.rating}`}>{RATINGS[r.rating as keyof typeof RATINGS]}</span></td>
								<td>
									{r.why} <a href={SOURCES[r.source as keyof typeof SOURCES].url}>({SOURCES[r.source as keyof typeof SOURCES].label})</a>
								</td>
							</tr>
						))}
					</tbody>
				</table>
				<div className="cycle-sectors">
					<div><b className="lead">Sectors that led</b>{phase.sectors.led.join(', ')}</div>
					<div><b className="lag">Sectors that lagged</b>{phase.sectors.lagged.length ? phase.sectors.lagged.join(', ') : 'Not singled out in the sources'}</div>
				</div>
				<p className="asof">{phase.sectors.note} Sources: Fidelity (stock sectors since 1962; asset classes 1950–2025), World Gold Council (gold), EIA via FRED (oil).</p>
			</div>
		</div>
	);
}

// Which assets and stock sectors have tended to lead or lag in each phase of the business cycle.
// Rules of thumb from history, not a forecast. Every rating names its source.

export const SOURCES = {
	fidelitySectors: { label: 'Fidelity (2025)', url: 'https://www.fidelity.com/viewpoints/investing-ideas/sector-investing-business-cycle' },
	fidelityAssets: { label: 'Fidelity (2026)', url: 'https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fidelity/PAS-business-cycle.pdf' },
	wgc: { label: 'World Gold Council', url: 'https://www.gold.org/goldhub/research/gold-outlook-2023-global-economy-crossroads' },
	oilData: { label: 'EIA via FRED', url: 'https://fred.stlouisfed.org/series/MCOILWTICO' },
	fidelitySectorGrid: { label: 'Fidelity (2021)', url: 'https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/fixed-income/Business_Cycle_Sector_Approach.pdf' },
	fidelityInflation: { label: 'Fidelity', url: 'https://www.fidelity.com/sector-investing/sector-investment-strategies' },
	fidelityDefinitions: { label: 'Fidelity', url: 'https://institutional.fidelity.com/advisors/insights/spotlights/sector-investing' },
	gics: { label: 'MSCI', url: 'https://www.msci.com/our-solutions/indexes/gics' },
	salesAbroad: { label: 'FactSet via First Trust, 22 Sep 2026', url: 'https://www.ftportfolios.com/Commentary/MarketCommentary/2026/9/24/sp-500-index-international-revenue-by-sector' },
};

// The 11 stock sectors (GICS), grouped the way Fidelity groups them, with what moves each one.
// cycle: how the sector did against the whole US market in [early, mid, late, recession], 1962–2020
// (Fidelity 2021, Exhibit 7): 2 consistently better, 1 better but less consistently, 0 no clear pattern, -1 and -2 likewise worse.
// inflation: 'held' (Fidelity: materials, energy and real estate have done better against inflation) or
// 'squeezed' (Fidelity: inflation crimps technology and consumer discretionary margins late in the cycle).
// abroad: % of S&P 500 sector revenue from outside North America (FactSet, 22 Sep 2026).
export const SECTOR_GROUPS = [
	['rates', 'Interest-rate sensitive', 'Did best when interest rates were low, early in the cycle.'],
	['economy', 'Economically sensitive', 'Do well when the economy picks up.'],
	['inflation', 'Inflation-sensitive', 'Has done well as inflation builds late in the cycle.'],
	['defensive', 'Defensive', 'Sell things people keep buying in a recession, like toothpaste, electricity and medicine.'],
	['mixed', 'No clear pattern', 'Its mix of businesses changed in 2018, so past patterns are a weaker guide.'],
];

export const SECTORS = [
	{ name: 'Consumer discretionary', group: 'rates', holds: 'Carmakers, retailers, hotels and restaurants, homebuilders', cycle: [2, 0, -2, 1], rates: true, inflation: 'squeezed', abroad: 25.5 },
	{ name: 'Financials', group: 'rates', holds: 'Banks, insurers, asset managers, payment firms', cycle: [1, 0, 0, -2], rates: true, abroad: 22.6 },
	{ name: 'Real estate', group: 'rates', holds: 'REITs and property developers', cycle: [2, -1, 1, -2], rates: true, inflation: 'held', abroad: 21.9 },
	{ name: 'Industrials', group: 'economy', holds: 'Aerospace and defense, machinery, airlines, railroads', cycle: [2, 0, 0, -2], abroad: 30.5 },
	{ name: 'Information technology', group: 'economy', holds: 'Software, semiconductors (including AI chips), computers and phones', cycle: [1, 1, -1, -2], inflation: 'squeezed', abroad: 51.6 },
	{ name: 'Materials', group: 'economy', holds: 'Chemicals, metals and mining, building materials, packaging', cycle: [1, -2, 0, 0], inflation: 'held', commodities: true, abroad: 46.5 },
	{ name: 'Energy', group: 'inflation', holds: 'Oil and gas producers, refiners, pipelines', cycle: [-2, 0, 2, 0], inflation: 'held', commodities: true, abroad: 31.1 },
	{ name: 'Consumer staples', group: 'defensive', holds: 'Food, drinks, household goods, supermarkets', cycle: [0, -1, 1, 2], abroad: 23.7 },
	{ name: 'Health care', group: 'defensive', holds: 'Drugmakers, biotech, medical devices, health insurers', cycle: [-2, 0, 0, 2], abroad: 11.3 },
	{ name: 'Utilities', group: 'defensive', holds: 'Electricity, gas and water suppliers', cycle: [-2, -1, 1, 2], abroad: 1.8 },
	{ name: 'Communication services', group: 'mixed', holds: 'Telecoms, media and entertainment, search and social media', cycle: [0, 1, 0, -1], abroad: 36.8 },
];

export const ASSETS = [
	['stocks', 'Stocks'],
	['bonds', 'Government & high-quality bonds'],
	['highYield', 'High-yield bonds'],
	['cash', 'Cash'],
	['commodities', 'Commodities (oil)'],
	['gold', 'Gold'],
	['realEstate', 'Real estate (REITs)'],
];

export const RATINGS = { lead: 'Lead', mixed: 'Mixed', lag: 'Lag' };

const goldElsewhere = { rating: 'mixed', why: 'No clear pattern in the sources outside recessions', source: 'wgc' };

export const PHASES = [
	{
		id: 'early',
		name: 'Early',
		economy: [
			['Growth', 'Rebounds sharply from recession'],
			['Rates & credit', 'Low rates, credit easing'],
			['Typical length', 'About 1 year'],
		],
		assets: {
			stocks: { rating: 'lead', why: 'The best phase for stocks: over 20% a year on average', source: 'fidelitySectors' },
			bonds: { rating: 'mixed', why: 'Steady but modest returns', source: 'fidelityAssets' },
			highYield: { rating: 'lead', why: 'Riskier borrowers recover with the economy', source: 'fidelityAssets' },
			cash: { rating: 'lag', why: 'Rates are still low, so cash earns little', source: 'fidelityAssets' },
			commodities: { rating: 'mixed', why: 'Demand starts to recover', source: 'fidelityAssets' },
			gold: goldElsewhere,
			realEstate: { rating: 'lead', why: 'Low rates help property; the sector led early cycles', source: 'fidelitySectors' },
		},
		sectors: { led: ['Consumer discretionary', 'Financials', 'Real estate'], lagged: [], note: 'Consumer discretionary beat the market in every early cycle since 1962.' },
	},
	{
		id: 'mid',
		name: 'Mid',
		economy: [
			['Growth', 'Moderate and steady'],
			['Rates & credit', 'Strong credit growth; rates start to rise'],
			['Typical length', 'Nearly 3 years, the longest phase'],
		],
		assets: {
			stocks: { rating: 'lead', why: 'Still good, about 14% a year on average, but most corrections happen here', source: 'fidelitySectors' },
			bonds: { rating: 'mixed', why: 'Modest returns', source: 'fidelityAssets' },
			highYield: { rating: 'mixed', why: 'Modest returns', source: 'fidelityAssets' },
			cash: { rating: 'mixed', why: 'Earns more as rates rise', source: 'fidelityAssets' },
			commodities: { rating: 'mixed', why: 'Modest returns', source: 'fidelityAssets' },
			gold: goldElsewhere,
			realEstate: { rating: 'mixed', why: 'Not singled out in the sources', source: 'fidelitySectors' },
		},
		sectors: { led: ['Information technology (semiconductors and hardware, where AI chipmakers sit)'], lagged: [], note: 'No sector beat the market more than half the time in this phase.' },
	},
	{
		id: 'late',
		name: 'Late',
		economy: [
			['Growth', 'Peaks, then slows'],
			['Rates & inflation', 'Inflation and rates rise; the yield curve flattens or inverts'],
			['Typical length', 'About 18 months'],
		],
		assets: {
			stocks: { rating: 'mixed', why: 'Weaker, about 5% a year on average', source: 'fidelitySectors' },
			bonds: { rating: 'mixed', why: 'Modest returns', source: 'fidelityAssets' },
			highYield: { rating: 'lag', why: 'The weakest asset in the late-cycle data', source: 'fidelityAssets' },
			cash: { rating: 'mixed', why: 'Higher rates make cash pay more', source: 'fidelityAssets' },
			commodities: { rating: 'lead', why: 'The strongest asset in the late-cycle data', source: 'fidelityAssets' },
			gold: goldElsewhere,
			realEstate: { rating: 'mixed', why: 'Not singled out in the sources', source: 'fidelitySectors' },
		},
		sectors: { led: ['Energy', 'Utilities'], lagged: [], note: 'Investors tend to move away from assets that depend on a strong economy.' },
	},
	{
		id: 'recession',
		name: 'Recession',
		economy: [
			['Growth', 'Shrinks; profits fall'],
			['Rates & credit', 'Credit is scarce; the central bank cuts rates'],
			['Typical length', 'Just under a year'],
		],
		assets: {
			stocks: { rating: 'lag', why: 'The worst phase: down about 15% a year on average', source: 'fidelitySectors' },
			bonds: { rating: 'lead', why: 'The best asset: yields fall as rates are cut, so prices rise', source: 'fidelityAssets' },
			highYield: { rating: 'lag', why: 'Riskier borrowers may default, so these bonds fell', source: 'fidelityAssets' },
			cash: { rating: 'lead', why: 'Holds its value while riskier assets fall', source: 'fidelityAssets' },
			commodities: { rating: 'lag', why: 'Demand falls: oil crashed in 2008 and 2020', source: 'oilData' },
			gold: { rating: 'lead', why: 'Rose in five of the last seven US recessions', source: 'wgc' },
			realEstate: { rating: 'lag', why: 'Sensitive to rates and credit; lagged in recessions', source: 'fidelitySectors' },
		},
		sectors: { led: ['Consumer staples', 'Utilities', 'Health care'], lagged: ['Financials', 'Industrials', 'Information technology', 'Real estate'], note: 'People keep buying necessities, so these "defensive" sectors hold up better.' },
	},
];

/** Table rows for a phase, in ASSETS order: [label, rating, why, source]. */
export function phaseRows(id) {
	const phase = PHASES.find((p) => p.id === id);
	if (!phase) throw new Error(`Unknown phase: ${id}`);
	return ASSETS.map(([key, label]) => ({ label, ...phase.assets[key] }));
}

// The cycle drawing: one wave across a 640-wide box, peaking in "mid" and crossing the trend line where "recession" starts.
export const SPANS = { early: [0, 160], mid: [160, 400], late: [400, 530], recession: [530, 640] };
export const TREND_Y = 58;
export const cycleY = (x) => TREND_Y - 40 * Math.cos(((x - 280) / 1000) * 2 * Math.PI);

/** SVG path for one phase's stretch of the curve. */
export function cyclePath([from, to], step = 4) {
	let d = '';
	for (let x = from; x <= to; x += step) d += `${x === from ? 'M' : 'L'}${x} ${cycleY(x).toFixed(1)}`;
	return d;
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHASES, ASSETS, RATINGS, SOURCES, SECTORS, SECTOR_GROUPS, SPANS, TREND_Y, cycleY, phaseRows } from '../src/lib/cycle-assets.js';

test('every phase rates every asset with a known rating, a reason and a source', () => {
	assert.deepEqual(PHASES.map((p) => p.id), ['early', 'mid', 'late', 'recession']);
	for (const p of PHASES) {
		for (const [key] of ASSETS) {
			const a = p.assets[key];
			assert.ok(a, `${p.id} is missing ${key}`);
			assert.ok(a.rating in RATINGS, `${p.id}.${key} rating`);
			assert.ok(a.why.length > 10, `${p.id}.${key} reason`);
			assert.ok(SOURCES[a.source]?.url.startsWith('https://'), `${p.id}.${key} source`);
		}
		assert.ok(p.sectors.led.length > 0, `${p.id} has leading sectors`);
		assert.equal(p.economy.length, 3);
	}
});

test('the rotation matches the sources: stocks lead early, bonds lead in recessions', () => {
	const rating = (phase, asset) => PHASES.find((p) => p.id === phase).assets[asset].rating;
	assert.equal(rating('early', 'stocks'), 'lead');
	assert.equal(rating('recession', 'stocks'), 'lag');
	assert.equal(rating('recession', 'bonds'), 'lead');
	assert.equal(rating('late', 'commodities'), 'lead');
	assert.ok(PHASES.find((p) => p.id === 'recession').sectors.lagged.includes('Information technology'));
});

test('phaseRows follows the ASSETS order and rejects unknown phases', () => {
	const rows = phaseRows('mid');
	assert.deepEqual(rows.map((r) => r.label), ASSETS.map(([, label]) => label));
	assert.throws(() => phaseRows('boom'));
});

test('the curve rises through early, peaks in mid, and dips below trend in recession', () => {
	const peakX = [...Array(641).keys()].reduce((best, x) => (cycleY(x) < cycleY(best) ? x : best), 0);
	assert.ok(peakX > SPANS.mid[0] && peakX < SPANS.mid[1], `peak at ${peakX}`);
	assert.ok(cycleY(SPANS.early[0]) > cycleY(SPANS.early[1]), 'early rises (y falls on screen)');
	assert.ok(Math.abs(cycleY(SPANS.recession[0]) - TREND_Y) < 1, 'crosses trend where recession starts');
	assert.ok(cycleY(SPANS.recession[1]) > TREND_Y, 'below trend in recession');
});

test('the 11 sectors each have a group, four phase marks and a sales-abroad share', () => {
	assert.equal(SECTORS.length, 11);
	const groups = SECTOR_GROUPS.map(([id]) => id);
	for (const s of SECTORS) {
		assert.ok(groups.includes(s.group), `${s.name} group`);
		assert.equal(s.cycle.length, 4, `${s.name} phases`);
		assert.ok(s.cycle.every((v) => [-2, -1, 0, 1, 2].includes(v)), `${s.name} marks`);
		assert.ok(s.abroad >= 0 && s.abroad <= 100, `${s.name} abroad`);
		assert.ok([undefined, 'held', 'squeezed'].includes(s.inflation), `${s.name} inflation`);
	}
	for (const id of groups) assert.ok(SECTORS.some((s) => s.group === id), `${id} has a sector`);
});

test('the sector grid agrees with each phase\'s leading and lagging sectors', () => {
	const mark = (label, i) => SECTORS.find((s) => label.startsWith(s.name))?.cycle[i];
	PHASES.forEach((p, i) => {
		for (const label of p.sectors.led) assert.ok(mark(label, i) > 0, `${p.id}: ${label} led`);
		for (const label of p.sectors.lagged) assert.ok(mark(label, i) < 0, `${p.id}: ${label} lagged`);
	});
});

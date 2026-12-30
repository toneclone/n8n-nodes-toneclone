import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Run only the checked-in templates, outside the community node package.
function run(template, ...items) {
	const workflow = JSON.parse(
		readFileSync(new URL('../workflows/' + template + '.json', import.meta.url), 'utf8'),
	);
	const name = template === 'blog' ? 'Check article' : 'Prepare follow-up';
	const code = workflow.nodes.find((n) => n.name === name).parameters.jsCode;
	const result = runInNewContext(
		`(()=>{ ${code} })()`,
		{ $input: { all: () => items.map((json) => ({ json })) } },
		{ timeout: 1000 },
	);
	return structuredClone(result);
}
const meeting = (id, text) => ({
	meeting_uuid: id,
	meeting_topic: '[Follow-up] Workshop',
	summary_content: text,
	id,
	title: '[Follow-up] Workshop',
	summary_markdown: text,
});
for (const f of ['zoom', 'granola']) {
	test(f + ' preserves original indexes across pending meetings', () => {
		const rows = run(f, meeting('a', 'First'), meeting('b', ' '), meeting('c', 'Third'));
		assert.deepEqual(
			rows.map((r) => [r.json.key, r.json.summary, r.pairedItem.item]),
			[
				[f + ':a', 'First', 0],
				[f + ':c', 'Third', 2],
			],
		);
		assert.deepEqual(run(f, meeting('b', '')), []);
	});
	test(f + ' rejects oversized summaries', () =>
		assert.throws(() => run(f, meeting('a', 'x'.repeat(8001))), /8,000/),
	);
}
test('Zoom prefers unified content, then edited fields without stale steps', () => {
	const legacy = {
		...meeting('a', ''),
		edited_summary: {
			summary_overview: 'Updated',
			summary_details: 'Plan',
			next_steps: ['Review'],
		},
		next_steps: ['Outdated'],
	};
	assert.deepEqual(
		run('zoom', legacy, { ...legacy, summary_content: 'Current' }).map((r) => r.json.summary),
		['Updated\nPlan\nReview', 'Current'],
	);
});
for (const marker of ['[&#8230;]', '&hellip;', '&#x2026;', '[&amp;#8230;]']) {
	test('RSS blocks trailing ' + marker, () => {
		const content = 'Full article. '.repeat(20);
		assert.throws(
			() => run('blog', { content }, { content: content + marker }),
			/Check the RSS item/,
		);
		assert.equal(run('blog', { content: marker + content }, { content }).length, 2);
	});
}

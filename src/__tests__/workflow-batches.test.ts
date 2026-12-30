import { runInNewContext } from 'node:vm';
import zoom from '../../workflows/zoom.json';
import granola from '../../workflows/granola.json';
import blog from '../../workflows/blog.json';

// Exercise the exact Code node shipped in each template with n8n-shaped input.
function run(workflow: typeof zoom | typeof granola | typeof blog, ...items: object[]) {
	const name = workflow === blog ? 'Check article' : 'Prepare follow-up';
	const code = workflow.nodes.find((n) => n.name === name)?.parameters.jsCode;
	if (!code) throw new Error(name);
	return runInNewContext(
		`(() => { ${code} })()`,
		{
			$input: { all: () => items.map((json) => ({ json })) },
		},
		{ timeout: 1000 },
	);
}

const meeting = (id: string, summary: string) => ({
	meeting_uuid: id,
	meeting_topic: '[Follow-up] Workshop',
	summary_content: summary,
	id,
	title: '[Follow-up] Workshop',
	summary_markdown: summary,
});

describe.each([zoom, granola])('$name', (workflow) => {
	it('retains original indexes across pending meetings', () => {
		expect(
			run(workflow, meeting('a', 'First'), meeting('b', '  '), meeting('c', 'Third')),
		).toMatchObject([
			{ json: { summary: 'First' }, pairedItem: { item: 0 } },
			{ json: { summary: 'Third' }, pairedItem: { item: 2 } },
		]);
		expect(run(workflow, meeting('b', ''))).toEqual([]);
	});
	it('still rejects oversized summaries', () => {
		expect(() => run(workflow, meeting('a', 'x'.repeat(8001)))).toThrow('8,000');
	});
});
it('prefers unified Zoom content, then edited fields without stale steps or object coercion', () => {
	const legacy = {
		...meeting('a', ''),
		edited_summary: {
			summary_overview: 'Updated',
			summary_details: 'Plan',
			next_steps: ['Review'],
		},
		next_steps: ['Outdated'],
	};
	expect(run(zoom, legacy, { ...legacy, summary_content: 'Current' })).toMatchObject([
		{ json: { summary: 'Updated\nPlan\nReview' } },
		{ json: { summary: 'Current' } },
	]);
});
it.each(['[&#8230;]', '&hellip;', '&#x2026;', '[&amp;#8230;]'])(
	'blocks encoded RSS truncation %s',
	(marker) => {
		const content = 'Full article. '.repeat(20);
		expect(() => run(blog, { content }, { content: content + marker })).toThrow(
			'Check the RSS item',
		);
		expect(run(blog, { content: marker + content }, { content })).toHaveLength(2);
	},
);

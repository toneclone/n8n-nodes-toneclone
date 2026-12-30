import zoom from '../../workflows/zoom.json';
import granola from '../../workflows/granola.json';

type Step = { name: string; type: string; parameters: Record<string, unknown> };

describe.each([zoom, granola])('$name', workflow => {
	const raw = JSON.stringify(workflow);
	const nodes: Step[] = workflow.nodes;
	const connections: Record<string, { main: { node: string }[][] }> = workflow.connections;

	it('ships inactive with no account references, recipients or send action', () => {
		expect(workflow.active).toBe(false);
		expect(raw).not.toMatch(/"credentials"|"pinData"|@gmail\.com|"sendTo"/);
		const gmail = nodes.filter(n => n.type === 'n8n-nodes-base.gmail');
		expect(gmail).toHaveLength(1);
		expect(gmail[0].parameters).toMatchObject({ resource: 'draft', operation: 'create' });
		expect(new Set(nodes.map(n => n.name)).size).toBe(nodes.length);
		for (const node of nodes.filter(n => n.type.endsWith('Trigger'))) {
			const path = [node.name];
			while (connections[path[path.length - 1]]) {
				const next = connections[path[path.length - 1]].main[0][0].node;
				expect(path).not.toContain(next);
				path.push(next);
			}
			expect(path.slice(-4)).toEqual(['Prepare follow-up', 'Write follow-up', 'Create unsent draft', 'Review in Gmail']);
		}
	});

	it('keeps the practice run separate from API access', () => {
		expect(connections['Try fictional meeting'].main[0][0].node).toBe('Fictional summary');
		expect(connections['Fictional summary'].main[0][0].node).toBe('Prepare follow-up');
		const requests = nodes.filter(n => n.type.endsWith('.httpRequest'));
		expect(requests).toHaveLength(2);
		for (const request of requests) {
			expect(request.parameters.url).toMatch(/^=?https:\/\/(api\.zoom\.us|public-api\.granola\.ai)\//);
			expect(request.parameters.authentication).toBe('genericCredentialType');
		}
		expect(nodes.find(n => n.name === 'Write follow-up')?.parameters.personaId).toBe('');
	});
});

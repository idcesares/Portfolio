function textContent(node) {
	return node.type === 'text' ? node.value : (node.children ?? []).map(textContent).join('');
}

function wrapTables(parent) {
	for (const [index, node] of (parent.children ?? []).entries()) {
		if (node.type !== 'element') continue;

		if (node.tagName !== 'table') {
			wrapTables(node);
			continue;
		}
		if (parent.properties?.className?.includes('mp-table-wrap')) continue;

		const header = node.children.find((child) => child.tagName === 'thead');
		const columns = (header?.children ?? [])
			.flatMap((row) => row.children ?? [])
			.filter((cell) => cell.tagName === 'th')
			.map((cell) => textContent(cell).trim())
			.filter(Boolean);
		const caption = node.children.find((child) => child.tagName === 'caption');
		const label = (caption && textContent(caption).trim())
			|| (columns.length ? `Tabela: ${columns.join(', ')}` : 'Tabela');

		const classes = new Set(node.properties.className ?? []);
		classes.add('mp-table');
		node.properties.className = [...classes];
		parent.children[index] = {
			type: 'element',
			tagName: 'div',
			properties: {
				className: ['mp-table-wrap'],
				tabIndex: 0,
				role: 'region',
				ariaLabel: label,
			},
			children: [node],
		};
	}
}

export function rehypeMembraneTable() {
	return wrapTables;
}

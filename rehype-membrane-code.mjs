// Turns highlighted code and plain Markdown fences into Membrane code blocks:
//
//   <figure class="mp-code-block" data-theme="dark">
//     <div class="mp-code-block__header"><span>ts</span><button …>copy</button></div>
//     <pre tabindex="0"><code>…</code></pre>
//   </figure>
//
// The block is always dark, so data-theme="dark" lets the ghost copy button and
// the focus ring use their dark-mode tokens. The copy behavior lives in
// BaseLayout (one delegated listener) and confirms with MembranePalette.toast().

const COPY_ICON = {
	type: 'element',
	tagName: 'svg',
	properties: { viewBox: '0 0 24 24', className: ['mp-icon'], ariaHidden: 'true' },
	children: [
		{ type: 'element', tagName: 'rect', properties: { x: '8', y: '8', width: '12', height: '12', rx: '2' }, children: [] },
		{ type: 'element', tagName: 'path', properties: { d: 'M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' }, children: [] },
	],
};

const LANGUAGE_LABELS = {
	plaintext: 'texto',
	text: 'texto',
	sh: 'shell',
	bash: 'shell',
	zsh: 'shell',
	js: 'javascript',
	ts: 'typescript',
	py: 'python',
	md: 'markdown',
};

function walk(node, visit, parent, index) {
	visit(node, parent, index);
	node.children?.forEach((child, childIndex) => walk(child, visit, node, childIndex));
}

// rehype-pretty-code writes attribute names literally ('data-language'), other
// plugins in hast's camelCase ('dataLanguage'): read either.
function prop(node, name) {
	const props = node?.properties ?? {};
	const camel = name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
	return props[name] ?? props[camel];
}

function findChild(node, tagName) {
	return node.children?.find((child) => child.type === 'element' && child.tagName === tagName);
}

export function rehypeMembraneCode() {
	return (tree) => {
		walk(tree, (node, parent, index) => {
			if (node.type !== 'element') return;
			const highlighted = node.tagName === 'figure'
				&& prop(node, 'data-rehype-pretty-code-figure') !== undefined;
			const bare = node.tagName === 'pre' && parent && parent.tagName !== 'figure';
			if (!highlighted && !bare) return;

			const pre = highlighted ? findChild(node, 'pre') : node;
			const code = pre && findChild(pre, 'code');
			if (!pre || !code) return;

			const languageClass = code.properties.className?.find((name) => name.startsWith('language-'));
			const language = String(prop(code, 'data-language') ?? prop(pre, 'data-language') ?? languageClass?.slice(9) ?? 'plaintext');
			// Explicit language fences keep the existing source-code presentation.
			const plainText = bare && !languageClass && language === 'plaintext';
			const label = LANGUAGE_LABELS[language] ?? language;
			const figure = highlighted ? node : { type: 'element', tagName: 'figure', properties: {}, children: [pre] };

			// Shiki's theme name lands in data-theme, which Membrane reads as a theme switch.
			delete pre.properties['data-theme'];
			delete code.properties['data-theme'];
			figure.properties.className = ['mp-code-block'];
			figure.properties.dataTheme = 'dark';
			if (plainText) {
				figure.properties.dataWrap = '';
				delete pre.properties.tabIndex;
			} else {
				// Keep horizontally scrolling source code reachable by keyboard.
				pre.properties.tabIndex = 0;
				pre.properties.ariaLabel = `Código ${label}`;
			}

			const header = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['mp-code-block__header'] },
				children: [
					{ type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value: label }] },
					{
						type: 'element',
						tagName: 'button',
						properties: {
							type: 'button',
							className: ['mp-button'],
							dataVariant: 'ghost',
							dataSize: 'sm',
							...(plainText ? {} : { dataIconOnly: '' }),
							dataCopyCode: plainText ? 'text' : '',
							ariaLabel: plainText ? 'Copiar texto' : 'Copiar código',
						},
						children: plainText
							? [COPY_ICON, { type: 'text', value: 'Copiar texto' }]
							: [COPY_ICON],
					},
				],
			};

			figure.children.splice(figure.children.indexOf(pre), 0, header);
			if (bare) parent.children[index] = figure;
		});
	};
}

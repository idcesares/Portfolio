import { glob } from 'astro/loaders';
import { defineCollection, reference } from 'astro:content';
import type { SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { getMembraneCoverArtwork } from './utils/membrane-artwork';

// Covers can be Membrane artwork in public/, local images optimized by Astro,
// or remote URLs.
const entrySchema = ({ image }: SchemaContext) =>
	z
		.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()),
			img: z.union([z.string().refine((src) => Boolean(getMembraneCoverArtwork(src))), image(), z.url()]),
			img_alt: z.string().optional(),
			draft: z.boolean().default(false),
			// Perguntas frequentes para o JSON-LD de FAQPage. Opcional: entradas sem
			// `faq` não emitem o nó. As respostas aqui precisam repetir o texto visível
			// da seção de FAQ do conteúdo, senão o markup contradiz a página.
			faq: z
				.array(
					z.object({
						question: z.string(),
						answer: z.string(),
					})
				)
				.optional(),
		})
		.transform((data) => ({
			...data,
			updatedDate: data.updatedDate ?? data.publishDate,
		}));

export const collections = {
	work: defineCollection({
		loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/work" }),
		schema: entrySchema,
	}),
	blog: defineCollection({
		loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
		schema: entrySchema,
	}),
	themes: defineCollection({
		loader: glob({ pattern: '*.yaml', base: './src/content/themes' }),
		schema: z.object({
			title: z.string(),
			description: z.string(),
			work: z.array(reference('work')).min(1),
			blog: z.array(reference('blog')).default([]),
			project: z.string(),
		}),
	}),
};

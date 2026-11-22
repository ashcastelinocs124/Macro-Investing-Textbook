// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
	site: 'https://ashcastelinocs124.github.io',
	base: '/Macro-Investing-Textbook',
	integrations: [
		starlight({
			title: 'Global Macro Cookbook',
			description: 'A free, interactive textbook on how the global economy moves markets.',
			customCss: ['@fontsource/lato/400.css', '@fontsource/lato/400-italic.css', '@fontsource/lato/700.css', './src/styles/custom.css'],
			// The landing hero's "#parts" anchor points at a section in Landing.astro, which the validator can't see.
			plugins: [starlightLinksValidator({ exclude: ({ link }) => link === '#parts' })],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ashcastelinocs124/Macro-Investing-Textbook' }],
			components: { SocialIcons: './src/components/SocialIcons.astro', Hero: './src/components/LandingHero.astro' },
			sidebar: [
				{ label: 'Start here', items: [{ autogenerate: { directory: 'start-here' } }] },
				{ label: 'Part I · How the economy works', items: [{ autogenerate: { directory: 'part-1-economy' } }] },
				{
					label: 'Part II · Policy makers',
					// Listed by hand so the bank pages nest under chapter 4; their URLs stay /part-2-policy/central-banks/….
					// autogenerate matches the folder path on disk (with the space), not the URL slug.
					items: [
						'part-2-policy',
						{
							label: 'Central banks & monetary policy',
							items: [
								{ label: 'Overview', slug: 'part-2-policy/04-central-banks' },
								{ label: 'Central banks', items: [{ autogenerate: { directory: 'part-2-policy/Central banks' } }] },
							],
						},
						'part-2-policy/05-fiscal-policy',
					],
				},
				{
					label: 'Part III · The asset classes',
					// Listed by hand so the asset-class pages nest under chapter 6 (same pattern as Part II).
					items: [
						'part-3-assets',
						{
							label: 'The business cycle and the asset classes',
							items: [
								{ label: 'Overview', slug: 'part-3-assets/06-business-cycle-assets' },
								{ autogenerate: { directory: 'part-3-assets/Asset classes' } },
							],
						},
					],
				},
				{ label: 'Part IV · The global system', items: [{ autogenerate: { directory: 'part-4-global' } }] },
				{ label: 'Part V · Doing macro', items: [{ autogenerate: { directory: 'part-5-practice' } }] },
				{ label: 'Glossary', slug: 'glossary' },
			],
		}),
		react(),
	],
});

import { Fraunces, Inter, Merriweather, Mukta } from 'next/font/google';

/**
 * Self-hosted at build time by next/font: no request to Google and no
 * render-blocking stylesheet. Each font sets a --nf-* variable on <html>;
 * tailwind.css maps the site's --font-* names onto those.
 */

export const mukta = Mukta({
	subsets: ['latin'],
	weight: ['200', '300', '400', '500', '600', '700'],
	variable: '--nf-mukta',
	display: 'swap',
});

export const inter = Inter({
	subsets: ['latin'],
	variable: '--nf-inter',
	display: 'swap',
});

export const merryWeather = Merriweather({
	subsets: ['latin'],
	weight: ['300', '400', '700', '900'],
	variable: '--nf-merriweather',
	display: 'swap',
});

export const fraunces = Fraunces({
	subsets: ['latin'],
	axes: ['opsz'],
	variable: '--nf-fraunces',
	display: 'swap',
});

/** Every font's variable, for the <html> element. */
export const fontVariables = [mukta, inter, merryWeather, fraunces]
	.map((f) => f.variable)
	.join(' ');

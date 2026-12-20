# Vanilla Infinite Marquee

[![npm](https://img.shields.io/npm/v/vanilla-infinite-marquee.svg)](https://www.npmjs.com/package/vanilla-infinite-marquee)
[![npm downloads](https://img.shields.io/npm/dt/vanilla-infinite-marquee.svg)](https://www.npmjs.com/package/vanilla-infinite-marquee)
[![npm license](https://img.shields.io/npm/l/vanilla-infinite-marquee.svg)](https://www.npmjs.com/package/vanilla-infinite-marquee)

Infinite horizontal & vertical marquee: the animation runs in CSS, and a small JS layer sets it up.

- ⚡ Zero dependencies, CSS-driven animation
- ⚛️ **React / Next.js component**: SSR-safe, works with the App Router
- 🔷 TypeScript types included
- 📱 Separate mobile settings, destroy on mobile / desktop
- ♿ Respects `prefers-reduced-motion`, duplicates are hidden from screen readers

## **[Demo](https://codepen.io/Vahan0799/pen/MYeKYXJ)**

## Installation

```sh
npm install vanilla-infinite-marquee
# or
yarn add vanilla-infinite-marquee
```

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vanilla-infinite-marquee@2.0.0/infinite-marquee.css">
<script src="https://cdn.jsdelivr.net/npm/vanilla-infinite-marquee@2.0.0/infinite-marquee.umd.js"></script>
<script>
	new InfiniteMarquee({ element: '.marquee-container' });
</script>
```

Or as an ES module:

```html
<script type="module">
	import InfiniteMarquee from 'https://cdn.jsdelivr.net/npm/vanilla-infinite-marquee@2.0.0/infinite-marquee.mjs';

	new InfiniteMarquee({ element: '.marquee-container' });
</script>
```

## Styles

The styles are required for both the vanilla and the React version. Import them once:

```js
import 'vanilla-infinite-marquee/css';
```

Or from your CSS/SCSS:

```scss
@import 'node_modules/vanilla-infinite-marquee/infinite-marquee.css'; // OR
@import 'node_modules/vanilla-infinite-marquee/infinite-marquee.scss';
```

## Vanilla JS usage

```html
<div class="marquee-container">
	<p>Horizontal Marquee Item 1</p>
	<p>Horizontal Marquee Item 2</p>
</div>
```

```js
import InfiniteMarquee from 'vanilla-infinite-marquee';
import 'vanilla-infinite-marquee/css';

const marquee = new InfiniteMarquee({
	element: '.marquee-container',
	speed: 25000,
	smoothEdges: true,
	direction: 'right',
	spaceBetween: '15px',
	duplicateCount: 2,
	mobileSettings: {
		direction: 'left',
		speed: 20000
	},
	on: {
		beforeInit: () => console.log('Not Yet Initialized'),
		afterInit: () => console.log('Initialized')
	}
});

// Later
marquee.pause();
marquee.resume();
marquee.destroy();
```

## React / Next.js usage

The React component takes the same options as props, except `element` and `elementClass`.

```jsx
import InfiniteMarquee from 'vanilla-infinite-marquee/react';
import 'vanilla-infinite-marquee/css';

export default function Logos() {
	return (
		<InfiniteMarquee
			speed={25000}
			direction="right"
			spaceBetween="15px"
			duplicateCount={2}
			smoothEdges
			pauseOnHover
			mobileSettings={{ direction: 'left', speed: 20000 }}
			on={{ afterInit: () => console.log('Initialized') }}
			className="logos"
		>
			<img src="/logo-1.svg" alt="Logo 1" />
			<img src="/logo-2.svg" alt="Logo 2" />
		</InfiniteMarquee>
	);
}
```

**Next.js (App Router):** the component is a Client Component that ships with `'use client'`, so you can render it from Server Components without wrapping it. Import the CSS once, for example in `app/layout.tsx`:

```tsx
import 'vanilla-infinite-marquee/css';
```

The marquee renders on the server too. Mobile-only settings apply after hydration.

### Vertical marquee

```jsx
<InfiniteMarquee direction="top" speed={5000} gap={{ horizontal: '25px', vertical: '40px' }}>
	<p>Vertical Item 1</p>
	<p>Vertical Item 2</p>
</InfiniteMarquee>
```

### Controlling playback

```jsx
import { useRef, useState } from 'react';
import InfiniteMarquee from 'vanilla-infinite-marquee/react';

function Ticker() {
	const [paused, setPaused] = useState(false);
	const marquee = useRef(null);

	return (
		<>
			{/* Controlled */}
			<button onClick={() => setPaused(p => !p)}>Toggle</button>
			<InfiniteMarquee paused={paused}>...</InfiniteMarquee>

			{/* Imperative */}
			<button onClick={() => marquee.current.pause()}>Pause</button>
			<InfiniteMarquee ref={marquee}>...</InfiniteMarquee>
		</>
	);
}
```

### React-only props

| Prop                | Type      | Description                                                              |
|:--------------------|:----------|:-------------------------------------------------------------------------|
| `paused`            | `boolean` | Controlled pause state (`pauseOnHover` still works on top of it)         |
| `ref`               | `object`  | `{ element, pause(), resume() }`                                         |
| any `div` attribute | —         | `className`, `style`, `id`, `onClick`, … are passed to the root element  |

## Options

| Option                   | Type                                    | Default                                  | Description                                                                                          |
|:-------------------------|:----------------------------------------|:-----------------------------------------|:-----------------------------------------------------------------------------------------------------|
| `element`                | `string`, `HTMLElement`, `HTMLElement[]`, `NodeList` | —                           | Selector or element(s). **Vanilla only**                                                             |
| `direction`              | `string`                                | `"left"`                                 | Direction of Marquee animation, `"left"`, `"right"`, `"top"`, `"bottom"`                             |
| `spaceBetween`           | `string`                                | `"0px"`                                  | Gaps to be used **ONLY** for `"left"` or `"right"` direction                                         |
| `gap`                    | `object`                                | `{ vertical: "5px", horizontal: "0px" }` | Gaps to be used **ONLY** for `"top"` or `"bottom"` direction                                         |
| `speed`                  | `number`                                | `10000`                                  | Duration of one loop in `ms` (higher is slower)                                                      |
| `smoothEdges`            | `boolean`                               | `false`                                  | Fade out the edges                                                                                   |
| `fullContainer`          | `boolean`                               | `false`                                  | Fill the full width of the container (**DESKTOP**), **ONLY** for `"left"` or `"right"` direction     |
| `fullContainerWidth`     | `number`                                | `100`                                    | Minimum width of each copy in `%`, used with `fullContainer`                                         |
| `pauseOnHover`           | `boolean`                               | `false`                                  | Pause animation on hover (**DESKTOP**)                                                               |
| `destroyOnDesktop`       | `boolean`                               | `false`                                  | Revert the Marquee structure and animation on desktop                                                |
| `destroyOnMobile`        | `boolean`                               | `false`                                  | Revert the Marquee structure and animation on mobile                                                 |
| `debugging`              | `boolean`                               | `false`                                  | Log each event of the Marquee lifecycle to the console                                               |
| `duplicateCount`         | `number`                                | `1`                                      | How many copies of the content are added for the continuous flow                                     |
| `duplicateInnerElements` | `boolean`                               | `true`                                   | Duplicate the ***Marquee Items*** inside the container, change to `false` if they're overlapping     |
| `breakpointSize`         | `number`                                | `1023`                                   | `max-width` breakpoint (px) that separates mobile from desktop                                       |
| `mobileSettings`         | `object`                                | `{}`                                     | Mobile overrides for `spaceBetween`, `gap`, `speed` and `direction` (the scroll axis always follows the desktop `direction`, so a mobile `direction` can only reverse it) |
| `elementClass`           | `string`                                | `"marquee-container"`                    | Not used anymore, kept for backwards compatibility                                                   |
| `on`                     | `object`                                | `{}`                                     | Object with the callback functions below                                                             |
| `beforeInit`             | `function`                              | —                                        | Called before marquee initialization                                                                 |
| `afterInit`              | `function`                              | —                                        | Called after marquee initialization                                                                  |
| `pauseAnimation`         | `function`                              | —                                        | Called on pause                                                                                      |
| `resumeAnimation`        | `function`                              | —                                        | Called on resume                                                                                     |

## Methods (vanilla)

| Method        | Description                                                                          |
|:--------------|:-------------------------------------------------------------------------------------|
| `pause(el?)`  | Pause the animation (all elements, or only `el`)                                     |
| `resume(el?)` | Resume the animation (all elements, or only `el`)                                    |
| `destroy()`   | Restore the original DOM (children, classes, inline styles) and remove all listeners |

## TypeScript

Types are included for both entry points:

```ts
import InfiniteMarquee, { type InfiniteMarqueeOptions } from 'vanilla-infinite-marquee';
import type { InfiniteMarqueeProps, InfiniteMarqueeHandle } from 'vanilla-infinite-marquee/react';
```

## What's new in 2.0.0

- **React component**: `vanilla-infinite-marquee/react`, SSR-safe and ready for the Next.js App Router
- **`destroy()` method**, and destroy now fully restores the original DOM: children, classes and inline styles
- **Fixed** items overlapping when the content was wider than `fullContainerWidth`
- **Fixed** event listeners piling up on resize and on re-initialization
- **Fixed** a flash of the marquee when starting on a screen where it is destroyed
- `element` now also accepts a `NodeList`
- UMD build for `<script>` tags: `infinite-marquee.umd.js`

## License

MIT © Vahan Baghdasaryan

<script lang="ts">
	import '@fontsource-variable/dm-sans/wght.css';
	import '@fontsource-variable/manrope/wght.css';
	import '../app.css';
	import { asset } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={`${asset('favicon.svg')}?v=pixel`} />
</svelte:head>

{@render children()}

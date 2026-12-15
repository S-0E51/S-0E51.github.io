<script lang="ts">
	import { asset } from '$app/paths';
	import { onMount, type Snippet } from 'svelte';
	import type { DetailedProject } from '#lib/data/portfolio.js';

	let {
		project,
		introduction,
		repository
	}: {
		project: DetailedProject;
		introduction: Snippet;
		repository: Snippet;
	} = $props();

	const steps = [
		{
			id: 'capture',
			label: 'Capture',
			description: 'Start with a region of the screen, an image, or Japanese text you have copied.'
		},
		{
			id: 'recognize',
			label: 'Recognize',
			description:
				'Local OCR reads the image. Furigana stay above the sentence while you select a word in context.'
		},
		{
			id: 'lookup',
			label: 'Look up',
			description:
				'The vocabulary pane gives the base word and its meaning. The grammar pane explains the form used in the sentence.'
		}
	] as const;

	const original = $derived(asset(project.media.src));
	const previewSources = $derived(
		project.media.small
			? `${asset(project.media.small.src)} ${project.media.small.width}w, ${original} ${project.media.width}w`
			: undefined
	);

	let ready = $state(false);
	let open = $state(false);
	let imageFailed = $state(false);
	let active = $state<(typeof steps)[number]>(steps[0]);

	onMount(() => {
		ready = true;
	});
</script>

<div>
	<div class="min-w-0">
		{@render introduction()}
		<div class="mt-3.75 flex flex-wrap items-center gap-x-4.75 gap-y-0.75">
			{#if ready}
				<button
					class="reader-trigger"
					type="button"
					aria-expanded={open}
					aria-controls="sakatsu-steps sakatsu-workflow"
					onclick={() => (open = !open)}
				>
					{open ? 'Close workflow' : project.detailsLabel}
				</button>
			{:else}
				<a class="reader-trigger" href="#sakatsu-workflow-overview">
					{project.detailsLabel}
				</a>
			{/if}
			{@render repository()}
		</div>
	</div>

	<figure class="mt-3.75 min-w-0">
		<div>
			<div
				id="sakatsu-steps"
				class="[&:not([hidden])]:flex mb-1.5 max-w-full flex-wrap items-center gap-x-[clamp(2px,1.5vw,14px)]"
				role="group"
				aria-label="Workflow steps"
				hidden={!open}
			>
				{#each steps as step (step.id)}
					<button
						class="color-feedback min-h-11 min-w-13.5 cursor-pointer border-0 border-b-2 border-transparent bg-transparent px-[clamp(5px,1.2vw,10px)] py-1 font-body text-interface leading-[1.2] font-emphasis text-muted focus-visible:-outline-offset-3 aria-pressed:border-accent aria-pressed:text-accent"
						type="button"
						aria-pressed={active.id === step.id}
						onclick={() => (active = step)}>{step.label}</button
					>
				{/each}
			</div>

			<div
				class={[
					'relative overflow-hidden border border-proof-edge',
					imageFailed
						? 'grid min-h-24 place-items-center bg-surface p-3.75 text-action text-muted'
						: 'aspect-[604/248] bg-reader-ink'
				]}
			>
				<!-- Crop the original window to the sentence and lookup panes. -->
				<img
					class="absolute start-0 top-0 w-[105.96%] max-w-none -translate-x-[4.0625%] -translate-y-[23.5%] [&[hidden]]:hidden"
					src={original}
					srcset={previewSources}
					sizes="(min-width: 1040px) 67vw, 100vw"
					alt="Sakatsu Reader showing the selected phrase 座っていた and the vocabulary and grammar panes for 座る."
					width={project.media.width}
					height={project.media.height}
					decoding="async"
					fetchpriority="high"
					hidden={imageFailed}
					onerror={() => (imageFailed = true)}
				/>
				{#if imageFailed}
					<p>The screenshot could not load. The example is described in the caption.</p>
				{/if}
			</div>

			<div
				id="sakatsu-workflow"
				class="max-w-[67ch] pt-2.75 text-action leading-normal text-ink"
				aria-live="polite"
				aria-atomic="true"
				hidden={!open}
			>
				{#key active.id}
					<p class="motion-safe:animate-annotation">{active.description}</p>
				{/key}
			</div>
		</div>
		<figcaption
			class="mt-2 flex flex-wrap items-baseline justify-between gap-x-4.5 gap-y-0.75 text-label text-muted"
		>
			<p class="max-w-[67ch]">
				In Sakatsu Reader, selecting <span class="text-ink" lang="ja">座っていた</span> opens
				<span class="text-ink" lang="ja">座る</span> (“to sit”) and shows the verb form. Vocabulary data
				comes from Jitendex and JMdict.
			</p>
			<a class="inline-action" href={asset(project.media.src)}>Full screenshot</a>
		</figcaption>
	</figure>
</div>

<div id="sakatsu-workflow-overview">
	<noscript><p class="max-w-[65ch] py-2.5 text-muted">{project.workflow}</p></noscript>
</div>

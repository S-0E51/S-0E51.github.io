<script lang="ts">
	import { asset } from '$app/paths';
	import SakatsuExhibit from './SakatsuExhibit.svelte';
	import type { Project } from '#lib/data/portfolio.js';

	let { project }: { project: Project } = $props();
</script>

{#snippet repository()}
	{#if project.repositoryUrl}
		<a class="inline-action text-action font-bold" href={project.repositoryUrl} rel="external">
			Repository<span class="sr-only"> for {project.title}</span>
		</a>
	{/if}
{/snippet}

{#snippet introduction()}
	<header>
		<h3
			id={'project-' + project.slug}
			class={[
				"font-[Georgia,'Times_New_Roman',serif] font-bold text-balance",
				project.featured
					? 'text-[clamp(2rem,3.1vw,3.45rem)] leading-[1.04] tracking-[-0.047em]'
					: 'text-[clamp(1.6rem,1.9vw,2.05rem)] leading-[1.13] tracking-[-0.036em]'
			]}
		>
			{project.title}
		</h3>
		<p
			class="mt-2 flex flex-wrap items-baseline gap-x-3.25 gap-y-0.75 text-meta font-emphasis text-muted"
		>
			<span>{project.category}</span>
			<span class="inline-flex flex-wrap gap-x-2.75 gap-y-0.75">
				<span>{project.period}</span>
				<span class="inline-flex items-center gap-1.5 text-accent before:size-1 before:bg-current"
					>{project.status}</span
				>
			</span>
		</p>
		<p class={['mt-3.25 max-w-[61ch] text-pretty', project.featured && 'text-lead']}>
			{project.description}
		</p>
		{#if project.contribution}<p class="supporting-copy">{project.contribution}</p>{/if}
	</header>
{/snippet}

<article
	class={[
		'min-w-0 py-[clamp(17px,2.1cqw,31px)]',
		project.featured && 'work-wide:pe-[clamp(22px,2.9cqw,48px)]'
	]}
	aria-labelledby={'project-' + project.slug}
>
	{#if project.featured}
		<SakatsuExhibit {project} {introduction} {repository} />
	{:else}
		{@render introduction()}
		{#if project.media}
			{@const media = project.media}
			<figure class="mt-4.5 max-w-[33rem]">
				<div class="overflow-hidden border border-rule bg-proof">
					{#each [media.src, media.lightSrc] as source, index (source)}
						<img
							class={['w-full', index === 0 ? 'light:hidden' : 'dark:hidden']}
							src={asset(source)}
							alt={media.alt}
							width={media.width}
							height={media.height}
							loading="lazy"
							decoding="async"
						/>
					{/each}
				</div>
				<figcaption class="mt-2 text-caption text-muted">{media.caption}</figcaption>
			</figure>
		{:else}
			<p class="mt-3.5 max-w-[65ch] border-s-3 border-accent bg-surface px-4 py-3">
				{project.result}
			</p>
		{/if}
	{/if}

	{#if project.media}
		<div
			class={[
				'flex flex-wrap items-baseline gap-x-5 gap-y-1',
				project.featured ? 'mt-3 border-bs border-rule' : 'mt-2.5'
			]}
		>
			<details class="group open:min-w-0 open:basis-full">
				<summary class="min-h-11 text-action font-bold">
					{project.featured ? 'Implementation and testing' : project.detailsLabel}<span
						class="sr-only"
					>
						for {project.title}</span
					>
				</summary>
				<div
					class="mt-0.5 mb-3 max-w-[66ch] border-s border-rule ps-3.5 pt-2.5 pb-1.25 motion-safe:group-open:animate-disclosure"
				>
					<p>{project.workflow}</p>
					{#if project.history}<p class="mt-1.75 text-muted">{project.history}</p>{/if}
					<h4 class="mt-4.25 mb-1.75">Implementation</h4>
					<ul class="space-y-1.75 ps-[1.15rem]">
						{#each project.highlights as highlight (highlight)}<li>{highlight}</li>{/each}
					</ul>
					{#if project.experiment}
						<h4 class="mt-4.25 mb-1.75">Reading experiment</h4>
						<p>{project.experiment}</p>
					{/if}
					<h4 class="mt-4.25 mb-1.75">Technology</h4>
					<dl class="details-list">
						{#each project.technologyGroups as group (group.title)}
							<div>
								<dt>{group.title}</dt>
								<dd>{group.items.join(', ')}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</details>
			{#if !project.featured}{@render repository()}{/if}
		</div>
	{/if}
</article>

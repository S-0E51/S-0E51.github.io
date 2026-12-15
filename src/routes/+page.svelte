<script lang="ts">
	import { asset } from '$app/paths';
	import { onMount } from 'svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import {
		additionalExperience,
		education,
		profile,
		featuredProject,
		supportingProjects,
		technologyGroups,
		training
	} from '#lib/data/portfolio.js';

	type Theme = 'dark' | 'light';

	const navigation = [
		{ id: 'projects', label: 'Work' },
		{ id: 'resume', label: 'Resume' },
		{ id: 'contact', label: 'Contact' }
	] as const;

	const contactLinks = [
		{ label: 'Email', detail: profile.email, href: 'mailto:' + profile.email },
		{ label: 'LinkedIn', detail: profile.name, href: profile.linkedinUrl },
		{ label: 'GitHub', detail: 'Repositories', href: profile.githubUrl }
	];

	let currentSection = $state<string>('projects');
	let theme = $state<Theme>('dark');
	let themeReady = $state(false);
	let siteHeader: HTMLElement;

	function setTheme(nextTheme: Theme) {
		theme = nextTheme;
		document.documentElement.dataset.theme = nextTheme;
		const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
		const color = themeColor?.dataset[nextTheme];
		if (themeColor && color) themeColor.content = color;

		try {
			localStorage.setItem('portfolio-theme', nextTheme);
		} catch {
			// The selected colors still apply when browser storage is unavailable.
		}
	}

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
		themeReady = true;

		const sections = navigation
			.map(({ id }) => document.getElementById(id))
			.filter((section) => section !== null);
		let frame = 0;

		function updateCurrentSection() {
			frame = 0;
			const readingLine = siteHeader.getBoundingClientRect().height + 28;
			const nearBottom =
				window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

			currentSection = nearBottom
				? 'contact'
				: (sections.findLast((section) => section.getBoundingClientRect().top <= readingLine)?.id ??
					'projects');
		}

		function scheduleUpdate() {
			if (!frame) frame = requestAnimationFrame(updateCurrentSection);
		}

		const headerSize = new ResizeObserver(() => {
			// Enlarged text can move the theme controls onto a second line.
			document.documentElement.style.scrollPaddingBlockStart = `${siteHeader.offsetHeight + 18}px`;
			scheduleUpdate();
		});
		headerSize.observe(siteHeader);
		updateCurrentSection();
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', scheduleUpdate);
		window.addEventListener('hashchange', scheduleUpdate);
		return () => {
			headerSize.disconnect();
			document.documentElement.style.removeProperty('scroll-padding-block-start');
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
			window.removeEventListener('hashchange', scheduleUpdate);
			cancelAnimationFrame(frame);
		};
	});
</script>

<svelte:head>
	<title>{profile.name}</title>
	<meta
		name="description"
		content={`${profile.name}. Explore Sakatsu Reader, Unity editor tools, and the Right-to-Know senior capstone.`}
	/>
</svelte:head>

<a
	class="not-focus:sr-only focus:fixed focus:inset-s-3 focus:top-2.5 focus:z-5 focus:border focus:border-control focus:bg-surface focus:px-3.5 focus:py-2"
	href="#main">Skip to content</a
>

<header
	class="sticky top-0 z-3 flex min-h-[63px] flex-wrap items-center justify-between gap-x-[clamp(18px,3vw,48px)] gap-y-1 border-be border-rule bg-canvas px-gutter compact:min-h-[55px] compact:gap-x-[8px]"
	bind:this={siteHeader}
>
	<nav aria-label="Main navigation">
		<ul
			class="flex flex-wrap list-none items-stretch gap-x-[clamp(8px,1.5vw,25px)] p-0 compact:gap-x-[6px]"
		>
			{#each navigation as link (link.id)}
				<li>
					<a
						class="color-feedback flex min-h-[61px] min-w-[44px] items-center justify-center border-be-2 border-transparent px-1.25 text-action font-navigation text-muted no-underline hover:text-ink aria-[current=location]:border-accent aria-[current=location]:text-ink compact:min-h-[54px] compact:px-0 compact:text-[0.8125rem]"
						href={'#' + link.id}
						aria-current={currentSection === link.id ? 'location' : undefined}>{link.label}</a
					>
				</li>
			{/each}
		</ul>
	</nav>

	<div
		class="invisible ms-auto flex rounded-lg border border-control data-[ready]:visible"
		data-ready={themeReady || undefined}
		role="group"
		aria-label="Color theme"
	>
		<button
			type="button"
			class="theme-button rounded-s-[7px]"
			aria-pressed={theme === 'dark'}
			disabled={!themeReady}
			onclick={() => setTheme('dark')}
			aria-label="Dark mode"
		>
			<svg
				class="size-4.5 fill-none stroke-current stroke-[1.65] [stroke-linecap:round] [stroke-linejoin:round]"
				viewBox="0 0 24 24"
				aria-hidden="true"
				focusable="false"
			>
				<path d="M20.3 14a8.5 8.5 0 0 1-10.4-10.3A8.5 8.5 0 1 0 20.3 14Z" />
			</svg>
		</button>
		<button
			type="button"
			class="theme-button rounded-e-[7px] border-s border-rule"
			aria-pressed={theme === 'light'}
			disabled={!themeReady}
			onclick={() => setTheme('light')}
			aria-label="Light mode"
		>
			<svg
				class="size-4.5 fill-none stroke-current stroke-[1.65] [stroke-linecap:round] [stroke-linejoin:round]"
				viewBox="0 0 24 24"
				aria-hidden="true"
				focusable="false"
			>
				<circle cx="12" cy="12" r="4" />
				<path
					d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"
				/>
			</svg>
		</button>
	</div>
</header>

<main
	id="main"
	class="focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-accent"
	tabindex="-1"
>
	<header class="profile-masthead px-gutter py-[clamp(16px,1.6vw,28px)] compact:py-3.5">
		<a
			href="#top"
			class="grid w-fit max-w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[clamp(14px,2vw,32px)] text-ink no-underline compact:gap-x-3"
			aria-label={profile.name + ' — Back to top'}
		>
			<img
				class="row-span-3 aspect-square w-[clamp(84px,7vw,114px)] rounded-lg border border-control object-cover compact:row-span-2 compact:w-[clamp(52px,16vw,80px)]"
				src={asset('images/profile.jpg')}
				alt=""
				width="400"
				height="400"
				decoding="async"
			/>
			<h1 class="compact:text-profile-compact">{profile.name}</h1>
			<p class="mt-1.25 text-credential font-emphasis text-accent compact:text-credential-compact">
				B.S. in Computer Science · <span class="inline-block">Cybersecurity minor</span>
			</p>
			<p
				class="mt-1 max-w-[68ch] compact:col-span-full compact:mt-2.5 compact:text-[0.95rem] compact:leading-[1.4]"
			>
				{profile.currentWork}
			</p>
		</a>
	</header>

	<div class="@container/portfolio-content mx-gutter">
		<section
			id="projects"
			class="mt-(--work-opening-gap) [border-block-start:4px_double_var(--control)]"
			aria-labelledby="projects-title"
		>
			<h2
				id="projects-title"
				class="border-be border-rule py-2.5 text-panel-title font-heading tracking-[-0.02em]"
			>
				Selected work
			</h2>
			<div class="grid work-wide:grid-cols-[minmax(0,1fr)_minmax(17.5rem,0.42fr)]">
				<ProjectCard project={featuredProject} />
				<div
					class="min-w-0 divide-y divide-rule border-bs border-rule work-wide:border-bs-0 work-wide:border-s work-wide:ps-[clamp(22px,2.9cqw,48px)]"
				>
					{#each supportingProjects as project (project.slug)}
						<ProjectCard {project} />
					{/each}
				</div>
			</div>
		</section>

		<section id="technologies" class="section-divider" aria-labelledby="technologies-title">
			<h2 id="technologies-title" class="mb-[clamp(16px,2.3vw,30px)]">
				Technologies I've worked with
			</h2>
			<div class="panel-grid small-phone:grid-cols-1 work-spread:grid-cols-3">
				{#each technologyGroups as group (group.id)}
					<div class="panel-cell last:col-span-full">
						<h3 class="text-panel-title tracking-[-0.017em]">{group.title}</h3>
						<p class="mt-2 max-w-[58ch] text-muted">
							{group.items.map((item) => item.name).join(' · ')}
						</p>
					</div>
				{/each}
			</div>
		</section>

		<section id="resume" class="section-divider" aria-labelledby="resume-title">
			<h2 id="resume-title" class="mb-[clamp(16px,2.3vw,30px)]">Resume</h2>
			<div class="panel-grid compact:grid-cols-1">
				<section class="panel-cell" aria-labelledby="education-title">
					<h3 id="education-title" class="text-panel-title tracking-[-0.017em]">Education</h3>
					<ul class="mt-3.75 grid list-none gap-3.25 p-0">
						{#each education as entry (entry.institution)}
							<li class="resume-row">
								<div class="max-w-[65ch]">
									<h4>{entry.qualification}</h4>
									<p>{entry.institution}</p>
									{#if entry.detail}<p class="supporting-copy">{entry.detail}</p>{/if}
									{#if entry.coursework?.length}
										<details class="text-disclosure">
											<summary>Relevant coursework</summary>
											<dl class="details-list">
												{#each entry.coursework as group (group.area)}
													<div>
														<dt>{group.area}</dt>
														<dd>{group.courses.join(', ')}</dd>
													</div>
												{/each}
											</dl>
										</details>
									{/if}
								</div>
								<p class="text-meta text-muted tabular-nums">{entry.period}</p>
							</li>
						{/each}
					</ul>
				</section>
				<section class="panel-cell" aria-labelledby="experience-title">
					<h3 id="experience-title" class="text-panel-title tracking-[-0.017em]">
						Work experience
					</h3>
					<ul class="mt-3.75 grid list-none gap-3.25 p-0">
						{#each additionalExperience as entry (entry.role)}
							<li class="resume-row">
								<div class="max-w-[65ch]">
									<h4>{entry.role}</h4>
									<p>{entry.employer}</p>
									<p class="supporting-copy">{entry.summary}</p>
								</div>
								<p class="text-meta text-muted tabular-nums">{entry.period}</p>
							</li>
						{/each}
					</ul>
				</section>
				<section class="panel-cell" aria-labelledby="training-title">
					<h3 id="training-title" class="text-panel-title tracking-[-0.017em]">
						Additional training
					</h3>
					<ul class="mt-3.75 grid list-none gap-3.25 p-0">
						{#each training as entry (entry.title)}
							<li class="resume-row">
								<div class="max-w-[65ch]">
									<h4>
										<a href={entry.sourceUrl} rel="external">{entry.title}</a>
									</h4>
									<p>{entry.provider}</p>
									<p class="supporting-copy">{entry.description}</p>
								</div>
								<p class="text-meta text-muted tabular-nums">{entry.date}</p>
							</li>
						{/each}
					</ul>
				</section>
				<section class="panel-cell" aria-labelledby="interests-title">
					<h3 id="interests-title" class="text-panel-title tracking-[-0.017em]">
						Career interests
					</h3>
					<ul class="mt-3.75 grid list-none gap-1.5 p-0 text-muted">
						{#each profile.careerInterests as interest (interest)}
							<li
								class="flex items-center gap-2 before:h-1 before:basis-1 before:shrink-0 before:bg-accent"
							>
								{interest}
							</li>
						{/each}
					</ul>
				</section>
			</div>
			<div class="mt-3.25 flex flex-wrap gap-x-5 gap-y-1.75">
				<a class="inline-action" href="#projects">Back to selected work</a>
				<a class="inline-action" href="#about">About me</a>
				{#if profile.resumePath}
					<a class="inline-action" href={asset(profile.resumePath)} download>Download resume</a>
				{/if}
			</div>
		</section>

		<section id="contact" class="section-divider" aria-labelledby="contact-title">
			<h2 id="contact-title" class="mb-[clamp(16px,2.3vw,30px)]">About &amp; contact</h2>
			<div
				class="grid gap-5.75 work-wide:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] work-wide:items-start work-wide:gap-[clamp(24px,4cqw,69px)]"
			>
				<ul
					class="list-none p-0 work-wide:col-start-2 work-wide:row-start-1"
					aria-label="Contact options"
				>
					{#each contactLinks as link (link.label)}
						<li class="last:[&>a]:border-be">
							<a
								class="color-feedback grid min-h-12.25 grid-cols-[auto_minmax(0,1fr)] text-end no-underline items-center gap-2.5 border-bs border-rule px-2.75 py-1.75 hover:bg-surface"
								href={link.href}
								rel="external"
							>
								<strong>{link.label}</strong>
								<span class="wrap-anywhere text-muted underline">{link.detail}</span>
							</a>
						</li>
					{/each}
				</ul>
				<div
					id="about"
					class="grid max-w-[64ch] gap-2.75 work-wide:col-start-1 work-wide:row-start-1"
				>
					<h3 class="sr-only">About me</h3>
					{#each profile.about as paragraph (paragraph)}<p>{paragraph}</p>{/each}
				</div>
			</div>
		</section>

		<footer
			class="mt-[clamp(36px,5vw,71px)] flex flex-wrap items-center justify-between gap-2.5 border-bs border-rule pt-2.5 pb-4.5 text-caption text-muted"
		>
			<span>{profile.name}</span>
			<a class="inline-action" href="#top">Back to top</a>
		</footer>
	</div>
</main>

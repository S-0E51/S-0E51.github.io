import type { AssetPath } from '$app/types';

export interface ProjectMedia {
	src: AssetPath;
	lightSrc: AssetPath;
	width: number;
	height: number;
	alt: string;
	caption: string;
	// Optional narrower copies for small screens, same aspect ratio.
	small?: { src: AssetPath; lightSrc: AssetPath; width: number };
	// Link the image to its full-size file, for screenshots with readable detail.
	openFullSize?: boolean;
}

interface ProjectSummary {
	slug: string;
	title: string;
	category: string;
	period: string;
	status: string;
	description: string;
	contribution?: string;
	repositoryUrl: string | null;
}

export interface DetailedProject extends ProjectSummary {
	featured?: boolean;
	history?: string;
	detailsLabel: string;
	workflow: string;
	media: ProjectMedia;
	technologyGroups: { title: string; items: string[] }[];
	highlights: string[];
	experiment?: string;
}

interface ProjectNote extends ProjectSummary {
	featured?: false;
	media?: never;
	result: string;
}

export type Project = DetailedProject | ProjectNote;

export interface TechnologyGroup {
	id: string;
	title: string;
	items: { name: string }[];
}

export interface CourseworkGroup {
	area: string;
	courses: string[];
}

export interface EducationEntry {
	qualification: string;
	institution: string;
	period: string;
	detail?: string;
	coursework?: CourseworkGroup[];
}

export interface TrainingEntry {
	title: string;
	provider: string;
	date: string;
	description: string;
	sourceUrl: string;
}

export interface WorkExperience {
	role: string;
	employer: string;
	period: string;
	summary: string;
}

// Owner-provided details and public profile facts. Do not infer professional expertise.
const githubProfileUrl = 'https://github.com/S-0E51';

export const profile = {
	name: 'Shan Li Chin',
	githubUrl: githubProfileUrl,
	email: 'shanlichin@live.com',
	linkedinUrl: 'https://www.linkedin.com/in/shan-li-chin',
	currentWork:
		'I build and test desktop and web apps, including a tool for reading Japanese on screen.',
	about: [
		'I like finding small ways to make everyday tasks easier. Studying Japanese led me to build Sakatsu Reader so I could look up unfamiliar words without losing my place.',
		'Outside of programming, I draw, play games, and learn about Japanese language and culture.'
	],
	careerInterests: [
		'Software engineering',
		'Quality assurance',
		'Data analysis',
		'Information technology'
	],
	// A filename under static/, e.g. resume.pdf. Add the actual file before setting this.
	resumePath: null as AssetPath | null
};

// Broad labels cover the specialized tools described in individual projects.
const named = (...names: string[]) => names.map((name) => ({ name }));

export const technologyGroups: TechnologyGroup[] = [
	{
		id: 'languages',
		title: 'Programming',
		items: named('Python', 'JavaScript', 'TypeScript', 'Rust', 'C#', 'C', 'C++')
	},
	{
		id: 'development',
		title: 'Development',
		items: named('React', 'Svelte', 'Tauri', 'Unity', 'Flask', 'FastAPI', 'REST APIs', 'SQLite')
	},
	{
		id: 'qa',
		title: 'Quality assurance',
		items: named(
			'Playwright',
			'Test automation',
			'Regression testing',
			'Defect reproduction',
			'Root cause analysis'
		)
	},
	{
		id: 'data-ai',
		title: 'Data and AI',
		items: named(
			'NumPy',
			'PyTorch for model evaluation',
			'ONNX Runtime',
			'NLP',
			'Computer vision',
			'OCR'
		)
	},
	{
		id: 'systems',
		title: 'Systems and tools',
		items: named('Windows', 'Linux (WSL)', 'Git', 'Docker', 'PowerShell', 'GitHub Actions')
	},
	{
		id: 'security',
		title: 'Cybersecurity',
		items: named('Splunk', 'Wireshark', 'Nmap', 'Burp Suite')
	},
	{
		id: 'ai-tools',
		title: 'AI tools',
		items: named('Google Gemini', 'Claude', 'OpenAI Codex', 'Ollama', 'Unsloth')
	}
];

export const featuredProject: DetailedProject = {
	slug: 'sakatsu-reader',
	title: 'Sakatsu Reader',
	featured: true,
	category: 'Desktop app / Japanese study',
	description:
		'Capture Japanese text from a screen or image, then select a word to see what it means in the sentence.',
	contribution:
		'I built the Windows app, from local text recognition in Rust to the Svelte interface for dictionary and grammar lookup.',
	history:
		'The app grew from early experiments in recognizing Japanese on screen and learning vocabulary in context.',
	detailsLabel: 'See the workflow',
	workflow:
		'Select a region of the screen, open an image, or paste Japanese text. Recognized text appears with furigana. Select a word to see its dictionary entry and grammar, hear the pronunciation, or export it to Anki. Vocabulary data comes from Jitendex and JMdict.',
	media: {
		src: 'images/sakatsu-reader-dark.webp',
		lightSrc: 'images/sakatsu-reader-light.webp',
		width: 1280,
		height: 800,
		small: {
			src: 'images/sakatsu-reader-dark-640.webp',
			lightSrc: 'images/sakatsu-reader-light-640.webp',
			width: 640
		},
		openFullSize: true,
		alt: 'Sakatsu Reader window showing a Japanese sentence with furigana above it. One word is selected, and panels below list its dictionary meanings, an example sentence, and the grammar forms used.',
		caption:
			'The reader view: a sentence with furigana, and the vocabulary and grammar breakdown for the selected word. Dictionary data from Jitendex and JMdict.'
	},
	period: 'July 2026 – Present',
	technologyGroups: [
		{
			title: 'App stack & integration',
			items: ['Rust', 'Tauri', 'Svelte', 'TypeScript', 'Typed Rust/TypeScript IPC', 'AnkiConnect']
		},
		{
			title: 'Machine learning & NLP',
			items: [
				'ONNX Runtime',
				'Computer vision & OCR',
				'Japanese NLP',
				'Tokenization & parsing',
				'Machine translation'
			]
		},
		{
			title: 'Optional inference',
			items: ['Vision-language models', 'llama.cpp', 'GGUF']
		},
		{
			title: 'Evaluation & experiments',
			items: [
				'Python',
				'PyTorch',
				'Hugging Face Transformers',
				'Transformer embeddings',
				'LLM evaluation',
				'NumPy',
				'Translation quality evaluation',
				'SacreBLEU'
			]
		},
		{
			title: 'Testing & automation',
			items: ['Rust unit & integration tests', 'Playwright', 'GitHub Actions']
		}
	],
	highlights: [
		'Built a Rust core and Svelte/TypeScript interface with typed data contracts and screen and clipboard capture.',
		'Added contextual furigana, dictionary and grammar lookup, reference search, vocabulary tracking, pronunciation audio, and AnkiConnect export.',
		'Integrated local OCR and on-demand translation, with optional vision-language inference.',
		'Automated layout checks with Playwright and verified in Windows Sandbox that updates preserved settings and saved vocabulary.'
	],
	repositoryUrl: 'https://github.com/sakatsu-dev/sakatsu-reader',
	experiment:
		'I ran the same 119 Japanese reading cases twice. With more training examples, the model could compare candidate readings in 45 cases, up from 1. Neither run accepted a reading. This measures coverage. The cases mixed training and validation data, so they cannot establish accuracy.',
	status: 'In progress'
};

// Supporting work appears newest first. A project can stand on a verified result alone.
export const supportingProjects: Project[] = [
	{
		slug: 'unity-editor-tools',
		title: 'Unity Editor Tools',
		category: 'Editor extensions / Workflow automation',
		period: 'December 2026 – Present',
		status: 'In progress',
		description:
			'I built C# extensions to automate mesh processing, material edits, and physics setup. JSON backups let users restore the original meshes and materials.',
		result:
			'In one regression test, I verified that a fix reduced array index errors from 65 to 0.',
		repositoryUrl: null
	},
	{
		slug: 'right-to-know',
		title: 'Right-to-Know Demo',
		category: 'Web app / AI auditing',
		description:
			'Our four-person team built a demo that compares what language models say about personal data.',
		contribution:
			'As production lead, I built the React audit form, chat interface, and Flask API for Ollama and Open WebUI.',
		detailsLabel: 'See capstone details',
		workflow:
			'The audit sends one prompt to the configured models in parallel and summarizes their responses. Follow-up prompts include the conversation history. Model responses cannot confirm whether a person’s information appeared in training data.',
		media: {
			src: 'images/right-to-know-workflow.webp',
			lightSrc: 'images/right-to-know-workflow-light.webp',
			width: 1260,
			height: 720,
			alt: 'Illustration connecting a prompt to a model response and conversation history.',
			caption: 'The API connects the audit prompt and chat history to the model responses.'
		},
		period: 'August 2024 – April 2025',
		technologyGroups: [
			{
				title: 'App stack',
				items: ['React', 'JavaScript', 'Python', 'Flask', 'Tailwind CSS', 'Framer Motion']
			},
			{ title: 'LLM integration', items: ['LLM APIs', 'Ollama', 'Open WebUI'] }
		],
		highlights: [
			'Built the audit form that sends one prompt to several models in parallel and asks a model to summarize their answers.',
			'Added model selection, conversation history with each prompt, and loading and error states for Ollama and Open WebUI requests.'
		],
		repositoryUrl: `${githubProfileUrl}/Right-to-Know-Demo`,
		status: 'Senior capstone project'
	}
];

// Website summaries adapted from the owner-provided resume; the source PDF stays outside the site.
export const education: EducationEntry[] = [
	{
		qualification: 'Bachelor of Science in Computer Science',
		institution: 'Florida Atlantic University',
		period: 'August 2021 – August 2025',
		detail: 'Minor in Cybersecurity',
		// Selected completed courses from the owner-provided transcript, not proficiency ratings.
		coursework: [
			{
				area: 'Full-stack development',
				courses: [
					'Full-Stack Web Development',
					'Principles of Software Engineering',
					'Data Structures and Algorithm Analysis'
				]
			},
			{
				area: 'Data science & analysis foundations',
				courses: [
					'Introduction to Database Structures',
					'Stochastic Models for Computer Science',
					'Matrix Theory'
				]
			},
			{
				area: 'IT & security',
				courses: [
					'Computer Operating Systems',
					'Communication Networks',
					'Foundations of Cybersecurity',
					'Applied Cryptography and Security'
				]
			}
		]
	},
	{
		qualification: 'Associate of Arts',
		institution: 'Palm Beach State College',
		period: 'August 2018 – August 2021'
	}
];

export const training: TrainingEntry[] = [
	{
		title: 'Intro to Web Development',
		provider: 'CodePath',
		date: 'December 2024',
		description:
			'Built responsive pages and interactive interfaces with HTML, CSS, and JavaScript.',
		sourceUrl: 'https://www.codepath.org/courses/web-development'
	},
	{
		title: 'Intro to Cybersecurity',
		provider: 'CodePath',
		date: 'May 2024',
		description:
			'Studied common threats, cryptography, and basic defenses for networks and systems.',
		sourceUrl: 'https://www.codepath.org/courses/cybersecurity'
	}
];

export const additionalExperience: WorkExperience[] = [
	{
		role: 'Stockroom Associate',
		employer: 'Hollister',
		period: 'November 2021 – January 2022',
		summary:
			'Organized inventory, processed shipments and online orders, and supported store displays.'
	},
	{
		role: 'Sales Floor Associate',
		employer: 'Bed Bath & Beyond',
		period: 'November 2018 – June 2020',
		summary: 'Assisted customers, restocked shelves, maintained displays, and supported checkout.'
	}
];

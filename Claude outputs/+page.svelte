<script lang="ts">
    import { resolve } from '$app/paths';
    import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from '@lucide/svelte';

    type Project = {
        title: string;
        tag: string;
        tagStyle: string;
        description: string;
        stack: string[];
        href: string;
    };

    // Update these with your own projects, or point href at their real case-study pages.
    const projects: Project[] = [
        {
            title: 'Alpha Omega Realtors',
            tag: 'Portfolio',
            tagStyle: 'bg-orange-400 text-taupe-900',
            description:
                'A real-estate analytics app pairing a React front end with a FastAPI backend and a scikit-learn pricing model, built as a university capstone.',
            stack: ['React', 'FastAPI', 'scikit-learn', 'Python'],
            href: resolve('/portfolio')
        },
        {
            title: 'Language School Digitization Platform',
            tag: 'Work',
            tagStyle: 'bg-green-400 text-taupe-900',
            description:
                "A Moodle-integrated platform built with a university team for a language school's ed-tech rollout. Set up the infrastructure and timelines, and tracked down a deployment bug where data wasn't passing correctly between two parts of the system.",
            stack: ['Moodle', 'Infrastructure', 'Deployment'],
            href: resolve('/work')
        }
    ];

    // Swap for your actual stack.
    const skills = [
        { name: 'Python', style: 'border-purple-400 text-purple-200' },
        { name: 'React', style: 'border-red-400 text-red-200' },
        { name: 'TypeScript', style: 'border-orange-400 text-orange-200' },
        { name: 'FastAPI', style: 'border-yellow-400 text-yellow-200' },
        { name: 'scikit-learn', style: 'border-green-400 text-green-200' },
        { name: 'Svelte', style: 'border-blue-400 text-blue-200' },
        { name: 'Tailwind CSS', style: 'border-purple-400 text-purple-200' },
        { name: 'SQL', style: 'border-red-400 text-red-200' },
        { name: 'Git', style: 'border-orange-400 text-orange-200' }
    ];
</script>

<svelte:head>
    <title>Bennett Biju Mathew — Software Engineer</title>
    <meta
        name="description"
        content="Portfolio of Bennett Biju Mathew, an IT consulting and software engineering graduate."
    />
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden bg-taupe-900 text-taupe-100">
    <div
        class="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(var(--color-taupe-200)_1px,transparent_1px)] [background-size:22px_22px]"
    ></div>

    <div
        class="relative mx-auto flex max-w-6xl flex-col gap-14 px-6 py-20 md:flex-row md:items-center md:py-28 lg:px-8"
    >
        <div class="flex-1">
            <p class="font-instrument text-sm uppercase tracking-[0.3em] text-taupe-400">
                IT Consulting &amp; Software Engineering Graduate
            </p>
            <h1
                class="mt-4 font-instrument text-6xl italic leading-[1.05] text-taupe-50 sm:text-7xl lg:text-8xl"
            >
                Hey, I'm<br />Bennett.
            </h1>
            <p class="mt-6 max-w-md text-base text-taupe-300 sm:text-lg">
                I build full-stack products end to end — from FastAPI services and data models to
                the React and Svelte interfaces on top of them. Currently looking for my next
                graduate role.
            </p>

            <div class="mt-10 flex flex-wrap items-center gap-4">
                <a
                    href={resolve('/portfolio')}
                    class="group inline-flex items-center gap-2 rounded-full bg-taupe-50 px-6 py-3 font-instrument text-lg text-taupe-900 transition-colors hover:bg-orange-300"
                >
                    View my work
                    <ArrowUpRight
                        class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </a>
                <a
                    href={resolve('/contact')}
                    class="group inline-flex items-center gap-2 rounded-full border border-taupe-600 px-6 py-3 font-instrument text-lg text-taupe-100 transition-colors hover:border-blue-400 hover:text-blue-200"
                >
                    Get in touch
                    <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
                </a>
            </div>
        </div>

        <!-- Abstract blob illustration, standing in for a hero photo -->
        <div class="relative mx-auto aspect-square w-full max-w-sm flex-1 sm:max-w-md">
            <div class="absolute inset-0 rounded-[3rem] bg-taupe-800"></div>
            <div class="absolute inset-6 sm:inset-8">
                <div class="relative h-full w-full">
                    <div
                        class="absolute inset-x-4 top-0 h-2/3 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-purple-400 opacity-90 mix-blend-screen"
                    ></div>
                    <div
                        class="absolute inset-x-0 bottom-4 h-2/3 w-3/4 rounded-[40%_60%_70%_30%/50%_60%_30%_60%] bg-orange-400 opacity-90 mix-blend-screen"
                    ></div>
                    <div
                        class="absolute -right-2 top-1/4 h-2/5 w-2/5 rounded-[50%_50%_60%_40%/40%_60%_50%_50%] bg-yellow-400 opacity-90 mix-blend-screen"
                    ></div>
                    <div
                        class="absolute bottom-0 left-2 h-1/3 w-1/3 rounded-[45%_55%_65%_35%/55%_45%_55%_45%] bg-green-400 opacity-90 mix-blend-screen"
                    ></div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Selected work -->
<section class="border-t border-taupe-800 bg-taupe-900 px-6 py-20 lg:px-8">
    <div class="mx-auto max-w-6xl">
        <div class="flex flex-wrap items-end justify-between gap-4">
            <h2 class="font-instrument text-4xl italic text-taupe-50 sm:text-5xl">Selected work</h2>
            <a
                href={resolve('/portfolio')}
                class="group inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-taupe-400 hover:text-taupe-100"
            >
                View all
                <ArrowUpRight
                    class="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
            </a>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
            {#each projects as project}
                <a
                    href={project.href}
                    class="group flex flex-col gap-4 rounded-3xl border border-taupe-700 bg-taupe-800 p-8 transition-colors hover:border-taupe-400"
                >
                    <span
                        class="w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide {project.tagStyle}"
                    >
                        {project.tag}
                    </span>
                    <h3 class="font-instrument text-2xl italic text-taupe-50">{project.title}</h3>
                    <p class="text-sm leading-relaxed text-taupe-300">{project.description}</p>
                    <div class="mt-auto flex flex-wrap gap-2 pt-2">
                        {#each project.stack as tech}
                            <span class="rounded-full border border-taupe-600 px-3 py-1 text-xs text-taupe-300"
                                >{tech}</span
                            >
                        {/each}
                    </div>
                    <span class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-taupe-100">
                        View project
                        <ArrowUpRight
                            class="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </span>
                </a>
            {/each}
        </div>
    </div>
</section>

<!-- Toolkit -->
<section class="border-t border-taupe-800 bg-taupe-800/40 px-6 py-20 lg:px-8">
    <div class="mx-auto max-w-6xl">
        <h2 class="font-instrument text-4xl italic text-taupe-50 sm:text-5xl">Toolkit</h2>
        <p class="mt-3 max-w-lg text-sm text-taupe-400">A snapshot of what I've been building with lately.</p>

        <div class="mt-8 flex flex-wrap gap-3">
            {#each skills as skill}
                <span class="rounded-full border px-4 py-2 font-instrument text-base {skill.style}">
                    {skill.name}
                </span>
            {/each}
        </div>
    </div>
</section>

<!-- About -->
<section class="border-t border-taupe-800 bg-taupe-900 px-6 py-20 lg:px-8">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row">
        <div
            class="relative aspect-square w-40 shrink-0 overflow-hidden rounded-[45%_55%_60%_40%/55%_45%_55%_45%] sm:w-56"
        >
            <div class="absolute inset-0 bg-gradient-to-br from-purple-400 via-orange-400 to-yellow-300"></div>
        </div>
        <div class="max-w-xl">
            <p class="font-instrument text-sm uppercase tracking-[0.3em] text-taupe-400">About</p>
            <p class="mt-4 font-instrument text-2xl italic leading-snug text-taupe-100 sm:text-3xl">
                Hi, I'm Bennett — an IT consulting and software engineering graduate who likes taking a
                project from a rough idea to something people actually use. I've built real-estate
                analytics tools, wired up infrastructure for an ed-tech platform, and I'm always
                happiest debugging the part no one else wants to touch.
            </p>
        </div>
    </div>
</section>

<!-- Contact CTA -->
<section class="border-t border-taupe-800 bg-taupe-900 px-6 py-20 text-center lg:px-8">
    <div class="mx-auto max-w-2xl">
        <h2 class="font-instrument text-4xl italic text-taupe-50 sm:text-5xl">Let's talk</h2>
        <p class="mt-4 text-taupe-300">
            Open to graduate software engineering and IT consulting roles — reach out if you're hiring
            or just want to chat.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
                href="mailto:bennettbijumathew@gmail.com"
                class="group inline-flex items-center gap-2 rounded-full bg-taupe-50 px-6 py-3 font-instrument text-lg text-taupe-900 transition-colors hover:bg-blue-300"
            >
                <Mail class="size-4" />
                Email me
            </a>
            <a
                href={resolve('/contact')}
                class="group inline-flex items-center gap-2 rounded-full border border-taupe-600 px-6 py-3 font-instrument text-lg text-taupe-100 transition-colors hover:border-blue-400 hover:text-blue-200"
            >
                Contact page
                <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
            </a>
        </div>

        <div class="mt-10 flex items-center justify-center gap-5 text-taupe-400">
            <a href="https://github.com/" target="_blank" rel="noreferrer" class="hover:text-taupe-100" aria-label="GitHub">
                <Github class="size-5" />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" class="hover:text-taupe-100" aria-label="LinkedIn">
                <Linkedin class="size-5" />
            </a>
        </div>
        <p class="mt-3 text-xs text-taupe-600">Swap these social links for your own.</p>
    </div>
</section>

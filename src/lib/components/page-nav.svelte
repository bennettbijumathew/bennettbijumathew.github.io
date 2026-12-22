<script lang="ts">
    import { ArrowRight, CornerDownRight, Menu } from "@lucide/svelte";
	import { fade, fly, slide } from 'svelte/transition';
	import { page } from '$app/state';
    import { resolve } from '$app/paths';

    // Controls the state of the navigation panel being open / closed.
    let isPanelOpen = $state(false)

    function togglePanel() {
        isPanelOpen = !isPanelOpen
    }

    // List of Menu items
    type NavMenu = {
        link: string, 
        name: string,
        focusedStyle: string,
        unfocusedStyle: string
    }

    const navMenu: Map<string, NavMenu> = new Map([
        ["home", { 
            link: resolve('/'), 
            name: 'Home', 
            focusedStyle: 'bg-purple-400', 
            unfocusedStyle: 'border border-purple-500 group-hover:bg-purple-500' 
        }],
        ["skills", { 
            link: resolve('/skills'), 
            name: 'Skills', 
            focusedStyle: 'bg-red-400', 
            unfocusedStyle: 'border border-red-500 group-hover:bg-red-500' 
        }],
        ["portfolio", { 
            link: resolve('/portfolio'), 
            name: 'Portfolio', 
            focusedStyle: 'bg-orange-400', 
            unfocusedStyle: 'border border-orange-500 group-hover:bg-orange-500' 
        }],
        ["volunteering", { 
            link: resolve('/volunteering'), 
            name: 'Volunteering', 
            focusedStyle: 'bg-yellow-400', 
            unfocusedStyle: 'border border-yellow-500 group-hover:bg-yellow-500' 
        }],
        ["work", { 
            link: resolve('/work'), 
            name: 'Work', 
            focusedStyle: 'bg-green-400', 
            unfocusedStyle: 'border border-green-500 group-hover:bg-green-500' 
        }],
        ["contact", { 
            link: resolve('/contact'), 
            name: 'Contact', 
            focusedStyle: 'bg-blue-400', 
            unfocusedStyle: 'border border-blue-500 group-hover:bg-blue-500' 
        }],
    ])
</script>


<header class="
    fixed 
    top-outer 
    px-outer w-full 
    flex justify-between
">
    <a 
        href={resolve("/")}
        class="font-momo font-bold uppercase"
    >
        Bennett Biju Mathew 
    </a>
    
    <nav class="flex flex-row gap-6 font-momo uppercase font-bold">
        {#each navMenu as [key, item]}
            <a 
                href={item.link}
                onclick={togglePanel}
                class="
                  s 
                "
            > 
                {item.name} 
            </a>
        {/each}
    </nav>
</header>
<script lang="ts">
    import { MenuIcon } from "@lucide/svelte";
	import { slide } from 'svelte/transition';
    import { resolve } from '$app/paths';
    import { quintOut } from "svelte/easing";
    import { page } from "$app/state";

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
    px-outer   
    w-full h-header
    flex justify-between items-center
">
    <a 
        href={resolve("/")}
        class="font-momo font-bold uppercase"
    >
        Bennett Biju Mathew 
    </a>

    <!-- Links are only shown on large devices -->
    <nav class="
        hidden lg:flex flex-row items-center
        gap-6 
        font-momo uppercase font-bold
    ">
        {#each navMenu as [key, item]}
            <a 
                href={item.link}
                onclick={togglePanel}
                class="flex flex-col items-center"
            > 
                {item.name} 

                <div class="
                    {item.link == page.url.pathname ? 'bg-secondary': 'bg-transperant'}
                    size-1.5 rounded-full
                "> </div>
            </a>
        {/each}
    </nav>

    <!-- Button to open navigation bar is only shown on smaller devices  -->
    <button 
        onclick={togglePanel}
        class="
            block lg:hidden
            hover:bg-background-100 
            rounded-full -mr-2.5 p-2.5 sm:-mr-2 sm:p-2 
            hover:cursor-pointer
        "
    >
        <MenuIcon/>
    </button>
</header>

<!-- Navigation bar are only shown on smaller devices  -->
{#if isPanelOpen == true}
    <nav 
        transition:slide={{ duration: 400, easing: quintOut, axis: 'x' }}
        class="
            fixed lg:hidden 
            flex flex-col justify-between items-end
            bg-secondary 
            h-full right-0 top-0 bottom-0 z-30 p-outer
            font-momo uppercase font-bold
        "
    >
        <button 
            onclick={togglePanel}
            class="
                hover:bg-foreground/10 
                rounded-full -mr-2.5 p-2.5 sm:-mr-2 sm:p-2 
                hover:cursor-pointer
            "
        >
            <MenuIcon/>
        </button>
        
        <div class="
            flex flex-col flex-end text-end
        ">
            {#each navMenu as [key, item]}
                <a 
                    href={item.link}
                    onclick={togglePanel}
                    class="
                        hover:bg-foreground/10
                        py-0.5 my-0.5 -mr-2 px-2 rounded-full 
                    "
                > 
                    {item.name} 
                </a>
            {/each}
        </div>
    </nav>
{/if}
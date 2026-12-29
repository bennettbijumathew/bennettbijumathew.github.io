<script lang="ts">
    import { MenuIcon } from "@lucide/svelte";
	import { fade, fly } from 'svelte/transition';
    import { resolve } from '$app/paths';
    import { cubicInOut } from "svelte/easing";
    import { page } from "$app/state";
    import { navItems } from "$lib/shared/navigation-menu";

    // Controls the state of the navigation panel being open / closed.
    let isPanelOpen = $state(false)

    function togglePanel() {
        isPanelOpen = !isPanelOpen
    }

    const homeMenu = [
        navItems["skills"],
        navItems["projects"],
        navItems["about"],
        navItems["contact"],
    ]
</script>

<header class="
    m-8 lg:m-12 mb-0 lg:mb-0
    flex justify-between items-center
">
    <!-- Title / Home Page Link -->
    <a 
        href={resolve("/")}
        class="
            font-momo font-bold uppercase
            flex flex-col items-center
        "
    >
        Bennett Biju Mathew 
        
        <!-- Dot that indicates the current page -->
        <div class="
            {"/" == page.url.pathname ? 'bg-secondary': 'bg-transperant'}
            size-1.5 rounded-full
        "> </div>
    </a>

    <!-- Links are only shown on large devices -->
    <nav class="
        hidden lg:flex flex-row items-center
        gap-6 
        font-momo uppercase font-bold
    ">
        {#each homeMenu as item}
            <a 
                href={item.link}
                onclick={togglePanel}
                class="flex flex-col items-center"
            > 
                {item.name} 

                <!-- Dot that indicates the current page -->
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
    <button 
        onclick={togglePanel}
        transition:fade={{ duration: 400, easing: cubicInOut }}
        class="
            size-full absolute
            z-30
            bg-foreground/20
        "
        aria-label="Button to close the navigiation bar"
    >
    </button>

    <nav 
        transition:fly={{ duration: 300, x: '100%', }}
        class="
            fixed lg:hidden 
            flex flex-col justify-between items-end
            bg-secondary 
            h-full right-0 top-0 bottom-0 z-40 p-8 lg:p-12
            font-momo uppercase font-bold
        "
    >   
        <!-- Button that toggles the panel -->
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
        
        <!-- List of pages that you can navigate to -->
        <div class="
            flex flex-col flex-end 
            text-end
        ">
            {#each Object.entries(navItems) as [key, item]}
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
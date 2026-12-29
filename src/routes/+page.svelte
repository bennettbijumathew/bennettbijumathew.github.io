<script lang="ts">
    import { Tween } from 'svelte/motion';
    import { cubicOut, linear } from 'svelte/easing';
    import { resolve } from '$app/paths';

    // Store the 4 dynamic right-side values: [topRightX, topRightY, bottomRightX, bottomRightY]
    const doorCoords = new Tween([195, 60, 195, 145], {
        duration: 450,
        easing: cubicOut
    });

    const gap = new Tween({x: 195, width: 0}, {
        duration: 250,
        easing: linear
    });

    function openDoor(): void {
        doorCoords.set([195, 81.25, 195, 123.75]);
        gap.set({x: 185, width: 10})
    }

    function closeDoor(): void {
        doorCoords.set([195, 60, 195, 145]);
        gap.set({x: 195, width: 0})
    }
</script>

<div class="
    p-8 lg:p-12
    flex flex-1
    flex-col sm:flex-row
">
    <div class="flex flex-col justify-center flex-1">
        <h1 class="font-instrument text-3xl"> bennett biju mathew </h1>
        <p class="
            font-instrument
            w-auto sm:w-90
        "> 
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966 
        </p>
    </div>

    <!-- pinned to the bottom-right corner instead of sharing flex space -->
    <svg
        viewBox="0 0 250 200"
        xmlns="http://www.w3.org/2000/svg"
        class="
            -m-8 sm:m-0
            relative sm:absolute sm:bottom-0 sm:right-0 
            w-auto sm:w-150 lg:w-160
        "
    >
        <path
            d="M 4,200 150,145 195,145 245,200 Z"
            class="fill-foreground"
        />

        <a 
            href={resolve("/contact")}
            aria-label="Link to contact page"
            onmouseenter={openDoor}
            onmouseleave={closeDoor}
        >
            <rect x="150" y="60" width="45" height="85" class="fill-secondary" />

            <polygon
                points="150,60 {doorCoords.current} 150,145"
                class="fill-foreground"
            />

            <rect
                x={gap.current.x}
                y="60"
                width={gap.current.width}
                height="85"
                class="fill-secondary"
            />
        </a>
    </svg>
</div>
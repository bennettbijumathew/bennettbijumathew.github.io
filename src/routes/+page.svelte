<script lang="ts">
    import { Tween } from 'svelte/motion';
    import { cubicOut, linear } from 'svelte/easing';

    let isOpen: boolean = false;

    // Store the 4 dynamic right-side values: [topRightX, topRightY, bottomRightX, bottomRightY]
    const doorCoords = new Tween([195, 60, 195, 145], {
        duration: 450,
        easing: cubicOut
    });

    const gap = new Tween({x: 195, width: 0}, {
        duration: 250,
        easing: linear
    });

    function toggleDoor(): void {
        isOpen = !isOpen;

        // Half-hexagon shape inside the frame (or change x=195 to x=125 to swing inward)
        if (isOpen) {
            doorCoords.set([195, 81.25, 195, 123.75]);
            gap.set({x: 185, width: 10})
        } 
        // Closed full rectangle
        else {
            doorCoords.set([195, 60, 195, 145]);
            gap.set({x: 195, width: 0})
        }
    }
</script>

<div class="
    flex flex-col flex-1
     bg-background p-outer
">
    <div class="flex flex-col justify-center flex-1">
        <h1 class="font-instrument text-3xl"> bennett biju mathew </h1>
        <p class="font-instrument w-100"> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966 </p>
    </div>
        
    <button
        type="button"
        on:click={toggleDoor}
        aria-pressed={isOpen}
        aria-label="Toggle door"
        class="absolute bottom-0 right-0 cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
    >
        <svg
            width="250mm"
            height="200mm"
            viewBox="0 0 250 200"
            xmlns="http://w3.org"
        >
            <!-- Perspective Floor -->
            <path
                d="M 4,200 150,145 195,145 245,200 Z"
                class="fill-foreground"
            />

            <!-- Doorway Frame / Interior -->
            <rect
                x="150"
                y="60"
                width="45"
                height="85"
                class="fill-secondary"
            />

            <!-- Animated Door Panel -->
            <polygon
                points="150,60 {doorCoords.current} 150,145"
                class="fill-foreground"
            />

            <!-- Right Side Door Gap -->
            <rect
                x={gap.current.x}
                y="60"
                width={gap.current.width}
                height="85"
                class="fill-secondary"
            />
        </svg>
    </button>
</div>
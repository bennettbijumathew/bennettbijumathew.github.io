<script lang="ts">
    import { Tween } from 'svelte/motion';
    import { cubicOut, linear } from 'svelte/easing';
    import { resolve } from '$app/paths';


    // These are the default values for the door's open and closed state.
    const door = {
        open: [195, 81.25, 195, 123.75],
        close: [195, 60, 195, 145]
    }

    const gap = {
        open: {x: 185, width: 10},
        close: {x: 195, width: 0}
    }


    // These store values that smoothly change numbers. Used to animate door swinging animation.  
    const doorCoords = new Tween(door.close, {
        duration: 450,
        easing: cubicOut
    });

    const gapSize = new Tween({x: 195, width: 0}, {
        duration: 250,
        easing: linear
    });

    
    // These functions open and close the door using the Tween values.
    function openDoor(): void {
        doorCoords.set(door.open);
        gapSize.set(gap.open)
    }

    function closeDoor(): void {
        doorCoords.set(door.close);
        gapSize.set(gap.close)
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

    <!-- This is a silhouette of a pathway and a door. On hover of the door, the door opens and links to the contacts page. -->
    <svg
        viewBox="0 0 250 200"
        xmlns="http://www.w3.org/2000/svg"
        class="
            -m-8 sm:m-0
            relative sm:absolute sm:bottom-0 sm:right-0 
            w-auto sm:w-150 lg:w-160
        "
    >
        <!-- Perspective Floor -->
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
                x={gapSize.current.x}
                y="60"
                width={gapSize.current.width}
                height="85"
                class="fill-secondary"
            />
        </a>
    </svg>
</div>
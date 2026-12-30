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
    relative
    p-8 lg:p-12
    flex flex-1
    flex-col sm:flex-row
">
    <!-- Form to submit an email to me. -->
    <form 
        onfocusin={openDoor}
        onfocusout={closeDoor}
        class="
            flex flex-col justify-center flex-1 sm:flex-none sm:w-5/10 lg:w-6/10
            gap-4
        "
    >
        <!-- Small description of the page -->
        <div>
            <h1 class="font-instrument text-3xl"> 
                want to contact? 
            </h1>
            <p class="font-instrument"> 
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum  
            </p>
        </div>

        <!-- Input to enter the user's name -->
        <div class="
            flex flex-col w-full 
            font-momo
        ">
            <label 
                for="name" 
                class="font-bold text-xs"
            > 
                NAME
            </label>

            <input 
                id="name" 
                type="text"
                placeholder="Please enter your name..."
                class="
                    border-b hover:border-secondary-100 focus:border-secondary focus:outline-0
                    transition-colors
                    py-0.5
                "
                required
            />
        </div>

        <!-- Input to enter the user's email -->
        <div class="
            flex flex-col w-full 
            font-momo
        ">
            <label 
                for="title" 
                class="font-bold text-xs"
            > 
                TITLE
            </label>

            <input 
                id="title" 
                type="text"
                placeholder="Please enter a title for your message..."
                class="
                    border-b hover:border-secondary-100 focus:border-secondary focus:outline-0
                    transition-colors
                    py-0.5
                "
                required
            />
        </div>

        <!-- Input to enter the user's email -->
        <div class="
            flex flex-col w-full 
            font-momo
        ">
            <label 
                for="email" 
                class="font-bold text-xs"
            > 
                EMAIL
            </label>

            <input 
                id="email" 
                type="email"
                placeholder="Please enter your email..."
                class="
                    border-b hover:border-secondary-100 focus:border-secondary focus:outline-0
                    transition-colors
                    py-0.5
                "
                required
            />
        </div>

        <!-- Input to enter user's message -->
        <div class="
            flex flex-col w-full 
            font-momo
        ">
            <label 
                for="message" 
                class="font-bold text-xs"
            > 
                MESSAGE
            </label>

            <textarea 
                id="message" 
                placeholder="Please enter a message..."
                class="
                    border-b hover:border-secondary-100 focus:border-secondary focus:outline-0
                    transition-colors
                    py-0.5 min-h-fit
                "
                required
            ></textarea>
        </div>

        <button 
            type="submit"
            class="
                font-momo font-bold 
                py-1
                border 
                hover:bg-background-100 transition-colors
                hover:cursor-pointer
                w-full sm:w-50 lg:w-30
            "
        >
            SUBMIT
        </button>
    </form>

    <!-- This is a silhouette of a pathway and a door. On hover of the door, the door opens and links to the contacts page. -->
    <svg
        viewBox="0 0 250 200"
        xmlns="http://www.w3.org/2000/svg"
        class="
            -m-8 sm:m-0
            relative sm:absolute sm:bottom-0 sm:right-0 
            w-auto sm:w-80 lg:w-150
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
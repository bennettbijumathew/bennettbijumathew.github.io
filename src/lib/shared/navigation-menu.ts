import { resolve } from "$app/paths"

/** Details of a navigation link */
type Nav = {
    link: string, 
    name: string,
}

/** A list of each page and their relevant details */
export const navItems: Record<string, Nav> = {
    home: { 
        link: resolve('/'), 
        name: 'Home', 
    },
    skills: { 
        link: resolve('/skills'), 
        name: 'Skills', 
    },
    about: { 
        link: resolve('/about'), 
        name: 'About', 
    },
    projects: { 
        link: resolve('/projects'), 
        name: 'Projects', 
    },
    contact: { 
        link: resolve('/contact'), 
        name: 'Contact', 
    }
}
/** A store to handle the navigation state */
class NavigationStore {
    open: boolean = $state(false)

    toggle() {
        this.open = !this.open
    }
}

export const navPanel = new NavigationStore()
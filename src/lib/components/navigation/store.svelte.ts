/** A store to handle the navigation state */
class NavigationStore {
    open: boolean = $state(false)

    toggle() {
        console.log("asd", this.open)
        this.open = !this.open
        console.log("asd", this.open)
    }
}

export const navPanel = new NavigationStore()
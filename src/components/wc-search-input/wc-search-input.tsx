import { Component, Prop, h, State } from "@stencil/core"

@Component({
    tag: "wc-search-input",
    styleUrl: "wc-search-input.scss",
    shadow: true
})
export class WC_SearchInput {
    @Prop() isOnMenu: boolean = true
    
    @State() searchValue: string

    componentWillLoad() {
        const searchParams = new URLSearchParams(window.location.search)
        this.searchValue = searchParams.get("query") || ""
    }

    handleChange(e: any) {
        this.searchValue = e.target.value
    }

    handleSubmit(e: any): void {
        e.preventDefault()
        console.clear()
        console.log(this.searchValue)
        window.location.href = `/search?query=${this.searchValue}`
    }

    render() {
        return (
            <form onSubmit={(e) => this.handleSubmit(e)}>
                <div class={this.isOnMenu ? 'search-input search-input--is-on-menu' : 'search-input'}>
                    <button class="search-input__submit" type="submit"></button>
                    <input
                        type="search" 
                        class="search-input__input input input--is-white"
                        placeholder="Search for a movie, tv show or person..."
                        onInput={(e) => this.handleChange(e)}
                        value={this.searchValue}
                    />
                </div>
            </form>
        )
    }
}
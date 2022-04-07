import { Component, h, State } from "@stencil/core"

@Component({
    tag: "wc-header",
    styleUrl: "wc-header.scss",
    shadow: true
})
export class WC_Header {
    @State() menuItems = [
        {
            text: "Home",
            link: "/",
            active: true
        },
        {
            text: "Movies",
            link: "/movies",
            active: false
        },
        {
            text: "TV Shows",
            link: "/tv-shows",
            active: false
        },
        {
            text: "People",
            link: "/people",
            active: false
        },
        {
            text: "Favorites",
            link: "/favorites",
            active: false
        }
    ]

    render() {
        return (
            <header class="main-header">
                <div class="wrapper">
                    <wc-logo></wc-logo>
                    
                    <nav class="main-menu">
                        <ul class="main-menu__list">
                            {this.menuItems.map((item) => (
                                <li class="main-menu__item">
                                    <a class="main-menu__link" href={item.link}>
                                        {item.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <wc-search-input></wc-search-input>
                </div>
            </header>
        )
    }
}
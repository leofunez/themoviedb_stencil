import { Component, h, State } from "@stencil/core"

@Component({
    tag: "wc-footer",
    styleUrl: "wc-footer.scss",
    shadow: true
})
export class WC_Footer {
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
            <footer class="main-footer">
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

                    <p class="main-footer__copy">
                        Designed on <a href="https://www.figma.com" target="_blank">Figma</a>
                        and built on <a href="https://angular.io" target="_blank">Angular</a>
                        with <span>❤</span> by
                        <a href="https://www.leonardofunez.com" title="Leonardo Funez">Leonardo Funez</a>
                    </p>
                </div>

                <div class="main-footer__vector">
                    <svg width="5076" height="1423" viewBox="0 0 5076 1423" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_108_3)">
                            <path d="M960.895 1081.2L5 759.818V888.371L960.895 1499L2500.44 539.44L3470.12 677.176L4527.12 443.025L5074 718.497V415.478L4527.12 39L3442.54 594.535L2477.46 351.201L960.895 1081.2Z" fill="#0047FF" />
                            <path d="M653.47 686.822L0 1155.4L653.47 833.827L1268.5 1307L2839.71 475.503L3651.74 1104.87L4204.31 741.949L5074 902.736L4156.26 521.442L3651.74 833.827L2815.69 402L1268.5 1012.99L653.47 686.822Z" fill="#00FDEE" />
                            <path d="M1426.06 585.085L0 1040.58L1403.06 865.742L2511.7 1151L3960.76 516.07L4876.19 989.967L5074 865.742V585.085L4876.19 677.103L3960.76 171L2511.7 1040.58L1426.06 585.085Z" fill="#FF004D" />
                        </g>
                        <defs>
                            <clipPath id="clip0_108_3">
                                <rect width="5076" height="1423" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                </div>
            </footer>
        )
    }
}
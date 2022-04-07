import { newSpecPage } from "@stencil/core/testing"
import { WC_Header } from "./wc-header"

describe("WC Header", () => {
    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_Header],
            html: `
                <wc-header></wc-header>
            `
        })

        expect(root).toEqualHtml(`
            <wc-header>
                <mock:shadow-root>
                    <header class="main-header">
                        <div class="wrapper">
                            <wc-logo></wc-logo>
                            <nav class="main-menu">
                                <ul class="main-menu__list">
                                    <li class="main-menu__item">
                                        <a class="main-menu__link" href="/">
                                            Home
                                        </a>
                                    </li>
                                    <li class="main-menu__item">
                                        <a class="main-menu__link" href="/movies">
                                            Movies
                                        </a>
                                    </li>
                                    <li class="main-menu__item">
                                        <a class="main-menu__link" href="/tv-shows">
                                            TV Shows
                                        </a>
                                    </li>
                                    <li class="main-menu__item">
                                        <a class="main-menu__link" href="/people">
                                            People
                                        </a>
                                    </li>
                                    <li class="main-menu__item">
                                        <a class="main-menu__link" href="/favorites">
                                            Favorites
                                        </a>
                                    </li>
                                </ul>
                            </nav>
                            <wc-search-input></wc-search-input>
                        </div>
                    </header>
                </mock:shadow-root>
            </wc-header>
        `)
    })
})
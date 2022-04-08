import { newSpecPage } from "@stencil/core/testing"

// Components
import { WC_PostCard } from "./wc-post-card"
import { WC_Like } from "../wc-like/wc-like"

// Mock data
const movieMock = {
    "id": 508947,
    "title": "Turning Red",
    "overview": "This is the overview",
    "poster_path": "https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg",
    "profile_path": null,
    "vote_average": 7.5,
    "media_type": null,
    "backdrop_path": "/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg",
    "release_date": "2022-02-20"
}

const personMock = {
    "id": 1136406,
    "name": "Tom Holland",
    "profile_path": "https://image.tmdb.org/t/p/w500/bBRlrpJm9XkNSg0YT5LCaxqoFMX.jpg",
    "release_date": "2022-02-20",
    "known_for": [
        {
            "__typename": "PostTypes",
            "title": "Avengers: Infinity War",
            "name": null
        },
        {
            "__typename": "PostTypes",
            "title": "Avengers: Endgame",
            "name": null
        },
        {
            "__typename": "PostTypes",
            "title": "Captain America: Civil War",
            "name": null
        }
    ]
}

describe("WC Post Card", () => {
    let dataString: string = ""

    beforeEach(() => {
        dataString = JSON.stringify(movieMock) || ""
    })

    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_PostCard],
            html: `
                <wc-post-card 
                    data-string='${dataString}' 
                    size='medium'
                    is-featured='${true}'
                ></wc-post-card>
            `
        })
        root.shadowRoot.querySelector("article").click()
        
        expect(root).toEqualHtml(`
            <wc-post-card data-string="{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:null,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}" is-featured="true" size="medium">
                <mock:shadow-root>
                    <article class="post-card post-card--is-medium">
                        <wc-like isabsolute="" padding-style="10px 10px 7px 7px" size="40"></wc-like>
                        <a class="post-card__content" href="/undefined/undefined">
                            <figure class="post-card__thumbnail">
                                <img alt="Turning Red" class="post-card__img" src="https://image.tmdb.org/t/p/w500/https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg">
                            </figure>
                            <div class="post-card__info">
                                <wc-average percentage="7.5"></wc-average>
                                <wc-five-stars average="7.5" size="medium"></wc-five-stars>
                                <time class="post-card__date">
                                    Feb 20th, 2022
                                </time>
                                <h2 class="post-card__title post-card__title--is-featured">
                                    Turning Red
                                </h2>
                                <p class="post-card__description">
                                    This is the overview
                                </p>
                            </div>
                        </a>
                    </article>
                </mock:shadow-root>
            </wc-post-card>
        `)
    })

    it("renders component with person data", async () => {
        const personString = JSON.stringify(personMock) || ""

        const { root } = await newSpecPage({
            components: [WC_PostCard],
            html: `
                <wc-post-card 
                    data-string='${personString}' 
                    size='medium'
                    post-type='person'
                ></wc-post-card>
            `
        })

        expect(root).toEqualHtml(`
            <wc-post-card data-string="{&quot;id&quot;:1136406,&quot;name&quot;:&quot;Tom Holland&quot;,&quot;profile_path&quot;:&quot;https://image.tmdb.org/t/p/w500/bBRlrpJm9XkNSg0YT5LCaxqoFMX.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;,&quot;known_for&quot;:[{&quot;__typename&quot;:&quot;PostTypes&quot;,&quot;title&quot;:&quot;Avengers: Infinity War&quot;,&quot;name&quot;:null},{&quot;__typename&quot;:&quot;PostTypes&quot;,&quot;title&quot;:&quot;Avengers: Endgame&quot;,&quot;name&quot;:null},{&quot;__typename&quot;:&quot;PostTypes&quot;,&quot;title&quot;:&quot;Captain America: Civil War&quot;,&quot;name&quot;:null}]}" post-type="person" size="medium">
                <mock:shadow-root>
                    <article class="post-card post-card--is-medium">
                        <wc-like isabsolute="" padding-style="10px 10px 7px 7px" size="40"></wc-like>
                        <a class="post-card__content" href="/person/undefined">
                            <figure class="post-card__thumbnail">
                                <img class="post-card__img" src="https://image.tmdb.org/t/p/w500/https://image.tmdb.org/t/p/w500/bBRlrpJm9XkNSg0YT5LCaxqoFMX.jpg">
                            </figure>
                            <div class="post-card__info">
                                <h2 class="post-card__title">
                                    Tom Holland
                                </h2>
                                <p class="post-card__description">
                                    Avengers: Infinity War, Avengers: Endgame, Captain America: Civil War
                                </p>
                            </div>
                        </a>
                    </article>
                </mock:shadow-root>
            </wc-post-card>
        `)
    })

    it("should return null", async () => {
        const { root } = await newSpecPage({
            components: [WC_PostCard],
            html: `
                <wc-post-card 
                    data-string='""' 
                    size='medium'
                ></wc-post-card>
            `
        })

        expect(root).toEqualHtml(`
            <wc-post-card data-string="&quot;&quot;" size="medium">
                <mock:shadow-root></mock:shadow-root>
            </wc-post-card>
        `)
    })

    it("toggleLikeClick method should be listened from WC_Like component", async () => {
        const page = await newSpecPage({
            components: [WC_PostCard, WC_Like],
            html: `
                <wc-like isActive=${false}></wc-like>
                <wc-post-card 
                    post-id='${1000}'
                    data-string='${dataString}' 
                    post-type="movie"
                    size='medium'
                ></wc-post-card>
            `
        })
        const callbackFn: jest.Mock<any, any> = jest.fn()

        page.doc.addEventListener("toggleLikeClick", callbackFn)

        const wcLikeButton: any = page.root.shadowRoot.querySelector(".like")
        
        await wcLikeButton.click()
        await page.waitForChanges()

        expect(callbackFn).toHaveBeenCalled()
    })
})
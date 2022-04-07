import { newSpecPage } from "@stencil/core/testing"

// Components
import { WC_Slider } from "./wc-slider"

// Mock data
const moviesData = {
    "posts" : [
        {
            "id": 508947,
            "title": "Turning Red",
            "overview": "This is the overview",
            "poster_path": "https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg",
            "profile_path": null,
            "vote_average": 7.5,
            "media_type": "movie",
            "backdrop_path": "/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg",
            "release_date": "2022-02-20"
        },
        {
            "id": 508948,
            "title": "Turning Red",
            "overview": "This is the overview",
            "poster_path": "https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg",
            "profile_path": null,
            "vote_average": 7.5,
            "media_type": "movie",
            "backdrop_path": "/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg",
            "release_date": "2022-02-20"
        }
    ]
}

const moviesEmptyMock = []

describe("WC_Slider", () => {
    it("renders component", async () => {
        const dataString = JSON.stringify(moviesData.posts.slice(0, 5))

        const { root } = await newSpecPage({
            components: [WC_Slider],
            html: `<wc-slider posts-string='${dataString}'></wc-slider>`
        })

        expect(root).toEqualHtml(`
            <wc-slider posts-string=\"[{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;},{&quot;id&quot;:508948,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}]\">
                <mock:shadow-root>
                    <section class=\"posts-slider\">
                        <button class=\"posts-slider__arrow\"></button>
                        <button class=\"posts-slider__arrow posts-slider__arrow--is-right\"></button>
                        <div class=\"posts-slider__items\" style=\"left: -0px; width: 2732px;\">
                            <article class=\"posts-slider__item posts-slider__item--is-active\">
                                <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                                <div class=\"posts-slider__info\">
                                    <span class=\"posts-slider__type\">
                                        movie
                                    </span>
                                    <h2 class=\"posts-slider__title\">
                                        Turning Red
                                    </h2>
                                    <p class=\"posts-slider__description\">
                                        This is the overview
                                    </p>
                                    <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                                    <wc-button is-text=\"\" link=\"movie/508947\" text=\"Learn more →\"></wc-button>
                                </div>
                            </article>
                            <article class=\"posts-slider__item\">
                                <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                                <div class=\"posts-slider__info\">
                                    <span class=\"posts-slider__type\">
                                        movie
                                    </span>
                                    <h2 class=\"posts-slider__title\">
                                        Turning Red
                                    </h2>
                                    <p class=\"posts-slider__description\">
                                        This is the overview
                                    </p>
                                    <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                                    <wc-button is-text=\"\" link=\"movie/508948\" text=\"Learn more →\"></wc-button>
                                </div>
                            </article>
                        </div>
                    </section>
                </mock:shadow-root>
            </wc-slider>
        `)
    })

    it("move to rigth", async () => {
        const dataString = JSON.stringify(moviesData.posts.slice(0, 5))

        const page = await newSpecPage({
            components: [WC_Slider],
            html: `<wc-slider posts-string='${dataString}'></wc-slider>`
        })

        const { root } = page
        
        const arrowButtons = root.shadowRoot.querySelectorAll("button")
        
        arrowButtons[1].click()
        await page.waitForChanges()

        expect(root).toEqualHtml(`
            <wc-slider posts-string=\"[{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;},{&quot;id&quot;:508948,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}]\">
                <mock:shadow-root>
                <section class=\"posts-slider\">
                    <button class=\"posts-slider__arrow\"></button>
                    <button class=\"posts-slider__arrow posts-slider__arrow--is-right\"></button>
                    <div class=\"posts-slider__items\" style=\"left: -1366px; width: 2732px;\">
                    <article class=\"posts-slider__item\">
                        <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                        <div class=\"posts-slider__info\">
                        <span class=\"posts-slider__type\">
                            movie
                        </span>
                        <h2 class=\"posts-slider__title\">
                            Turning Red
                        </h2>
                        <p class=\"posts-slider__description\">
                            This is the overview
                        </p>
                        <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                        <wc-button is-text=\"\" link=\"movie/508947\" text=\"Learn more →\"></wc-button>
                        </div>
                    </article>
                    <article class=\"posts-slider__item posts-slider__item--is-active\">
                        <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                        <div class=\"posts-slider__info\">
                        <span class=\"posts-slider__type\">
                            movie
                        </span>
                        <h2 class=\"posts-slider__title\">
                            Turning Red
                        </h2>
                        <p class=\"posts-slider__description\">
                            This is the overview
                        </p>
                        <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                        <wc-button is-text=\"\" link=\"movie/508948\" text=\"Learn more →\"></wc-button>
                        </div>
                    </article>
                    </div>
                </section>
                </mock:shadow-root>
            </wc-slider>
        `)
    })

    it("move to left", async () => {
        const dataString = JSON.stringify(moviesData.posts.slice(0, 5))

        const page = await newSpecPage({
            components: [WC_Slider],
            html: `<wc-slider posts-string='${dataString}'></wc-slider>`
        })

        const { root } = page
        
        const arrowButtons = root.shadowRoot.querySelectorAll("button")
        
        arrowButtons[0].click()
        await page.waitForChanges()

        expect(root).toEqualHtml(`
            <wc-slider posts-string=\"[{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;},{&quot;id&quot;:508948,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:&quot;movie&quot;,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}]\">
                <mock:shadow-root>
                <section class=\"posts-slider\">
                    <button class=\"posts-slider__arrow\"></button>
                    <button class=\"posts-slider__arrow posts-slider__arrow--is-right\"></button>
                    <div class=\"posts-slider__items\" style=\"left: -1366px; width: 2732px;\">
                    <article class=\"posts-slider__item\">
                        <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                        <div class=\"posts-slider__info\">
                        <span class=\"posts-slider__type\">
                            movie
                        </span>
                        <h2 class=\"posts-slider__title\">
                            Turning Red
                        </h2>
                        <p class=\"posts-slider__description\">
                            This is the overview
                        </p>
                        <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                        <wc-button is-text=\"\" link=\"movie/508947\" text=\"Learn more →\"></wc-button>
                        </div>
                    </article>
                    <article class=\"posts-slider__item posts-slider__item--is-active\">
                        <div class=\"posts-slider__background\" style=\"background-image: url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg);\"></div>
                        <div class=\"posts-slider__info\">
                        <span class=\"posts-slider__type\">
                            movie
                        </span>
                        <h2 class=\"posts-slider__title\">
                            Turning Red
                        </h2>
                        <p class=\"posts-slider__description\">
                            This is the overview
                        </p>
                        <wc-five-stars average=\"7.5\" size=\"medium\"></wc-five-stars>
                        <wc-button is-text=\"\" link=\"movie/508948\" text=\"Learn more →\"></wc-button>
                        </div>
                    </article>
                    </div>
                </section>
                </mock:shadow-root>
            </wc-slider>
        `)
    })

    it("should return null", async () => {
        const dataString = JSON.stringify(moviesEmptyMock)

        const { root } = await newSpecPage({
            components: [WC_Slider],
            html: `
                <wc-slider posts-string='${dataString}'></wc-slider>
            `
        })

        expect(root).toEqualHtml(`
            <wc-slider posts-string="[]">
                <mock:shadow-root></mock:shadow-root>
            </wc-slider>
        `)
    })
})
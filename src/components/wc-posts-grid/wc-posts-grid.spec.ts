import { newSpecPage } from "@stencil/core/testing"

// Components
import { WC_PostsGrid } from "./wc-posts-grid"
import { WC_PostCard } from "../wc-post-card/wc-post-card"

// Mock data
const moviesMock = {
    "posts" : [
        {
            "id": 508947,
            "title": "Turning Red",
            "overview": "This is the overview",
            "poster_path": "https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg",
            "profile_path": null,
            "vote_average": 7.5,
            "media_type": null,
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
            "media_type": null,
            "backdrop_path": "/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg",
            "release_date": "2022-02-20"
        }
    ]
}

const moviesEmptyMock = {
    "posts" : []
}

describe("WC_PostsGrid", () => {
    it("renders component", async () => {
        const dataString = JSON.stringify(moviesMock)

        const page = await newSpecPage({
            components: [WC_PostsGrid],
            html: `
                <wc-posts-grid posts-string='${dataString}' type='movie' size='large'></wc-posts-grid>
            `
        })

        await page.waitForChanges()

        expect(page.root).toEqualHtml(`
            <wc-posts-grid posts-string=\"{&quot;posts&quot;:[{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:null,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;},{&quot;id&quot;:508948,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:null,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}]}\" size=\"large\" type=\"movie\">
                <mock:shadow-root>
                <section class=\"list-posts list-posts--is-large\">
                    <wc-post-card data-string=\"{&quot;id&quot;:508947,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:null,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}\" post-id=\"508947\" post-type=\"movie\" size=\"medium\"></wc-post-card>
                    <wc-post-card data-string=\"{&quot;id&quot;:508948,&quot;title&quot;:&quot;Turning Red&quot;,&quot;overview&quot;:&quot;This is the overview&quot;,&quot;poster_path&quot;:&quot;https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg&quot;,&quot;profile_path&quot;:null,&quot;vote_average&quot;:7.5,&quot;media_type&quot;:null,&quot;backdrop_path&quot;:&quot;/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg&quot;,&quot;release_date&quot;:&quot;2022-02-20&quot;}\" post-id=\"508948\" post-type=\"movie\" size=\"medium\"></wc-post-card>
                </section>
                </mock:shadow-root>
            </wc-posts-grid>
        `)
    })

    it("togglePostCardClick method should be listened from WC_PostsGrid component", async () => {
        const dataString = JSON.stringify(moviesMock)
        const postString = JSON.stringify(moviesMock.posts[0]) || ""

        const page = await newSpecPage({
            components: [WC_PostsGrid, WC_PostCard],
            html: `
                <wc-post-card data-string='${postString}' size='medium'></wc-post-card>
                <wc-posts-grid posts-string='${dataString}' type='movie' size='large' refresh-posts='${true}'></wc-posts-grid>
            `
        })

        const callbackFn: jest.Mock<any, any> = jest.fn()

        page.doc.addEventListener("togglePostCardClick", callbackFn)

        const wcPostCard: any = page.root.shadowRoot.querySelector("article")
        
        await wcPostCard.click()
        await page.waitForChanges()

        expect(callbackFn).toHaveBeenCalled()
    })

    it("should return null", async () => {
        const dataString = JSON.stringify(moviesEmptyMock)

        const { root } = await newSpecPage({
            components: [WC_PostsGrid],
            html: `
                <wc-posts-grid posts-string='${dataString}' type='movie' size='large'></wc-posts-grid>
            `
        })

        expect(root).toEqualHtml(`
            <wc-posts-grid posts-string="{&quot;posts&quot;:[]}" size="large" type="movie">
                <mock:shadow-root></mock:shadow-root>
            </wc-posts-grid>
        `)
    })
})
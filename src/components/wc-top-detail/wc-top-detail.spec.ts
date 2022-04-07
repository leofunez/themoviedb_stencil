import { newSpecPage } from "@stencil/core/testing"
import { WC_TopDetail } from "./wc-top-detail"
import { WC_Like } from "../wc-like/wc-like"

describe("wC TopDetail", () => {
    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_TopDetail],
            html: `
                <wc-top-detail 
                    post-id="${508947}" 
                    backdrop="/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg" 
                    headline='Turning Red'
                    overview='Thirteen-year-old Mei is experiencing the awkwardness of being a teenager with a twist - when she gets too excited, she transforms into a giant red panda.'
                    tagline='Growing up is a beast.'
                    date='2016-08-03'
                    average=${7.1}
                    type='movie'
                    video-source='https://www.youtube.com/embed/LGvNKGMYA3g'
                ></wc-top-detail>
            `
        })
        root.shadowRoot.querySelector("wc-play-trailer").click()

        expect(root).toEqualHtml(`
            <wc-top-detail average="7.1" backdrop="/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg" date="2016-08-03" headline="Turning Red" overview="Thirteen-year-old Mei is experiencing the awkwardness of being a teenager with a twist - when she gets too excited, she transforms into a giant red panda." post-id="508947" tagline="Growing up is a beast." type="movie" video-source="https://www.youtube.com/embed/LGvNKGMYA3g">
                <mock:shadow-root>
                    <section class="top-detail">
                        <img alt="Turning Red" class="top-detail__background" src="https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg">
                        <div class="wrapper">
                            <div class="top-detail__info">
                            <div class="top-detail__header">
                                <div class="top-detail__type">
                                movie
                                </div>
                                <wc-five-stars average="7.1" size="large"></wc-five-stars>
                            </div>
                            <h1 class="top-detail__title">
                                Turning Red
                            </h1>
                            <h2 class="top-detail__tagline">
                                Growing up is a beast.
                            </h2>
                            <p class="top-detail__overview">
                                Thirteen-year-old Mei is experiencing the awkwardness of being a teenager with a twist - when she gets too excited, she transforms into a giant red panda.
                            </p>
                            <time>
                                Release date ‣ Aug 3rd, 2016
                            </time>
                            <div class="top-detail__footer">
                                <wc-like></wc-like>
                                <div class="top-detail__play-trailer">
                                <span class="top-detail__divider">
                                    ・
                                </span>
                                <wc-play-trailer text="Play Trailer"></wc-play-trailer>
                                </div>
                            </div>
                            </div>
                        </div>
                        
                        <wc-video-overlay video-source="https://www.youtube.com/embed/LGvNKGMYA3g"></wc-video-overlay>
                    </section>
                </mock:shadow-root>
            </wc-top-detail>
        `)
    })

    it("toggleLikeClick method should be listened from WC_Like component", async () => {
        const page = await newSpecPage({
            components: [WC_TopDetail, WC_Like],
            html: `
                <wc-like isActive=${false}></wc-like>
                <wc-top-detail 
                    post-id="${508947}" 
                    backdrop="/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg" 
                    headline='Turning Red'
                    overview='Thirteen-year-old Mei is experiencing the awkwardness of being a teenager with a twist - when she gets too excited, she transforms into a giant red panda.'
                    tagline='Growing up is a beast.'
                    date='2016-08-03'
                    average=${7.1}
                    type='movie'
                    video-source='https://www.youtube.com/embed/LGvNKGMYA3g'
                ></wc-top-detail>
            `
        })

        let callbackFn: jest.Mock<any, any> = jest.fn()

        page.doc.addEventListener("toggleLikeClick", callbackFn)
        await page.waitForChanges()
        
        const wcLikeButton: any = page.root.shadowRoot.querySelector(".like")
        await page.waitForChanges()

        await wcLikeButton.click()
        await page.waitForChanges()

        await wcLikeButton.dispatchEvent(new Event("toggleLikeClick"))
        await page.waitForChanges()
        expect(callbackFn).toHaveBeenCalled()
    })
})
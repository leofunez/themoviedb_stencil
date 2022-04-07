import { newSpecPage } from "@stencil/core/testing"
import { WC_PlayTrailer } from "./wc-play-trailer"
import { WC_VideoOverlay } from "../wc-video-overlay/wc-video-overlay"

describe("WC PlayTrailer", () => {
    let page: any

    beforeEach(async () => {
        page = await newSpecPage({
            components: [WC_PlayTrailer, WC_VideoOverlay],
            html: `<wc-play-trailer text='Play Trailer'></wc-play-trailer>`
        })
    })
    
    it("should renders component", async () => {
        page.root.shadowRoot.querySelector("button").click()

        expect(page.root).toEqualHtml(`
            <wc-play-trailer text="Play Trailer">
                <mock:shadow-root>
                    <button class="play-trailer">
                        Play Trailer
                    </button>
                </mock:shadow-root>
            </wc-play-trailer>
        `)
    })
})
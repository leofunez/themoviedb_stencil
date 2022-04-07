import { newSpecPage, newE2EPage } from "@stencil/core/testing"
import { WC_PlayTrailer } from "../wc-play-trailer/wc-play-trailer"
import { WC_VideoOverlay } from "./wc-video-overlay"

describe("WC Video Overlay", () => {
    it("renders component", async () => {
        const page = await newE2EPage()
        await page.setContent(`
            <wc-video-overlay 
                video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" 
                is-active='${true}'
            ></wc-video-overlay>`
        )
        await page.waitForChanges()

        const closeElement = await page.find("wc-video-overlay >>> .video-overlay__close")
        await page.waitForChanges()

        const spy = await page.spyOnEvent("closeVideoOverlay")
        await page.waitForChanges()

        await closeElement.click()
        await page.waitForChanges()
        
        expect(spy).toHaveReceivedEventDetail(false)
    })

    it("should close component when user clicks on close button", async () => {
        const page = await newSpecPage({
            components: [WC_VideoOverlay],
            html: `
                <wc-video-overlay 
                    video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" 
                    is-active='${true}'
                ></wc-video-overlay>
            `
        })
        await page.waitForChanges()
        
        page.root.shadowRoot.querySelector("button").click()
        await page.waitForChanges()

        expect(page.root).toEqualHtml(`
            <wc-video-overlay is-active="true" video-source="https://www.youtube.com/embed/fWQrd6cwJ0A">
                <mock:shadow-root></mock:shadow-root>
            </wc-video-overlay>
        `)
    })

    it("openVideoOverlay method should be listened from WC_PlayTrailer component", async () => {
        const page = await newSpecPage({
            components: [WC_PlayTrailer, WC_VideoOverlay],
            html: `
                <wc-play-trailer text='Play Trailer'></wc-play-trailer>
                <wc-video-overlay 
                    video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" 
                    is-active='${false}'
                ></wc-video-overlay>
            `
        })
        
        let callbackFn: jest.Mock<any, any> = jest.fn()

        page.doc.addEventListener("openVideoOverlay", callbackFn)
        await page.waitForChanges()
        
        const button: any = page.root.shadowRoot.querySelector(".play-trailer")
        
        await button.click()
        await page.waitForChanges()

        await button.dispatchEvent(new Event("openVideoOverlay"))
        await page.waitForChanges()
        expect(callbackFn).toHaveBeenCalled()
    })
    
    it("should open component when user clicks on Play Trailer button", async () => {
        const page = await newE2EPage()
        await page.setContent(`
            <wc-play-trailer text='Play Trailer'></wc-play-trailer>
            <wc-video-overlay 
                video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" 
                is-active='${false}'
            ></wc-video-overlay>
        `)
        await page.waitForChanges()

        const openElement = await page.find("wc-play-trailer >>> .play-trailer")
        await page.waitForChanges()

        await openElement.click()
        await page.waitForChanges()

        const wcVideoOverlayElement = await page.find("wc-video-overlay")
        await page.waitForChanges()

        expect(wcVideoOverlayElement).toEqualHtml(`
            <wc-video-overlay class="hydrated" is-active="false" video-source="https://www.youtube.com/embed/fWQrd6cwJ0A">
                <mock:shadow-root>
                    <div class="video-overlay">
                        <div class="video-overlay__content">
                            <button class="video-overlay__close">
                                Close
                                <i class="video-overlay__close-icon">
                                    ✕
                                </i>
                            </button>
                            <iframe allowfullscreen="" class="video-overlay__iframe" frameborder="0" height="100%" src="https://www.youtube.com/embed/fWQrd6cwJ0A" width="100%"></iframe>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-video-overlay>
        `)
    })
})
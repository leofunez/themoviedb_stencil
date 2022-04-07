import { newSpecPage, newE2EPage } from "@stencil/core/testing"
import { WC_Like } from "./wc-like"

// Constants
import { COLORS } from "../../constants/colors.constant"

describe("WC Like", () => {
    it("renders component with active state", async () => {
        const { root } = await newSpecPage({
            components: [WC_Like],
            html: `
                <wc-like
                    fill-color='${COLORS.RED}' 
                    stroke-color='${COLORS.DARKEST}' 
                    stroke-width='${2}' 
                    is-active='${true}' 
                    size='${30}' 
                    is-absolute='${true}'
                ></wc-like>
            `
        })

        expect(root).toEqualHtml(`
            <wc-like fill-color="#FF004D" is-absolute="true" is-active="true" size="30" stroke-color="#010215" stroke-width="2">
                <mock:shadow-root>
                    <button class="like like--is-absolute like--is-active" style="width: 30px; height: 32px;">
                        <svg fill="none" viewBox="0 0 32 30" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z" fill="#FF004D" stroke="#FF004D" stroke-width="2"></path>
                        </svg>
                    </button>
                </mock:shadow-root>
            </wc-like>
        `)
    })

    it("renders component deactivated", async () => {
        const { root } = await newSpecPage({
            components: [WC_Like],
            html: `
                <wc-like
                    fill-color='${COLORS.RED}' 
                    stroke-color='${COLORS.DARKEST}' 
                    stroke-width='${2}' 
                    is-active='${false}' 
                    size='${30}' 
                    is-absolute='${false}'
                ></wc-like>
            `
        })

        expect(root).toEqualHtml(`
            <wc-like fill-color="#FF004D" is-absolute="false" is-active="false" size="30" stroke-color="#010215" stroke-width="2">
                <mock:shadow-root>
                    <button class="like" style="width: 30px; height: 32px;">
                        <svg fill="none" viewBox="0 0 32 30" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z" fill="transparent" stroke="#FFFFFF" stroke-width="2"></path>
                        </svg>
                    </button>
                </mock:shadow-root>
            </wc-like>
        `)
    })

    it("should load and emit a `toggleLikeClick` event", async () => {
        const page = await newE2EPage();
        
        await page.setContent(`
            <wc-like
                fill-color='${COLORS.RED}' 
                stroke-color='${COLORS.DARKEST}' 
                stroke-width='${2}' 
                is-active='${true}' 
                size='${30}' 
                is-absolute='${false}'
            ></wc-like>
        `)
        await page.waitForChanges()
        
        const likeButton = await page.find("wc-like >>> button")
        const spy = await page.spyOnEvent("toggleLikeClick")
        await likeButton.click()
        
        await page.waitForChanges()
        expect(spy).toHaveReceivedEventDetail(false)
    })

    it("should call onClickHandler when clicking on Like button", async () => {
        const { root } = await newSpecPage({
            components: [WC_Like],
            html: `
                <wc-like
                    fill-color='${COLORS.RED}' 
                    stroke-color='${COLORS.DARKEST}' 
                    stroke-width='${2}' 
                    is-active='${false}' 
                    size='${30}' 
                    is-absolute='${false}'
                ></wc-like>
            `
        })
        root.shadowRoot.querySelector("button").click()
        expect(root).toEqualHtml(`
        <wc-like fill-color="#FF004D" is-absolute="false" is-active="false" size="30" stroke-color="#010215" stroke-width="2">
            <mock:shadow-root>
                <button class="like" style="width: 30px; height: 32px;">
                    <svg fill="none" viewBox="0 0 32 30" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z" fill="transparent" stroke="#FFFFFF" stroke-width="2"></path>
                    </svg>
                </button>
            </mock:shadow-root>
         </wc-like>
        `)
    })

    it("should call isActivePropHandler function when isActive prop changes", async () => {
        const page = await newSpecPage({
            components: [WC_Like],
            html: `
                <wc-like
                    fill-color='${COLORS.RED}' 
                    stroke-color='${COLORS.DARKEST}' 
                    stroke-width='${2}' 
                    is-active='false' 
                    size='${30}' 
                    is-absolute='${false}'
                ></wc-like>
            `
        })

        const element = page.doc.querySelector("wc-like")
        element.setAttribute("is-active", "true")

        await page.waitForChanges()
        expect(element.getAttribute("is-active")).toBe("true")
    })
})
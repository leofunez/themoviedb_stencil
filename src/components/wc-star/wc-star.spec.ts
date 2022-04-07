import { newSpecPage } from "@stencil/core/testing"
import { WC_Star } from "./wc-star"

describe("WC Star", () => {
    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_Star],
            html: `<wc-star size='${30}' is-active='${true}'></wc-star>`
        })

        expect(root).toEqualHtml(`
            <wc-star is-active="true" size="30">
                <mock:shadow-root>
                    <svg fill="none" height="30" viewBox="0 0 10 10" width="30" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 0L6.12257 3.45492H9.75528L6.81636 5.59017L7.93893 9.04508L5 6.90983L2.06107 9.04508L3.18364 5.59017L0.244718 3.45492H3.87743L5 0Z" fill="#FDD500"></path>
                    </svg>
                </mock:shadow-root>
            </wc-star>
        `)
    })
})
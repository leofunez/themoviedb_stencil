import { newSpecPage } from "@stencil/core/testing"
import { WC_PageTitle } from "./wc-page-title"

describe("WC PageTitle", () => {
    it("should renders page title component", async () => {
        const { root } = await newSpecPage({
            components: [WC_PageTitle],
            html: `
                <wc-page-title text='Movies'></wc-page-title>
            `
        })

        expect(root).toEqualHtml(`
            <wc-page-title text="Movies">
                <mock:shadow-root>
                    <h1 class="page-title">
                        Movies
                    </h1>
                </mock:shadow-root>
            </wc-page-title>
        `)
    })
})
import { newSpecPage } from "@stencil/core/testing"
import { WC_BlockTitle } from "./wc-block-title"

describe("WC Block Title", () => {
    it("renders component with cta", async () => {
        const { root } = await newSpecPage({
            components: [WC_BlockTitle],
            html: `
                <wc-block-title
                    text='Lorem ipsum dolor sit amet' 
                    cta-text='View more' 
                    is-small='${false}'
                ></wc-block-title>
            `
        })

        expect(root).toEqualHtml(`
            <wc-block-title
                cta-text="View more" 
                is-small="false" 
                text="Lorem ipsum dolor sit amet"
            >
                <mock:shadow-root>
                    <div class="block-title">
                        <h2 class="block-title__text">
                            Lorem ipsum dolor sit amet
                        </h2>
                        <wc-button text="View more"></wc-button>
                    </div>
                </mock:shadow-root>
            </wc-block-title>
        `)
    })

    it("renders component with no cta", async () => {
        const { root } = await newSpecPage({
            components: [WC_BlockTitle],
            html: `
                <wc-block-title
                    text='Lorem ipsum dolor sit amet' 
                    is-small='${false}'
                ></wc-block-title>
            `
        })

        expect(root).toEqualHtml(`
            <wc-block-title
                is-small="false" 
                text="Lorem ipsum dolor sit amet"
            >
                <mock:shadow-root>
                    <div class="block-title">
                        <h2 class="block-title__text">
                            Lorem ipsum dolor sit amet
                        </h2>
                    </div>
                </mock:shadow-root>
            </wc-block-title>
        `)
    })

    it("renders component with small text", async () => {
        const { root } = await newSpecPage({
            components: [WC_BlockTitle],
            html: `
                <wc-block-title
                    text='Lorem ipsum dolor sit amet' 
                    is-small='${true}'
                ></wc-block-title>
            `
        })

        expect(root).toEqualHtml(`
            <wc-block-title
                is-small="true" 
                text="Lorem ipsum dolor sit amet"
            >
                <mock:shadow-root>
                    <div class="block-title">
                        <h3 class="block-title__text block-title__text--is-small">
                            Lorem ipsum dolor sit amet
                        </h3>
                    </div>
                </mock:shadow-root>
            </wc-block-title>
        `)
    })
})
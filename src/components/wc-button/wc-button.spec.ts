import { newSpecPage } from "@stencil/core/testing"
import { WC_Button } from "./wc-button"

describe("WC Button", () => {
    it("renders component as a link", async () => {
        const { root } = await newSpecPage({
            components: [WC_Button],
            html: `
                <wc-button
                    text="View More"
                    link="/movies"
                    new-tab="${false}"
                    is-text="${false}"
                    is-large="${false}"
                ></wc-button>
            `
        })

        expect(root).toEqualHtml(`
            <wc-button
                is-large="false" 
                is-text="false" 
                link="/movies" 
                new-tab="false" 
                text="View More"
            >
                <mock:shadow-root>
                    <a class="cta-button cta-button__link" href="/movies" target="_self">
                        View More
                    </a>
                </mock:shadow-root>
            </wc-button>
        `)
    })

    it("renders component as a cta", async () => {
        const { root } = await newSpecPage({
            components: [WC_Button],
            html: `
                <wc-button
                    text="Load More"
                    is-text="${false}"
                    is-large="${false}"
                ></wc-button>
            `
        })

        expect(root).toEqualHtml(`
            <wc-button
                is-large="false" 
                is-text="false" 
                text="Load More"
            >
                <mock:shadow-root>
                    <button class="cta-button">
                        Load More
                    </button>
                </mock:shadow-root>
            </wc-button>
        `)
    })
})
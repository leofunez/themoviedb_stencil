import { newSpecPage } from "@stencil/core/testing"
import { WC_FiveStars } from "./wc-five-stars"

describe("WC Five Stars", () => {
    it("renders component with no numbers", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${8.7}
                    show-number="${false}"
                    size="medium"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="8.7" show-number="false" size="medium">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-medium">
                        <div class="five-stars__container" style="width: 100px; height: 20px;">
                            <div class="five-stars__yellow" style="width: 87%;">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })

    it("renders component with numbers", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${8.7}
                    show-number="${true}"
                    size="medium"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="8.7" show-number="true" size="medium">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-medium five-stars--with-number">
                        <span class="five-stars__number">
                            87%
                        </span>
                        <div class="five-stars__container" style="width: 100px; height: 20px;">
                            <div class="five-stars__yellow" style="width: 87%;">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })

    it("renders component fully filled", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${10.7}
                    show-number="${false}"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="10.7" show-number="false">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-medium">
                        <div class="five-stars__container" style="width: 100px; height: 20px;">
                            <div class="five-stars__yellow" style="width: 100%;">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })

    it("renders component with negative average value", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${-10}
                    show-number="${false}"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="-10" show-number="false">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-medium">
                        <div class="five-stars__container" style="width: 100px; height: 20px;">
                            <div class="five-stars__yellow" style="width: 0;">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                                <wc-star size="20"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })

    it("renders component with small size", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${9.0}
                    show-number="${false}"
                    size="small"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="9" show-number="false" size="small">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-small">
                        <div class="five-stars__container" style="width: 75px; height: 15px;">
                            <div class="five-stars__yellow" style="width: 90%;">
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                                <wc-star size="15"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })

    it("renders component with large size", async () => {
        const { root } = await newSpecPage({
            components: [WC_FiveStars],
            html: `
                <wc-five-stars
                    average=${9.0}
                    show-number="${false}"
                    size="large"
                >
                </wc-five-stars>
            `
        })

        expect(root).toEqualHtml(`
            <wc-five-stars average="9" show-number="false" size="large">
                <mock:shadow-root>
                    <div class="five-stars five-stars--is-large">
                        <div class="five-stars__container" style="width: 150px; height: 30px;">
                            <div class="five-stars__yellow" style="width: 90%;">
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                            </div>
                            <div class="five-stars__white">
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                                <wc-star size="30"></wc-star>
                            </div>
                        </div>
                    </div>
                </mock:shadow-root>
            </wc-five-stars>
        `)
    })
})
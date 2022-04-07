import { newSpecPage } from "@stencil/core/testing"
import { WC_Average } from "./wc-average"

describe("WC Average", () => {
    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_Average],
            html: `<wc-average percentage='8.7'></wc-average>`
        })

        expect(root).toEqualHtml(`
            <wc-average percentage='8.7'>
                <mock:shadow-root>
                    <div class="average">
                        <div class="average__outer">
                            <div class="average__inner">
                                <span class="average__number">
                                    87<i class="average__percentage">%</i>
                                </span>
                            </div>
                        </div>
                        <svg height="60px" version="1.1" width="60px" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="GradientColor">
                                <stop offset="0%" stop-color="#FF004D"></stop>
                                <stop offset="100%" stop-color="#FF004D"></stop>
                                </linearGradient>
                            </defs>
                            <circle cx="30" cy="30" r="22" stroke="#121333" stroke-dashoffset="0" stroke-linecap="round"></circle>
                            <circle cx="30" cy="30" r="22" stroke="red" stroke-dashoffset="18.200000000000017" stroke-linecap="round"></circle>
                        </svg>
                    </div>
                </mock:shadow-root>
            </wc-average>
        `)
    })
})
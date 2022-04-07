import { newSpecPage } from "@stencil/core/testing"

// Components
import { WC_SearchInput } from "./wc-search-input"

describe("WC_SearchInput", () => {
    it("renders component", async () => {
        const { root } = await newSpecPage({
            components: [WC_SearchInput],
            html: `<wc-search-input is-on-menu='${true}'></wc-search-input>`
        })
        
        expect(root).toEqualHtml(`
            <wc-search-input is-on-menu=\"true\">
                <mock:shadow-root>
                    <form>
                        <div class=\"search-input search-input--is-on-menu\">
                            <button class=\"search-input__submit\" type=\"submit\"></button>
                            <input class=\"input input--is-white search-input__input\" placeholder=\"Search for a movie, tv show or person...\" type=\"search\" value=\"\">
                        </div>
                    </form>
                </mock:shadow-root>
            </wc-search-input>
        `)
    })
})
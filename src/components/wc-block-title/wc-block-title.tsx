import { Component, Prop, h } from "@stencil/core"

@Component({
    tag: "wc-block-title",
    styleUrl: "wc-block-title.scss",
    shadow: true
})
export class WC_BlockTitle {
    @Prop() text: string
    @Prop() ctaText: string
    @Prop() ctaLink: string
    @Prop() isSmall: boolean = false

    render() {
        return(
            <div class="block-title">
                {!!this.isSmall ? (
                    <h3 class="block-title__text block-title__text--is-small">{this.text}</h3>
                ) : (
                    <h2 class="block-title__text">{this.text}</h2>
                )}
                {this.ctaText && <wc-button text={this.ctaText} link={this.ctaLink}></wc-button>}
            </div>
        )
    }
}
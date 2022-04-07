import { Component, Prop, h } from "@stencil/core"

@Component({
    tag: "wc-page-title",
    styleUrl: "wc-page-title.scss",
    shadow: true
})
export class WC_PageTitle {
    @Prop() text: string

    render() {
        return (
            <h1 class="page-title">{this.text}</h1>
        )
    }
}
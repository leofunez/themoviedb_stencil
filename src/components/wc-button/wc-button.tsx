import { Component, Prop, h } from "@stencil/core"

@Component({
    tag: "wc-button",
    styleUrl: "wc-button.scss",
    shadow: true
})
export class WC_Button {
    @Prop() text: string
    @Prop() link: string
    @Prop() newTab: boolean = false
    @Prop() isText: boolean = false
    @Prop() isLarge: boolean = false
    
    render() {
        const isTextProp: string = this.isText ? "cta-button cta-button--only-text" : "cta-button"
        const isLargeProp: string = this.isLarge ? "cta-button--is-large" : ""

        return (
            this.link ? (
                <a 
                    class={`${isTextProp} ${isLargeProp} cta-button__link`} 
                    href={this.link}
                    target={this.newTab ? "_blank" : "_self"}
                >{this.text}</a>
            ): (
                <button class={`${isTextProp} ${isLargeProp}`}>{this.text}</button>
            )
        )
    }
}
import { Component, Prop, State, h } from "@stencil/core"

@Component({
    tag: "wc-five-stars",
    styleUrl: "wc-five-stars.scss",
    shadow: true
})
export class WC_FiveStars {
    @Prop() average: number
    @Prop() showNumber: boolean
    @Prop() size: "small" | "medium" | "large" = "medium"

    @State() starSize: number = 30
    @State() classString: string = ""

    componentWillLoad() {
        this.classString = `${this.showNumber ? 'five-stars--with-number ' : ''}${this.size ? 'five-stars--is-' + this.size : ''}`
        this.starSize = (this.size === "small") ? 15 : (this.size === "medium" ? 20 : 30) 
    }

    render() {
        const containerStyles = {
            width: `${this.starSize*5}px`,
            height: `${this.starSize}px`
        }
        
        const activeStarsStyles = {
            width: `${this.average >= 0 && this.average <= 10 ? `${this.average*10}%` : (this.average >= 10 ? "100%" : "0")}`
        }
        
        const averageString = (this.average >= 0 && this.average <= 10) ? `${Math.floor(this.average * 10).toString()}%` : (this.average > 10 ? "100%" : "0%")

        return (
            <div class={`five-stars ${this.classString}`}>
                {this.showNumber && <span class="five-stars__number">{averageString}</span>}
                
                <div class="five-stars__container" style={containerStyles}>
                    <div class="five-stars__yellow" style={activeStarsStyles}>                    
                        <wc-star size={this.starSize}></wc-star>
                        <wc-star size={this.starSize}></wc-star>
                        <wc-star size={this.starSize}></wc-star>
                        <wc-star size={this.starSize}></wc-star>
                        <wc-star size={this.starSize}></wc-star>
                    </div>
                    <div class="five-stars__white">
                        <wc-star size={this.starSize} is-active={false}></wc-star>
                        <wc-star size={this.starSize} is-active={false}></wc-star>
                        <wc-star size={this.starSize} is-active={false}></wc-star>
                        <wc-star size={this.starSize} is-active={false}></wc-star>
                        <wc-star size={this.starSize} is-active={false}></wc-star>
                    </div>
                </div>
            </div>
        )
    }
}
import { Component, Prop, State, h, Watch, Event, EventEmitter } from "@stencil/core"

// Constants
import { COLORS } from "../../constants/colors.constant"

@Component({
    tag: "wc-like",
    styleUrl: "wc-like.scss",
    shadow: true
})
export class WC_Like {
    @Prop() fillColor?: string = COLORS.RED
    @Prop() strokeColor?: string = COLORS.DARKEST
    @Prop() strokeWidth?: number = 2
    @Prop() isActive: boolean = false
    @Prop() size?: number = 28
    @Prop() paddingStyle: string
    @Prop() isAbsolute?: boolean

    @State() deactivatedColor: string = COLORS.WHITE
    @State() isActiveState: boolean = false

    componentWillLoad() {
        this.isActiveState = this.isActive
    }

    // Methods
    @Event({
        eventName: "toggleLikeClick", 
        bubbles: true
    }) toggleLikeClick: EventEmitter<boolean>
    onClickHandler(): void {
        this.isActiveState = !this.isActiveState
        this.toggleLikeClick.emit(this.isActiveState)
    }

    @Watch("isActive")
    isActivePropHandler(): void {
        this.isActiveState = this.isActive
    }

    render() {
        const positionString = this.isAbsolute ? "like--is-absolute": ""
        const activeString = this.isActive ? "like--is-active" : ""

        return (
            <button 
                onClick={this.onClickHandler.bind(this)}
                class={`like ${positionString} ${activeString}`} 
                style={{
                    width: `${this.size.toString()}px`, 
                    height: `${(this.size + 2).toString()}px`, 
                    padding: this.paddingStyle || ""
                }}
            >
                <svg 
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 30"
                    fill="none"
                >
                    <path 
                        d="M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z" 
                        fill={this.isActiveState ? this.fillColor : 'transparent'}
                        stroke={this.isActiveState ? this.fillColor : this.deactivatedColor}
                        stroke-width={this.strokeWidth}
                    />
                </svg>
            </button>
        )
    }
}
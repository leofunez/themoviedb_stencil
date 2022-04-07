import { Component, Prop, State, h } from "@stencil/core"

@Component({
    tag: "wc-average",
    styleUrl: "wc-average.scss",
    shadow: true
})
export class WC_Average {
    @State() dashoffset: number = 0
    @Prop() percentage: number = 0

    componentWillLoad() {
        const totalOffset:number = 140
        this.dashoffset = totalOffset - (totalOffset * (this.percentage / 10))
    }

    render() {
        return (
            <div class="average">
                <div class="average__outer">
                    <div class="average__inner">
                        <span class="average__number">
                            {Math.floor(this.percentage * 10)}
                            <i class="average__percentage">%</i>
                        </span>
                    </div>
                </div>

                <svg 
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.1"
                    width="60px"
                    height="60px"
                >
                    <defs>
                        <linearGradient id="GradientColor">
                            <stop offset="0%" stop-color="#FF004D" />
                            <stop offset="100%" stop-color="#FF004D" />
                        </linearGradient>
                    </defs>
                    <circle 
                        cx="30" 
                        cy="30" 
                        r="22" 
                        stroke-linecap="round"
                        stroke="#121333"
                        stroke-dashoffset={0}
                    />
                    <circle 
                        cx="30" 
                        cy="30" 
                        r="22" 
                        stroke-linecap="round"
                        stroke="red"
                        stroke-dashoffset={this.dashoffset}
                    />
                </svg>
            </div>
        )
    }
}
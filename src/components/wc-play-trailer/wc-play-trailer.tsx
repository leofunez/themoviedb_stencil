import { Component, Prop, Event, h, EventEmitter } from "@stencil/core"

@Component({
    tag: "wc-play-trailer",
    styleUrl: "wc-play-trailer.scss",
    shadow: true
})
export class WC_PlayTrailer {
    @Prop() text: string = "Play Trailer"

    // Methods
    @Event({ 
        eventName: "openVideoOverlay",
        bubbles: true 
    }) openVideoOverlay: EventEmitter<boolean>
    openVideoHandler(): void {
        this.openVideoOverlay.emit(true)
    }

    // @Listen("closeVideoOverlay", { target: "body" })
    // closeVideoOverlayHandler(): void {
    //     this.openVideoOverlay.emit(false)
    // }

    render() {
        return (
            <button class="play-trailer" onClick={() => this.openVideoHandler()}>{this.text}</button>
        )
    }
}
import { Component, Prop, h, State, Event, EventEmitter, Listen } from "@stencil/core"

@Component({
    tag: "wc-video-overlay",
    styleUrl: "wc-video-overlay.scss",
    shadow: true
})
export class WC_VideoOverlay {
    @Prop() isActive: boolean = false
    @Prop() videoSource: string = ""
    
    @State() isOpen: boolean = false

    // Lifecycle
    componentWillLoad() {
        this.isOpen = this.isActive || false
    }

    // Methods
    @Event({
        eventName: "closeVideoOverlay", 
        bubbles: true
    }) closeVideoOverlay: EventEmitter<boolean>
    closeVideoHandler(): void {
        this.closeVideoOverlay.emit(false)
        this.isOpen = false
    }

    @Listen("openVideoOverlay", { target: "body" })
    openVideoOverlayHandler(): void {
        this.isOpen = true
    }

    render() {
        return (
            this.isOpen && this.videoSource && (
                <div class="video-overlay">
                    <div class="video-overlay__content">
                        <button class="video-overlay__close" onClick={this.closeVideoHandler.bind(this)}>
                            Close <i class="video-overlay__close-icon">✕</i>
                        </button>
                        <iframe 
                            class="video-overlay__iframe"
                            width="100%" 
                            height="100%" 
                            src={this.videoSource}
                            frameborder="0"
                            allowfullScreen>
                        </iframe>
                    </div>
                </div>
            )
        )
    }
}
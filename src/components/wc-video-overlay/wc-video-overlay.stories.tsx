export default {
    title: "Atom/Video Overlay"
}

export const Default = ({
    openModal
}) => {
    return (`
        <wc-video-overlay video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" is-active=${openModal}></wc-video-overlay>
    `)
}

Default.args = {
    openModal: true
}
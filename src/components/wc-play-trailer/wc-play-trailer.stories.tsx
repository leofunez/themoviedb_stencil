export default {
    title: "Molecule/Play Trailer"
}

export const Default = ({text}) => {
    const openModal = false
    return (`
        <wc-play-trailer text='${text}'></wc-play-trailer>
        <wc-video-overlay video-source="https://www.youtube.com/embed/fWQrd6cwJ0A" is-active=${openModal}></wc-video-overlay>
    `)
}

Default.args = {
    text: "Play Trailer"
}
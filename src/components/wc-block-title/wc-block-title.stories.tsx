export default {
    title: "Atom/Block Title"
}
export const Default = ({text, cta, isSmall}) => {
    return (
        `<wc-block-title text='${text}' cta-text='${cta.text}' is-small='${isSmall}'></wc-block-title>`
    )
}

Default.args = {
    text: "Lorem ipsum dolor sit amet",
    cta: {
        text: "View all →"
    },
    isSmall: false
}
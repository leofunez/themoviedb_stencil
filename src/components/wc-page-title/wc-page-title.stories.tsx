export default {
    title: "Atom/Page Title"
}

export const Default = ({text}) => {
    return `<wc-page-title text='${text}'></wc-page-title>`
}

Default.args = {
    text: "Movies"
}
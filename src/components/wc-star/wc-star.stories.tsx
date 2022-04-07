export default {
    title: "Atom/Star"
}

export const Default = ({
    size,
    isActive
}) => {
    return `<wc-star size='${size}' is-active='${isActive}'></wc-star>`
}

Default.args = {
    size: 30,
    isActive: true
}
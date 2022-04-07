export default {
    title: "Atom/Average"
}

export const Default = ({
    percentage
}) => {
    return (
        `<wc-average percentage='${percentage}'></wc-average>`
    )
}

Default.args = {
    percentage: 8.7
}
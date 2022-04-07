export default {
    title: "Molecule/Five Stars"
}

export const Default = ({
    average,
    showNumber,
    size
}) => {
    return (
        `<wc-five-stars
            average=${average}
            show-number=${showNumber}
            size=${size}
        ></wc-five-stars>`
    )
}

Default.args = {
    average: 8.7,
    showNumber: false,
    size: "medium"
}
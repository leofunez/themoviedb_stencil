export default {
    title: "Molecule/Search Input"
}
export const Default = ({isOnMenu}) => {
    return (
        `<wc-search-input is-on-menu='${isOnMenu}'></wc-search-input>`
    )
}

Default.args = {
    isOnMenu: true
}
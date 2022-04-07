export default {
    title: "Atom/Button"
}

export const Default = ({
    text,
    isText,
    newTab,
    link,
    isLarge
}) => {
    return(
        `<wc-button 
            text='${text}' 
            link=${link}
            new-tab=${newTab} 
            is-text=${isText} 
            is-large=${isLarge}
        ></wc-button>`
    )
}
Default.args = {
    text: 'Load more',
    newTab: false,
    link: '/home',
    isText: true,
    isLarge: false
}
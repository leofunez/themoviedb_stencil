// Mock data
import moviesMockData from "../../mock/movies.json"

export default {
    title: "Molecule/Post Card",
    argTypes: {
        size: {
            options: ["mini-card", "medium", "large"],
            control: { type: 'select' },
        }
    }
}

export const Movie = ({size}) => {
    const dataString = JSON.stringify(moviesMockData.results[0]) || ""

    return (
        `<div style="max-width: 250px">
            <wc-post-card data-string='${dataString}' size='${size}'></wc-post-card>
        </div>`
    )
}
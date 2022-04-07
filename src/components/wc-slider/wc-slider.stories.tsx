export default {
    title: "Organism/Slider"
}

// Mock data
import moviesData from "../../mock/slide.json"

export const Default = () => {
    const dataString = JSON.stringify(moviesData.slice(0, 5)).replace(/'/g,"#")

    return (
        `<div style="max-width: 100%">
            <wc-slider posts-string='${dataString}'></wc-slider>
        </div>
        `
    )
}
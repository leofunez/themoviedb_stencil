export default {
    title: "Organism/Top Detail"
}

export const Default = ({
    headline,
    tagline,
    overview,
    date,
    average,
    videoSource
}) => {
    return (
        `<wc-top-detail 
            post-id="508947" 
            backdrop="/fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg" 
            headline='${headline} '
            tagline='${tagline} '
            overview='${overview}'
            date='${date}'
            average=${average}
            type='movie'
            video-source='${videoSource}'
        ></wc-top-detail>`
    )
}

Default.args = {
    headline: "Turning Red",
    overview: "Thirteen-year-old Mei is experiencing the awkwardness of being a teenager with a twist - when she gets too excited, she transforms into a giant red panda.",
    tagline: "Growing up is a beast.",
    date: "2016-08-03",
    average: 7.1,
    videoSource: "https://www.youtube.com/embed/LGvNKGMYA3g",
}
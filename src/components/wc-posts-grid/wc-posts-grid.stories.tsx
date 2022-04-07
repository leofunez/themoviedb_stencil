export default {
    title: "Organism/Posts Grid"
}

// Mock data
import moviesData from "../../mock/movies.json"
import tvShowsData from "../../mock/tv-shows.json"
import peopleData from "../../mock/people.json"

// Movies
export const Movies = ({size}) => {
    const dataString = JSON.stringify(moviesData).replace(/'/g,"#")
    return `<wc-posts-grid posts-string='${dataString}' type='movie' size='${size}'></wc-posts-grid>`
}

Movies.args = {
    size: "large"
}

// Tv Shows
export const TvShows = ({size}) => {
    const dataString = JSON.stringify(tvShowsData).replace(/'/g,"#")
    return `<wc-posts-grid posts-string='${dataString}' type='tv-show' size='${size}'></wc-posts-grid>`
}

TvShows.args = {
    size: "large"
}

// People
export const People = ({size}) => {
    const dataString = JSON.stringify(peopleData).replace(/'/g,"#")
    return `<wc-posts-grid posts-string='${dataString}' type='person' size='${size}'></wc-posts-grid>`
}

People.args = {
    size: "large"
}
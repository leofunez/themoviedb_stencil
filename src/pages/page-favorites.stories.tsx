export default {
    title: "Pages/Favorites"
}

// Mock data
import moviesData from "../mock/movies.json"

export const Default = () => {
    const storageMovies = JSON.parse(localStorage.getItem("storageMovies"))
    const storagePosts = moviesData.results.filter(post => {
        return storageMovies.some(item => item.toString() === post.id)
    })
    const newMoviesArr = {"posts": []}
    newMoviesArr.posts = [...storagePosts]

    const newMoviesArrStr = JSON.stringify(newMoviesArr)

    if (!storageMovies?.length) return `<p style='color: white'>There are no favorite posts!</p>`
    return (
        `<section  style="max-width: 1280px">
            <wc-posts-grid posts-string='${newMoviesArrStr}' type='movie' size='large' refresh-posts='${true}'></wc-posts-grid>
        </section>`
    )
}
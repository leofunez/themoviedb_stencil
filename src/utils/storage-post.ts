const storagePost = (postType: string, postId: number) => {
    let storageMovies: Array<number>
    let storageTVShows: Array<number>
    let storagePeople: Array<number>

    if ( postType === "movie") {
        storageMovies = JSON.parse(localStorage.getItem("storageMovies") || "[]")
        if ( storageMovies.includes(postId) ) {
            const idx = storageMovies.indexOf(postId)
            storageMovies.splice(idx, 1)
        } else {
            storageMovies.push(postId)
        }

        localStorage.setItem("storageMovies", JSON.stringify(storageMovies))
    } 

    if ( postType === "tv-show") {
        storageTVShows = JSON.parse(localStorage.getItem("storageTVShows") || "[]")
        if ( storageTVShows.includes(postId) ) {
            const idx = storageTVShows.indexOf(postId)
            storageTVShows.splice(idx, 1)
        } else {
            storageTVShows.push(postId)
        }

        localStorage.setItem("storageTVShows", JSON.stringify(storageTVShows))
    } 

    if ( postType === "person") {
        storagePeople = JSON.parse(localStorage.getItem("storagePeople") || "[]")
        if ( storagePeople.includes(postId) ) {
            const idx = storagePeople.indexOf(postId)
            storagePeople.splice(idx, 1)
        } else {
            storagePeople.push(postId)
        }

        localStorage.setItem("storagePeople", JSON.stringify(storagePeople))
    } 
}

const checkStoragePost = (postType: string, postId: number): boolean => {
    if ( postType === "tv-show") {
        const storageItem = JSON.parse(localStorage.getItem("storageTVShows") || "[]")
        return storageItem.indexOf(postId) !== -1
    }

    if ( postType === "person") {
        const storageItem = JSON.parse(localStorage.getItem("storagePeople") || "[]")
        return storageItem.indexOf(postId) !== -1
    }
    
    if ( postType === "movie") {
        const storageItem = JSON.parse(localStorage.getItem("storageMovies") || "[]")
        return storageItem.indexOf(postId) !== -1
    }
    
    return false
}

const getPostsOnStorage = (): object => {
    const movies = JSON.parse(localStorage.getItem("storageMovies") || "[]").length || 0
    const tvShows = JSON.parse(localStorage.getItem("storageTVShows") || "[]").length || 0
    const people = JSON.parse(localStorage.getItem("storagePeople") || "[]").length || 0
    
    return {movies, tvShows, people}
}

export {storagePost, checkStoragePost, getPostsOnStorage}
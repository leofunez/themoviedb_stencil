import { PersonTypes } from "./person.interface"

type VideosTypes = {
    name: string,
    key: string,
    site: string,
    official: boolean
}

type GenresTypes = {
    name: string
}

export interface APIResponse<T> {
    post_detail: T
}

export interface PostResponseTypes {
    post_detail: APIResponse<PostTypes>
}

export interface PostTypes {
    __typename: string,
    id: string,
    title: string,
    character: string,
    media_type?: string,
    budget?: string,
    homepage?: string,
    adult: boolean,
    genre_ids: Array<number>,
    genres: Array<GenresTypes>,
    original_title: string,
    original_language: string,
    overview: string,
    popularity: number,
    poster_path?: string,
    backdrop_path?: string,
    profile_path?: string,
    release_date?: string,
    first_air_date?: string,
    name: string,
    video: boolean,
    vote_average: number,
    vote_count: number,
    isSmall?: boolean,
    tagline?: string,
    isLarge?: boolean,
    type?: string,
    known_for?: Array<PostTypes>,
    videos?: Array<VideosTypes>
    recommendations?: Array<PostTypes>,
    cast?: Array<PersonTypes>
}

export interface PostFavParamsType {
    postId: number,
    postFavoriteState: boolean
    postType: string
}
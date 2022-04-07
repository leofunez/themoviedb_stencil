import { PostTypes } from "./post.interface"

export interface PersonTypes {
    id: number,
    name: string,
    popularity: number,
    profile_path: string,
    known_for: Array<PostTypes>,
    isLarge?: boolean,
    character?: string,
    biography?: string,
    birthday?: string,
    place_of_birth?: string,
    also_known_as?: string[],
    casting?: Array<PostTypes>,
    homepage?: string,
    known_for_department: string,
    gender: number
}
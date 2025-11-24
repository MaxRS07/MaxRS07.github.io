import { Url } from "next/dist/shared/lib/router/router";

export interface Icon {
    name: string,
    imgUrl: Url,
    altUrl?: Url,
}
const Rust: Icon = { name: "Rust", imgUrl: "https://cdn.simpleicons.org/rust" }
const JS: Icon = { name: "JavaScript", imgUrl: "https://cdn.simpleicons.org/javascript" }

export interface DisplayProject {
    name: string,
    desc: string,

    tags: Icon[],
    imageURL?: Url,
    extraMedia?: Url[],

    github?: Url
}

export const DisplayProjects: DisplayProject[] = [
    {
        name: "Test",
        desc: "testing a project card",
        tags: [Rust, JS],
    }
]
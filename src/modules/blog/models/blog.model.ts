export interface Post {
    id: string;
    slug: string;
    backgroundImage: string;
    heading: string;
    subHeading: string;
    meta: string;
    body: string;
}

export type ResultsPost = Post;

export interface CreatePostPayload {
    slug?: string;
    backgroundImage: string;
    heading: string;
    subHeading: string;
    meta?: string;
    body: string;
}

export interface UpdatePostPayload {
    backgroundImage?: string;
    heading?: string;
    subHeading?: string;
    meta?: string;
    body?: string;
}

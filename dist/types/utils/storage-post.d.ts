declare const storagePost: (postType: string, postId: number) => void;
declare const checkStoragePost: (postType: string, postId: number) => boolean;
declare const getPostsOnStorage: () => object;
export { storagePost, checkStoragePost, getPostsOnStorage };

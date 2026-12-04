export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface BlogAuthor {
  id: number | null;
  name: string;
}

export interface BlogFeaturedImage {
  id: number;
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
}

export interface BlogPostCard {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  modifiedAt: string;
  author: BlogAuthor | null;
  categories: BlogCategory[];
  featuredImage: BlogFeaturedImage | null;
}

export interface BlogPostDetail extends BlogPostCard {
  contentHtml: string;
  readingMinutes: number;
}

export interface BlogPagination {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface BlogPostsResponse {
  posts: BlogPostCard[];
  pagination: BlogPagination;
}

export interface BlogCategoriesResponse {
  categories: BlogCategory[];
}

export interface BlogApiErrorResponse {
  error: {
    code: string;
    message: string;
    field?: string;
  };
}

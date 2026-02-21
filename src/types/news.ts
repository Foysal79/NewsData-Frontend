export type NewsArticle = {
  externalId: string;

  title?: string;
  link?: string;
  description?: string;
  content?: string;

  pubDate?: string; // ISO string from backend Date
  language?: string;

  country: string[];
  category: string[];
  creator: string[];

  datatype?: string;

  source_name?: string;
  source_id?: string;
};

export type NewsListResponse = {
  success: boolean;
  data: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    items: NewsArticle[];
  };
};

export type Filters = {
  from?: string;      // yyyy-mm-dd
  to?: string;        // yyyy-mm-dd
  author?: string;
  language?: string;
  country?: string;
  datatype?: string;
  category: string[]; // multi
};
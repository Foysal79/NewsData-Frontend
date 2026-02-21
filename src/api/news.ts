import { api } from "./client";
import type { Filters, NewsListResponse } from "../types/news";

export async function fetchNews(args: {
  page: number;
  limit: number;
  filters: Filters;
}) {
  const { page, limit, filters } = args;

  const params: Record<string, string> = {
    page: String(page),
    limit: String(limit),
  };

  if (filters.from) params.from = filters.from;
  if (filters.to) params.to = filters.to;
  if (filters.author?.trim()) params.author = filters.author.trim();
  if (filters.language) params.language = filters.language;
  if (filters.country) params.country = filters.country;
  if (filters.datatype) params.datatype = filters.datatype;
  if (filters.category?.length) params.category = filters.category.join(",");

  const res = await api.get<NewsListResponse>("/news", { params });
  return res.data;
}

import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const articleStatuses = ["draft", "published", "scheduled", "unpublished"] as const;

export type ArticleStatus = (typeof articleStatuses)[number];
export type ArticleContentBlock = { type: "paragraph" | "heading"; text: string };
export type ArticleRecord = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  cover_image: string | null;
  cover_storage_path?: string | null;
  category: string;
  author_id: string;
  author_name: string;
  status: ArticleStatus;
  published_at: string | null;
  scheduled_at: string | null;
  content: ArticleContentBlock[];
  seo_title: string;
  meta_description: string;
  keywords: string[];
  sources: { title: string; url: string }[];
  related_youtube_id: string | null;
  created_at: string;
  updated_at: string;
};

const articleFields = "id, slug, title, summary, cover_image, category, author_id, author_name, status, published_at, scheduled_at, content, seo_title, meta_description, keywords, sources, related_youtube_id, created_at, updated_at";

const articleInput = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(180),
  summary: z.string().trim().max(500).default(""),
  cover_image: z.string().max(1000).nullable().default(null),
  category: z.string().trim().max(80).default(""),
  author_name: z.string().trim().min(1).max(100),
  status: z.enum(articleStatuses),
  published_at: z.string().datetime().nullable().default(null),
  scheduled_at: z.string().datetime().nullable().default(null),
  content: z.array(z.object({ type: z.enum(["paragraph", "heading"]), text: z.string().max(10000) })).max(300),
  seo_title: z.string().trim().max(180).default(""),
  meta_description: z.string().trim().max(320).default(""),
  keywords: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
  sources: z.array(z.object({ title: z.string().trim().min(1).max(200), url: z.string().url().max(1000) })).max(50).default([]),
  related_youtube_id: z.string().regex(/^[A-Za-z0-9_-]{11}$/).nullable().default(null),
});

function serializeArticle(row: Record<string, unknown>): ArticleRecord {
  return {
    ...row,
    content: Array.isArray(row.content) ? row.content : [],
    keywords: Array.isArray(row.keywords) ? row.keywords : [],
    sources: Array.isArray(row.sources) ? row.sources : [],
  } as ArticleRecord;
}

async function withCoverUrl(article: ArticleRecord): Promise<ArticleRecord> {
  if (!article.cover_image) return { ...article, cover_storage_path: null };
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const origin = request?.url ? new URL(request.url).origin : "";
  return {
    ...article,
    cover_storage_path: article.cover_image,
    cover_image: `${origin}/api/public/article-covers/${encodeURIComponent(article.slug)}`,
  };
}

async function withEditorCoverUrl(article: ArticleRecord): Promise<ArticleRecord> {
  if (!article.cover_image) return { ...article, cover_storage_path: null };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.storage.from("article-covers").createSignedUrl(article.cover_image, 60 * 60 * 2);
  if (error) {
    console.error("[articles] Could not create an editor cover preview:", error.message);
    return { ...article, cover_storage_path: article.cover_image, cover_image: null };
  }
  return { ...article, cover_storage_path: article.cover_image, cover_image: data.signedUrl };
}

export const publishedArticlesQueryOptions = () => queryOptions({
  queryKey: ["articles", "published"],
  queryFn: () => getPublishedArticles(),
  staleTime: 60_000,
});

export const getPublishedArticles = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  await supabaseAdmin.rpc("publish_due_articles");
  const { data, error } = await supabaseAdmin
    .from("articles")
    .select(articleFields)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false });
  if (error) throw new Error("Published articles could not be loaded.");
  return Promise.all((data ?? []).map((row) => withCoverUrl(serializeArticle(row))));
});

export const getPublishedArticle = createServerFn({ method: "GET" })
  .inputValidator((value: unknown) => z.object({ slug: z.string().min(1).max(100) }).parse(value))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.rpc("publish_due_articles");
    const { data: row, error } = await supabaseAdmin
      .from("articles")
      .select(articleFields)
      .eq("slug", data.slug)
      .eq("status", "published")
      .not("published_at", "is", null)
      .lte("published_at", new Date().toISOString())
      .maybeSingle();
    if (error) throw new Error("Article could not be loaded.");
    return row ? withCoverUrl(serializeArticle(row)) : null;
  });

export const listEditorArticles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to manage articles.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.from("articles").select(articleFields).order("updated_at", { ascending: false });
    if (error) throw new Error("Your articles could not be loaded.");
    return Promise.all((data ?? []).map((row) => withEditorCoverUrl(serializeArticle(row))));
  });

export const saveArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => articleInput.parse(value))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to manage articles.");
    if (data.status === "published" && !data.published_at) {
      throw new Error("Choose a publication date before publishing.");
    }
    if (data.status === "scheduled" && !data.scheduled_at) {
      throw new Error("Choose a scheduled publication time.");
    }
    if (data.cover_image && /^https?:\/\//i.test(data.cover_image)) {
      throw new Error("Choose a cover image uploaded in this editor.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const values = {
      slug: data.slug,
      title: data.title,
      summary: data.summary,
      cover_image: data.cover_image,
      category: data.category,
      author_id: context.userId,
      author_name: data.author_name,
      status: data.status,
      published_at: data.status === "published" ? data.published_at : null,
      scheduled_at: data.status === "scheduled" ? data.scheduled_at : null,
      content: data.content,
      seo_title: data.seo_title,
      meta_description: data.meta_description,
      keywords: data.keywords,
      sources: data.sources,
      related_youtube_id: data.related_youtube_id,
      updated_at: new Date().toISOString(),
    };
    const query = data.id
      ? supabaseAdmin.from("articles").update(values).eq("id", data.id)
      : supabaseAdmin.from("articles").insert(values);
    const { data: saved, error } = await query.select(articleFields).single();
    if (error) {
      if (error.code === "23505") throw new Error("That article URL is already in use. Choose another URL.");
      console.error("[articles] Save failed:", error.message);
      throw new Error("The article could not be saved. Please try again.");
    }
    return withEditorCoverUrl(serializeArticle(saved));
  });

export const getEditorProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to manage articles.");
    const { data, error } = await context.supabase.from("profiles").select("display_name, avatar_url").eq("id", context.userId).maybeSingle();
    if (error) throw new Error("Your author profile could not be loaded.");
    return { display_name: data?.display_name ?? "", avatar_url: data?.avatar_url ?? null };
  });

export const saveEditorProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => z.object({ display_name: z.string().trim().min(1).max(100) }).parse(value))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to manage articles.");
    const { error } = await context.supabase.from("profiles").upsert({
      id: context.userId,
      display_name: data.display_name,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("Your author profile could not be saved.");
    return { display_name: data.display_name };
  });

export const deleteArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => z.object({ id: z.string().uuid() }).parse(value))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to manage articles.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("articles").delete().eq("id", data.id);
    if (error) throw new Error("The article could not be removed.");
    return { id: data.id };
  });

export const uploadArticleCover = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => z.object({ fileName: z.string().min(1).max(160), contentType: z.enum(["image/jpeg", "image/png", "image/webp"]), base64: z.string().min(1).max(8_000_000) }).parse(value))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (roleError || !allowed) throw new Error("You do not have permission to upload cover images.");
    const base64Data = data.base64.includes(",") ? data.base64.split(",").at(-1) : data.base64;
    if (!base64Data) throw new Error("The cover image could not be read.");
    const binary = Uint8Array.from(atob(base64Data), (character) => character.charCodeAt(0));
    if (binary.byteLength > 5 * 1024 * 1024) throw new Error("Cover images must be 5 MB or smaller.");
    const extension = data.contentType === "image/jpeg" ? "jpg" : data.contentType.split("/")[1];
    const path = `${context.userId}/${crypto.randomUUID()}.${extension}`;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.storage.from("article-covers").upload(path, binary, {
      contentType: data.contentType,
      upsert: false,
    });
    if (error) {
      console.error("[articles] Cover upload failed:", error.message);
      throw new Error("The cover image could not be uploaded.");
    }
    return { path };
  });
CREATE TABLE public.youtube_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cache_key text NOT NULL UNIQUE,
  channel_id text,
  data jsonb NOT NULL DEFAULT '[]'::jsonb,
  fetched_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.youtube_cache TO service_role;
GRANT SELECT ON public.youtube_cache TO anon;
GRANT SELECT ON public.youtube_cache TO authenticated;

ALTER TABLE public.youtube_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read-only access to YouTube cache"
ON public.youtube_cache
FOR SELECT
TO anon, authenticated
USING (true);
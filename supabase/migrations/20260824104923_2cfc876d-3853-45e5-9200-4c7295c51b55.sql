CREATE TABLE public.substack_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cache_key text NOT NULL UNIQUE,
  data jsonb NOT NULL DEFAULT '[]'::jsonb,
  fetched_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.substack_cache TO service_role;
GRANT ALL ON public.substack_cache TO service_role;
GRANT SELECT ON public.substack_cache TO anon;
GRANT SELECT ON public.substack_cache TO authenticated;

ALTER TABLE public.substack_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read-only access to Substack cache"
ON public.substack_cache
FOR SELECT
TO anon, authenticated
USING (true);
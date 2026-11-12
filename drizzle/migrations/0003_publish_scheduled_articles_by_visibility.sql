DROP POLICY "Published articles are public" ON public.articles;
CREATE POLICY "Published and due scheduled articles are public" ON public.articles
FOR SELECT TO anon, authenticated
USING (
  (status = 'published' AND published_at IS NOT NULL AND published_at <= now())
  OR
  (status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= now())
);
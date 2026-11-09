CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, coalesce(nullif(split_part(NEW.email, '@', 1), ''), 'GeoNexus360 author'))
  ON CONFLICT (id) DO NOTHING;

  IF lower(coalesce(NEW.email, '')) = 'connectgeonexus@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'editor')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_geonexus_profile
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

CREATE POLICY "Editors can read article cover files" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'article-covers' AND public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Editors can upload article cover files" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'article-covers' AND public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Editors can update article cover files" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'article-covers' AND public.has_role(auth.uid(), 'editor')) WITH CHECK (bucket_id = 'article-covers' AND public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Editors can delete article cover files" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'article-covers' AND public.has_role(auth.uid(), 'editor'));
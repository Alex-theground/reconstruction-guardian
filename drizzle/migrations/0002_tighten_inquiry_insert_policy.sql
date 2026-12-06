DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON public.contact_inquiries;
CREATE POLICY "Anyone can submit a valid inquiry" ON public.contact_inquiries
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(org_name)) BETWEEN 1 AND 200
  AND length(btrim(contact_name)) BETWEEN 1 AND 100
  AND length(btrim(phone)) BETWEEN 5 AND 40
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 255
  AND (position IS NULL OR length(position) <= 100)
  AND (stage IS NULL OR length(stage) <= 100)
  AND (households IS NULL OR length(households) <= 100)
  AND (message IS NULL OR length(message) <= 5000)
  AND (service_type IS NULL OR service_type IN ('association','apartment','조합 업무','아파트감사','조합감사','아파트 외부감사'))
);
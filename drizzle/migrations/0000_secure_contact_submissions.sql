CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  service text NOT NULL CHECK (char_length(service) BETWEEN 1 AND 100),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 2 AND 120),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 4000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM PUBLIC, anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);

CREATE TABLE public.contact_submission_limits (
  ip_hash text PRIMARY KEY CHECK (ip_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 1 CHECK (request_count > 0)
);
GRANT ALL ON public.contact_submission_limits TO service_role;
REVOKE ALL ON public.contact_submission_limits FROM PUBLIC, anon, authenticated;
ALTER TABLE public.contact_submission_limits ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submission_limits_window_started_at_idx ON public.contact_submission_limits (window_started_at);

CREATE OR REPLACE FUNCTION public.submit_contact_request(
  p_ip_hash text,
  p_name text,
  p_email text,
  p_service text,
  p_subject text,
  p_message text
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_request_count integer;
  v_submission_id uuid;
BEGIN
  DELETE FROM public.contact_submission_limits
  WHERE window_started_at < v_now - interval '24 hours';

  INSERT INTO public.contact_submission_limits (ip_hash, window_started_at, request_count)
  VALUES (p_ip_hash, v_now, 1)
  ON CONFLICT (ip_hash) DO UPDATE
  SET window_started_at = CASE
        WHEN public.contact_submission_limits.window_started_at <= v_now - interval '10 minutes' THEN v_now
        ELSE public.contact_submission_limits.window_started_at
      END,
      request_count = CASE
        WHEN public.contact_submission_limits.window_started_at <= v_now - interval '10 minutes' THEN 1
        ELSE public.contact_submission_limits.request_count + 1
      END
  RETURNING request_count INTO v_request_count;

  IF v_request_count > 5 THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.contact_submissions (name, email, service, subject, message)
  VALUES (p_name, p_email, p_service, p_subject, p_message)
  RETURNING id INTO v_submission_id;

  RETURN v_submission_id;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_contact_request(text, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_contact_request(text, text, text, text, text, text) TO service_role;
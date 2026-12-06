DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;

CREATE POLICY "Anyone can submit a lead" ON public.leads
FOR INSERT TO anon, authenticated
WITH CHECK (
  btrim(name) <> ''
  AND mobile = btrim(mobile)
  AND mobile ~ '^[0-9+ ]{10,15}$'
  AND email = btrim(email)
  AND length(email) <= 255
  AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND loan_type IN (
    'Personal Loan',
    'Business Loan',
    'Home Loan',
    'Car Loan',
    'Loan Against Property'
  )
  AND (employment IS NULL OR employment IN ('Salaried', 'Self Employed', 'Business Owner', 'Other'))
  AND (location IS NULL OR location IN (
    'Goregaon West, Mumbai',
    'Nalasopara East, Palghar',
    'Online / Phone Consultation'
  ))
  AND status = 'new'::public.lead_status
  AND notes IS NULL
  AND assigned_to IS NULL
);
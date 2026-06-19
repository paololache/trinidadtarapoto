CREATE TABLE public.appointment_status_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  appointment_id UUID NOT NULL,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID,
  changed_by_email TEXT,
  changed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_status_history_appointment ON public.appointment_status_history(appointment_id, changed_at DESC);

GRANT SELECT, INSERT ON public.appointment_status_history TO authenticated;
GRANT ALL ON public.appointment_status_history TO service_role;

ALTER TABLE public.appointment_status_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view status history"
ON public.appointment_status_history
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert status history"
ON public.appointment_status_history
FOR INSERT
TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE OR REPLACE FUNCTION public.log_appointment_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email TEXT;
BEGIN
  IF TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status THEN
    SELECT email INTO v_email FROM auth.users WHERE id = auth.uid();
    INSERT INTO public.appointment_status_history (
      appointment_id, old_status, new_status, changed_by, changed_by_email
    ) VALUES (
      NEW.id, OLD.status, NEW.status, auth.uid(), v_email
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_log_appointment_requests_status
AFTER UPDATE ON public.appointment_requests
FOR EACH ROW
EXECUTE FUNCTION public.log_appointment_status_change();

CREATE TRIGGER trg_log_appointments_status
AFTER UPDATE ON public.appointments
FOR EACH ROW
EXECUTE FUNCTION public.log_appointment_status_change();
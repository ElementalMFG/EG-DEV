-- Helper function to create customer record (bypasses RLS)
CREATE OR REPLACE FUNCTION public.create_customer_record(
  p_user_id UUID,
  p_email TEXT,
  p_first_name TEXT,
  p_last_name TEXT
)
RETURNS customers
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result customers;
BEGIN
  INSERT INTO customers (
    id,
    email,
    first_name,
    last_name,
    customer_tier,
    email_verified,
    account_status,
    loyalty_points
  ) VALUES (
    p_user_id,
    p_email,
    p_first_name,
    p_last_name,
    'retail',
    true,
    'active',
    0
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    updated_at = NOW()
  RETURNING * INTO result;

  RETURN result;
END;
$$;

-- Grant execute to service role and authenticated users
GRANT EXECUTE ON FUNCTION public.create_customer_record(UUID, TEXT, TEXT, TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION public.create_customer_record(UUID, TEXT, TEXT, TEXT) TO authenticated;

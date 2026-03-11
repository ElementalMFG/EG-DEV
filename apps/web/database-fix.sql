
-- Create helper function with SECURITY DEFINER to bypass RLS
CREATE OR REPLACE FUNCTION public.create_or_update_customer(
  p_user_id UUID,
  p_email TEXT,
  p_first_name TEXT,
  p_last_name TEXT,
  p_customer_tier TEXT DEFAULT 'retail',
  p_email_verified BOOLEAN DEFAULT true,
  p_account_status TEXT DEFAULT 'active'
)
RETURNS TABLE (
  id UUID,
  email TEXT,
  first_name TEXT,
  last_name TEXT,
  customer_tier TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  INSERT INTO public.customers (
    id, email, first_name, last_name, customer_tier,
    email_verified, account_status, loyalty_points
  ) VALUES (
    p_user_id, p_email, p_first_name, p_last_name, p_customer_tier,
    p_email_verified, p_account_status, 0
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    updated_at = NOW()
  RETURNING
    customers.id,
    customers.email,
    customers.first_name,
    customers.last_name,
    customers.customer_tier;
END;
$$;

-- Grant permissions
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO authenticated;
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO service_role;
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO anon;

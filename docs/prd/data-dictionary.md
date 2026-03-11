# Data Dictionary

## MVP Tables - Business Automation:

### Customer Account Management:
- **customers table**: id (UUID), created_at (timestamp), email (text), password_hash (text), first_name (text), last_name (text), phone (text), company (text), tax_id (text), customer_type (text), account_status (text), email_verified (boolean), preferred_contact_method (text), marketing_opt_in (boolean), customer_tier (text), total_spent (decimal), total_rentals (integer), last_login (timestamp), profile_image (text).

- **customer_addresses table**: id (UUID), customer_id (UUID), address_type (text), company_name (text), street_address (text), address_line_2 (text), city (text), state (text), postal_code (text), country (text), is_default (boolean), delivery_instructions (text), created_at (timestamp).

- **customer_sessions table**: id (UUID), customer_id (UUID), session_token (text), expires_at (timestamp), user_agent (text), ip_address (text), created_at (timestamp), last_activity (timestamp).

### E-Commerce & Transaction Management:
- **shopping_cart table**: id (UUID), customer_id (UUID), session_id (text), equipment_id (UUID), quantity (integer), cart_type (text), rental_start_date (timestamp), rental_end_date (timestamp), unit_price (decimal), created_at (timestamp), updated_at (timestamp).

- **orders table**: id (UUID), customer_id (UUID), order_number (text), order_type (text), status (text), subtotal (decimal), tax_amount (decimal), shipping_amount (decimal), total_amount (decimal), currency (text), payment_status (text), fulfillment_status (text), shipping_address (JSONB), billing_address (JSONB), order_notes (text), estimated_delivery (timestamp), created_at (timestamp).

- **order_items table**: id (UUID), order_id (UUID), equipment_id (UUID), quantity (integer), unit_price (decimal), total_price (decimal), item_type (text), rental_start_date (timestamp), rental_end_date (timestamp), rental_duration_days (integer), item_status (text), tracking_number (text).

- **rentals table**: id (UUID), customer_id (UUID), order_id (UUID), rental_number (text), status (text), rental_start_date (timestamp), rental_end_date (timestamp), actual_return_date (timestamp), deposit_amount (decimal), total_rental_cost (decimal), late_fees (decimal), damage_fees (decimal), deposit_returned (boolean), pickup_address (JSONB), return_address (JSONB), special_instructions (text), created_at (timestamp).

- **rental_items table**: id (UUID), rental_id (UUID), equipment_id (UUID), quantity (integer), condition_out (text), condition_in (text), damage_notes (text), replacement_cost (decimal), returned_quantity (integer), missing_quantity (integer), damaged_quantity (integer).

- **payments table**: id (UUID), customer_id (UUID), order_id (UUID), stripe_payment_intent_id (text), stripe_charge_id (text), payment_method (text), payment_method_details (JSONB), amount (decimal), currency (text), status (text), payment_type (text), processed_at (timestamp), refunded_amount (decimal), refunded_at (timestamp), failure_reason (text), stripe_fee (decimal), application_fee (decimal), dispute_id (text), chargeback_status (text), receipt_url (text), invoice_id (text), metadata (JSONB), webhook_events (JSONB).

- **payment_methods table**: id (UUID), customer_id (UUID), stripe_payment_method_id (text), type (text), card_brand (text), card_last_four (text), card_exp_month (integer), card_exp_year (integer), bank_name (text), is_default (boolean), billing_address (JSONB), created_at (timestamp), last_used (timestamp).

- **stripe_webhooks table**: id (UUID), stripe_event_id (text), event_type (text), processed (boolean), processed_at (timestamp), data (JSONB), created_at (timestamp), attempts (integer), last_error (text).

- **refunds table**: id (UUID), payment_id (UUID), stripe_refund_id (text), amount (decimal), reason (text), status (text), requested_by (UUID), processed_at (timestamp), metadata (JSONB).

### Customer Relationship Management:
- **customer_wishlists table**: id (UUID), customer_id (UUID), equipment_id (UUID), notes (text), priority (integer), created_at (timestamp), notify_when_available (boolean).

- **customer_notifications table**: id (UUID), customer_id (UUID), type (text), title (text), message (text), read (boolean), email_sent (boolean), sms_sent (boolean), push_sent (boolean), related_order_id (UUID), related_rental_id (UUID), created_at (timestamp), expires_at (timestamp).

- **customer_pricing table**: id (UUID), customer_id (UUID), equipment_id (UUID), pricing_type (text), discount_percentage (decimal), fixed_price (decimal), minimum_quantity (integer), valid_from (timestamp), valid_until (timestamp), created_by (UUID), approved (boolean).

- **loyalty_rewards table**: id (UUID), customer_id (UUID), points_earned (integer), points_used (integer), points_balance (integer), tier_level (text), tier_benefits (JSONB), last_updated (timestamp), expires_at (timestamp).

### Inventory Management & Equipment Operations:
- **inventory_transactions table**: id (UUID), equipment_id (UUID), transaction_type (text), quantity_change (integer), previous_quantity (integer), new_quantity (integer), reason (text), reference_id (UUID), created_by (UUID), created_at (timestamp), notes (text).

- **equipment_maintenance table**: id (UUID), equipment_id (UUID), maintenance_type (text), scheduled_date (timestamp), completed_date (timestamp), performed_by (text), cost (decimal), description (text), parts_used (JSONB), condition_before (text), condition_after (text), next_maintenance_due (timestamp), warranty_affected (boolean), documentation_urls (array of text).

- **equipment_availability table**: id (UUID), equipment_id (UUID), start_date (timestamp), end_date (timestamp), status (text), reservation_type (text), customer_id (UUID), order_id (UUID), rental_id (UUID), blocked_reason (text), created_at (timestamp).

- **equipment_depreciation table**: id (UUID), equipment_id (UUID), depreciation_method (text), purchase_cost (decimal), current_value (decimal), annual_depreciation_rate (decimal), useful_life_years (integer), accumulated_depreciation (decimal), last_updated (timestamp), tax_depreciation (decimal).

- **equipment_insurance table**: id (UUID), equipment_id (UUID), policy_number (text), insurance_provider (text), coverage_amount (decimal), deductible (decimal), premium_annual (decimal), policy_start (timestamp), policy_end (timestamp), coverage_type (array of text), claims_history (JSONB).

- **restock_alerts table**: id (UUID), equipment_id (UUID), alert_type (text), threshold_quantity (integer), current_quantity (integer), priority (text), status (text), created_at (timestamp), acknowledged_by (UUID), acknowledged_at (timestamp), resolved_at (timestamp).

- **equipment_utilization_analytics table**: id (UUID), equipment_id (UUID), period_start (timestamp), period_end (timestamp), total_rental_days (integer), total_available_days (integer), utilization_rate (decimal), revenue_generated (decimal), maintenance_costs (decimal), profit_margin (decimal), booking_frequency (integer), average_rental_duration (decimal).

### Communication & Notification System:
- **email_templates table**: id (UUID), name (text), subject (text), html_content (text), text_content (text), template_type (text), variables (JSONB), active (boolean), created_at (timestamp), updated_at (timestamp).

- **notification_queue table**: id (UUID), recipient_type (text), recipient_id (UUID), channel (text), template_id (UUID), variables (JSONB), scheduled_at (timestamp), sent_at (timestamp), status (text), attempts (integer), error_message (text), message_id (text).

- **communication_logs table**: id (UUID), customer_id (UUID), channel (text), recipient (text), message (text), status (text), sent_at (timestamp), delivered_at (timestamp), opened_at (timestamp), clicked_at (timestamp), template_id (UUID), metadata (JSONB).

### File & Media Management:
- **file_uploads table**: id (UUID), filename (text), original_filename (text), file_path (text), file_size (integer), mime_type (text), uploaded_by (UUID), entity_type (text), entity_id (UUID), is_public (boolean), cdn_url (text), created_at (timestamp).

- **image_variants table**: id (UUID), original_file_id (UUID), variant_type (text), width (integer), height (integer), file_path (text), cdn_url (text), created_at (timestamp).

### Background Jobs & System Operations:
- **job_queue table**: id (UUID), job_type (text), priority (integer), payload (JSONB), status (text), scheduled_at (timestamp), started_at (timestamp), completed_at (timestamp), attempts (integer), max_attempts (integer), error_message (text), created_at (timestamp).

- **system_logs table**: id (UUID), level (text), message (text), context (JSONB), user_id (UUID), ip_address (text), user_agent (text), created_at (timestamp), request_id (UUID).

- **audit_trail table**: id (UUID), entity_type (text), entity_id (UUID), action (text), old_values (JSONB), new_values (JSONB), changed_by (UUID), ip_address (text), user_agent (text), created_at (timestamp).

### Customer Support & Service Management:
- **support_tickets table**: id (UUID), customer_id (UUID), ticket_number (text), subject (text), description (text), priority (text), status (text), category (text), assigned_to (UUID), created_at (timestamp), updated_at (timestamp), resolved_at (timestamp), satisfaction_rating (integer), feedback (text).

- **ticket_messages table**: id (UUID), ticket_id (UUID), sender_type (text), sender_id (UUID), message (text), attachments (JSONB), is_internal (boolean), created_at (timestamp).

### Tax & Shipping Management:
- **tax_rates table**: id (UUID), country (text), state (text), city (text), postal_code (text), tax_rate (decimal), tax_type (text), active (boolean), effective_date (timestamp).

- **shipping_zones table**: id (UUID), name (text), countries (array of text), states (array of text), postal_codes (array of text), shipping_methods (JSONB), created_at (timestamp).

- **shipping_rates table**: id (UUID), zone_id (UUID), method (text), min_weight (decimal), max_weight (decimal), min_value (decimal), max_value (decimal), rate (decimal), free_shipping_threshold (decimal).

### Equipment Warranties & Documentation:
- **equipment_warranties table**: id (UUID), equipment_id (UUID), warranty_type (text), provider (text), coverage_details (text), start_date (timestamp), end_date (timestamp), terms_document (text), claim_process (text).

- **equipment_manuals table**: id (UUID), equipment_id (UUID), document_type (text), title (text), version (text), file_url (text), language (text), created_at (timestamp), updated_at (timestamp).

### Lead & Customer Management:
- **leads table**: id (UUID), created_at (timestamp), name (text), email (text), phone (text), company (text), message (text), status (text), source (text), service_type (text), inquiry_type (text), lead_score (integer), qualification_notes (JSONB), last_contacted (timestamp), next_follow_up (timestamp), estimated_value (decimal), priority (text).

- **email_sequences table**: id (UUID), lead_id (UUID), sequence_name (text), email_subject (text), email_content (text), send_delay_hours (integer), sent_at (timestamp), opened_at (timestamp), clicked_at (timestamp).

- **appointments table**: id (UUID), lead_id (UUID), scheduled_at (timestamp), type (text), status (text), notes (text), reminder_sent (boolean), google_calendar_event_id (text), google_meet_link (text), attendee_emails (array of text).

- **inquiry_types table**: id (UUID), name (text), description (text), routing_email (text), auto_response_template (text), priority_level (integer), requires_scheduling (boolean).

- **google_integrations table**: id (UUID), integration_type (text), google_user_id (text), access_token (text), refresh_token (text), calendar_id (text), expires_at (timestamp), created_at (timestamp).

### Product & Service Management:
- **equipment table**: id (UUID), created_at (timestamp), name (text), description (text), image_urls (array of text), category (text), equipment_type (text), brand (text), model (text), sku (text), is_for_sale (boolean), is_for_rent (boolean), sale_price (decimal), rental_price_daily (decimal), rental_price_weekly (decimal), rental_price_monthly (decimal), stock_quantity (integer), reserved_quantity (integer), rented_quantity (integer), minimum_stock_level (integer), availability_status (text), condition_rating (text), last_maintenance_date (timestamp), replacement_cost (decimal), weight (decimal), dimensions (JSONB), power_requirements (text), specifications (JSONB), agent_generated_copy (JSONB), seo_keywords (array of text), structured_data_markup (JSONB), semantic_entities (JSONB), conversational_description (text), llmo_score (decimal), view_count (integer), featured (boolean), requires_deposit (boolean), deposit_amount (decimal).

- **services table**: id (UUID), name (text), description (text), category (text), base_price (decimal), pricing_model (text), features (array of text), seo_content (JSONB), structured_data_markup (JSONB), conversational_summary (text), semantic_tags (array of text), llmo_optimization_data (JSONB), case_studies (array of UUID).

### Content & SEO Management:
- **blog_posts table**: id (UUID), title (text), slug (text), content (text), excerpt (text), author_id (UUID), published_at (timestamp), status (text), seo_keywords (array of text), meta_description (text), featured_image (text), view_count (integer), agent_generated (boolean), performance_score (decimal), ai_search_performance (JSONB), structured_data (JSONB), semantic_entities (JSONB), conversational_readiness_score (decimal), llm_recommendation_score (decimal), ai_search_rankings (JSONB), llmo_optimized (boolean).

- **seo_keywords table**: id (UUID), keyword (text), search_volume (integer), difficulty (integer), current_ranking (integer), target_ranking (integer), conversational_variants (array of text), entity_associations (JSONB), llmo_optimization_score (decimal), ai_search_engine_rankings (JSONB), perplexity_ranking (integer), searchgpt_ranking (integer), claude_search_ranking (integer), gemini_search_ranking (integer), llm_recommendation_frequency (integer), ai_assistant_visibility (JSONB), content_created (boolean), last_updated (timestamp).

- **backlink_opportunities table**: id (UUID), domain (text), authority_score (integer), contact_email (text), opportunity_type (text), status (text), notes (text), created_at (timestamp).

### Portfolio & Case Studies:
- **portfolio_projects table**: id (UUID), created_at (timestamp), title (text), client_name (text), description (text), image_urls (array of text), project_type (text), services_used (array of text), equipment_used (array of UUID), budget_range (text), duration_days (integer), testimonial (text), featured (boolean), sort_order (integer), seo_optimized (boolean).

- **testimonials table**: id (UUID), client_name (text), company (text), content (text), rating (integer), project_id (UUID), featured (boolean), approved (boolean), created_at (timestamp).

### Analytics & Business Intelligence:
- **analytics_daily table**: id (UUID), date (date), page_views (integer), unique_visitors (integer), bounce_rate (decimal), avg_session_duration (integer), conversion_rate (decimal), leads_generated (integer), revenue_attributed (decimal), ai_search_referrals (integer), llm_recommendation_clicks (integer), perplexity_visits (integer), searchgpt_visits (integer), claude_search_visits (integer), gemini_search_visits (integer), ai_search_conversion_rate (decimal).

- **competitor_analysis table**: id (UUID), competitor_name (text), domain (text), keywords_tracked (array of text), ranking_data (JSONB), ai_search_rankings (JSONB), llm_recommendation_frequency (JSONB), backlink_count (integer), content_analysis (JSONB), llmo_score_comparison (decimal), last_analyzed (timestamp).

### Admin & System:
- **admin_users table**: id (UUID), email (text), role (text), permissions (array of text), created_at (timestamp), last_login (timestamp).

- **automated_tasks table**: id (UUID), task_type (text), description (text), status (text), scheduled_at (timestamp), completed_at (timestamp), result (JSONB), error_message (text).

- **notifications table**: id (UUID), user_id (UUID), type (text), title (text), message (text), read (boolean), created_at (timestamp), action_url (text).

## Post-MVP Tables:

- **social_media_assets table**: id (UUID), created_at (timestamp), source_platform (text), media_url (text), caption (text), asset_type (text), published_on_site (boolean), sync_date (timestamp), engagement_metrics (JSONB).

- **campaigns table**: id (UUID), name (text), description (text), start_date (timestamp), end_date (timestamp), status (text), budget (decimal), platforms (array of text), automated_rules (JSONB), performance_metrics (JSONB).
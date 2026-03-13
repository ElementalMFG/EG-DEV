# Schema Audit Report

## Overview
This report analyzes the changes made to the `20250930000000_initial_schema.sql` file (unstaged local edits) compared to the original version in the Git repository, and evaluates these changes against the official requirements defined in `docs/stories/1.3-database-schema.md`.

## Key Findings

### 1. The Good: Necessary Architectural Fixes
- **Moved `equipment_categories`**: The `equipment_categories` table was correctly moved to appear *before* the `equipment` table. This was a critical fix because the `equipment` table references `equipment_categories.id` as a foreign key (`category_id`).
- **Foreign Keys**: Added the `category_id` to `equipment` which successfully links products to their hierarchical categories.
- **Added `display_order`**: Added to `equipment_categories` to allow custom sorting, which aligns with standard UI needs.
- **Payment Method**: Added `payment_method` to the `orders` table, improving e-commerce transaction tracking.

### 2. The Bad: Field Duplications and Naming Mismatches
During the schema edits, several fields were added that directly duplicate or conflict with the explicitly defined fields in the original Story 1.3 specification. This causes "schema bloat" and will lead to confusion when developers or AI agents try to use the database.

**A. `customers` table:**
- **Added**: `name`
- **Story Spec**: `first_name`, `last_name`
- **Issue**: Duplication. We should either drop `name` or drop `first_name`/`last_name`. (Standard practice is to keep `first_name` and `last_name`).

**B. `rentals` table:**
- **Added**: `start_date`, `end_date`, `total_amount`, `returned_at`
- **Story Spec**: `rental_start_date`, `rental_end_date`, `total_rental_cost`, `actual_return_date`
- **Issue**: Complete duplication. We now have two sets of fields doing the exact same thing with different names.

**C. `equipment` table:**
- **Added**: `price_per_day`, `price_per_week`, `quantity_total`, `quantity_available`
- **Story Spec**: `rental_price_daily`, `rental_price_weekly`, `total_quantity`, `available_quantity`
- **Issue**: Complete duplication. The newly added fields directly conflict with the story specs. 

**D. `notification_queue` table:**
- **Added**: `scheduled_for`, `email_data`, `sms_data`
- **Removed**: `content`
- **Story Spec**: `scheduled_at`, `content`
- **Issue**: Naming mismatch (`scheduled_for` vs `scheduled_at`). Also, removing `content` and replacing it with JSONB objects changes the architectural intent of the notifications table.

### 3. Missing or Unverified AI/LLMO Fields
While the diff doesn't show the removal of AI fields, we need to ensure that the core LLMO (Large Language Model Optimization) fields defined in the story are still intact and utilized correctly:
- `equipment.llmo_score`
- `equipment.conversational_description`
- `equipment.semantic_entities`
- `blog_posts.ai_search_performance`

## How We Should Proceed

To ensure the database schema aligns perfectly with the application architecture and works flawlessly for future development phases, we must execute the following remediation plan:

### Step 1: Schema Cleanup & Alignment
We need to run a cleanup pass on `apps/web/supabase/migrations/20250930000000_initial_schema.sql` to remove the duplicated fields. 
*Rule of thumb: The fields defined in `docs/stories/1.3-database-schema.md` take precedence.*
- Remove `start_date`, `end_date`, `total_amount`, `returned_at` from `rentals`.
- Remove `price_per_day`, `price_per_week`, `quantity_total`, `quantity_available` from `equipment`.
- Remove `name` from `customers` (rely on `first_name` and `last_name`).
- Revert `scheduled_for` back to `scheduled_at` in `notification_queue`.

### Step 2: Preserve the Good Fixes
- Keep `equipment_categories` at the top of the file.
- Keep `category_id` in `equipment`.
- Keep `payment_method` in `orders`.

### Step 3: TypeScript Types Sync
Once the SQL schema is cleaned up and finalized, we must regenerate or manually update the Supabase TypeScript types (`types/supabase.ts` or similar) so the frontend and API layers don't break due to the removed duplicate fields.

### Step 4: Seed Data Validation
Ensure that `apps/web/supabase/seed.sql` uses the correct field names (e.g., `rental_start_date` instead of `start_date`).

### Step 5: Commit and Deploy
Once the schema strictly matches the Story 1.3 requirements without duplicates, we commit the changes and apply them to the local Supabase instance (`npx supabase db reset`).
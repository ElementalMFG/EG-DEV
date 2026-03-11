export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          action_description: string
          action_type: string
          admin_user_id: string | null
          affected_users: number | null
          after_state: Json | null
          anonymization_date: string | null
          before_state: Json | null
          business_impact: string | null
          changes_summary: string | null
          compliance_relevant: boolean | null
          created_at: string | null
          id: string
          ip_address: unknown | null
          request_method: string | null
          request_payload: Json | null
          request_url: string | null
          resource_id: string | null
          resource_name: string | null
          resource_type: string | null
          response_status: number | null
          retention_required_until: string | null
          risk_level: string | null
          session_id: string | null
          user_agent: string | null
        }
        Insert: {
          action_description: string
          action_type: string
          admin_user_id?: string | null
          affected_users?: number | null
          after_state?: Json | null
          anonymization_date?: string | null
          before_state?: Json | null
          business_impact?: string | null
          changes_summary?: string | null
          compliance_relevant?: boolean | null
          created_at?: string | null
          id?: string
          ip_address?: unknown | null
          request_method?: string | null
          request_payload?: Json | null
          request_url?: string | null
          resource_id?: string | null
          resource_name?: string | null
          resource_type?: string | null
          response_status?: number | null
          retention_required_until?: string | null
          risk_level?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          action_description?: string
          action_type?: string
          admin_user_id?: string | null
          affected_users?: number | null
          after_state?: Json | null
          anonymization_date?: string | null
          before_state?: Json | null
          business_impact?: string | null
          changes_summary?: string | null
          compliance_relevant?: boolean | null
          created_at?: string | null
          id?: string
          ip_address?: unknown | null
          request_method?: string | null
          request_payload?: Json | null
          request_url?: string | null
          resource_id?: string | null
          resource_name?: string | null
          resource_type?: string | null
          response_status?: number | null
          retention_required_until?: string | null
          risk_level?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_audit_log_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_notifications: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          action_deadline: string | null
          action_label: string | null
          action_required: boolean | null
          action_url: string | null
          admin_user_id: string | null
          auto_resolve: boolean | null
          click_count: number | null
          created_at: string | null
          details: Json | null
          escalated: boolean | null
          escalated_at: string | null
          escalated_to: string | null
          expires_at: string | null
          id: string
          last_clicked_at: string | null
          message: string
          read: boolean | null
          read_at: string | null
          related_entity_id: string | null
          related_entity_type: string | null
          resolved: boolean | null
          resolved_at: string | null
          severity: string | null
          source_reference_id: string | null
          source_system: string | null
          team_id: string | null
          title: string
          type: string
          updated_at: string | null
        }
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          action_deadline?: string | null
          action_label?: string | null
          action_required?: boolean | null
          action_url?: string | null
          admin_user_id?: string | null
          auto_resolve?: boolean | null
          click_count?: number | null
          created_at?: string | null
          details?: Json | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_to?: string | null
          expires_at?: string | null
          id?: string
          last_clicked_at?: string | null
          message: string
          read?: boolean | null
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          resolved?: boolean | null
          resolved_at?: string | null
          severity?: string | null
          source_reference_id?: string | null
          source_system?: string | null
          team_id?: string | null
          title: string
          type: string
          updated_at?: string | null
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          action_deadline?: string | null
          action_label?: string | null
          action_required?: boolean | null
          action_url?: string | null
          admin_user_id?: string | null
          auto_resolve?: boolean | null
          click_count?: number | null
          created_at?: string | null
          details?: Json | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_to?: string | null
          expires_at?: string | null
          id?: string
          last_clicked_at?: string | null
          message?: string
          read?: boolean | null
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          resolved?: boolean | null
          resolved_at?: string | null
          severity?: string | null
          source_reference_id?: string | null
          source_system?: string | null
          team_id?: string | null
          title?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_notifications_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_notifications_escalated_to_fkey"
            columns: ["escalated_to"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_notifications_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "admin_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_team_members: {
        Row: {
          admin_user_id: string
          id: string
          is_active: boolean | null
          joined_at: string | null
          role_in_team: string | null
          team_id: string
          team_permissions: string[] | null
        }
        Insert: {
          admin_user_id: string
          id?: string
          is_active?: boolean | null
          joined_at?: string | null
          role_in_team?: string | null
          team_id: string
          team_permissions?: string[] | null
        }
        Update: {
          admin_user_id?: string
          id?: string
          is_active?: boolean | null
          joined_at?: string | null
          role_in_team?: string | null
          team_id?: string
          team_permissions?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_team_members_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "admin_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_teams: {
        Row: {
          active_projects: number | null
          backup_lead_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          level: number | null
          member_count: number | null
          name: string
          office_location: string | null
          parent_team_id: string | null
          shared_resources: string[] | null
          team_email: string | null
          team_lead_id: string | null
          team_performance_score: number | null
          team_permissions: Json | null
          team_phone: string | null
          team_type: string | null
          updated_at: string | null
        }
        Insert: {
          active_projects?: number | null
          backup_lead_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          level?: number | null
          member_count?: number | null
          name: string
          office_location?: string | null
          parent_team_id?: string | null
          shared_resources?: string[] | null
          team_email?: string | null
          team_lead_id?: string | null
          team_performance_score?: number | null
          team_permissions?: Json | null
          team_phone?: string | null
          team_type?: string | null
          updated_at?: string | null
        }
        Update: {
          active_projects?: number | null
          backup_lead_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          level?: number | null
          member_count?: number | null
          name?: string
          office_location?: string | null
          parent_team_id?: string | null
          shared_resources?: string[] | null
          team_email?: string | null
          team_lead_id?: string | null
          team_performance_score?: number | null
          team_permissions?: Json | null
          team_phone?: string | null
          team_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_teams_backup_lead_id_fkey"
            columns: ["backup_lead_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_teams_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_teams_parent_team_id_fkey"
            columns: ["parent_team_id"]
            isOneToOne: false
            referencedRelation: "admin_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_teams_team_lead_id_fkey"
            columns: ["team_lead_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_users: {
        Row: {
          access_level: number | null
          account_locked: boolean | null
          api_access_enabled: boolean | null
          api_key_hash: string | null
          api_last_used: string | null
          api_rate_limit: number | null
          auth_provider: string | null
          auth_provider_id: string | null
          backup_codes: string[] | null
          created_at: string | null
          created_by: string | null
          current_session_id: string | null
          customer_satisfaction_score: number | null
          date_format: string | null
          department: string | null
          desktop_notifications: boolean | null
          display_name: string | null
          email: string
          email_notifications: boolean | null
          email_verified: boolean | null
          emergency_contact: string | null
          emergency_phone: string | null
          employee_id: string | null
          employment_status: string | null
          failed_login_attempts: number | null
          first_name: string
          force_password_change: boolean | null
          hire_date: string | null
          id: string
          is_active: boolean | null
          job_title: string | null
          language: string | null
          last_activity: string | null
          last_login: string | null
          last_name: string
          locked_until: string | null
          login_count: number | null
          manager_id: string | null
          notes: string | null
          notification_frequency: string | null
          password_expires_at: string | null
          password_hash: string | null
          performance_rating: number | null
          permission_groups: string[] | null
          permissions: Json | null
          phone: string | null
          profile_image_url: string | null
          role: string
          salary_range: string | null
          sms_notifications: boolean | null
          tasks_completed: number | null
          theme_preference: string | null
          timezone: string | null
          two_factor_enabled: boolean | null
          two_factor_secret: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          access_level?: number | null
          account_locked?: boolean | null
          api_access_enabled?: boolean | null
          api_key_hash?: string | null
          api_last_used?: string | null
          api_rate_limit?: number | null
          auth_provider?: string | null
          auth_provider_id?: string | null
          backup_codes?: string[] | null
          created_at?: string | null
          created_by?: string | null
          current_session_id?: string | null
          customer_satisfaction_score?: number | null
          date_format?: string | null
          department?: string | null
          desktop_notifications?: boolean | null
          display_name?: string | null
          email: string
          email_notifications?: boolean | null
          email_verified?: boolean | null
          emergency_contact?: string | null
          emergency_phone?: string | null
          employee_id?: string | null
          employment_status?: string | null
          failed_login_attempts?: number | null
          first_name: string
          force_password_change?: boolean | null
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          job_title?: string | null
          language?: string | null
          last_activity?: string | null
          last_login?: string | null
          last_name: string
          locked_until?: string | null
          login_count?: number | null
          manager_id?: string | null
          notes?: string | null
          notification_frequency?: string | null
          password_expires_at?: string | null
          password_hash?: string | null
          performance_rating?: number | null
          permission_groups?: string[] | null
          permissions?: Json | null
          phone?: string | null
          profile_image_url?: string | null
          role?: string
          salary_range?: string | null
          sms_notifications?: boolean | null
          tasks_completed?: number | null
          theme_preference?: string | null
          timezone?: string | null
          two_factor_enabled?: boolean | null
          two_factor_secret?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          access_level?: number | null
          account_locked?: boolean | null
          api_access_enabled?: boolean | null
          api_key_hash?: string | null
          api_last_used?: string | null
          api_rate_limit?: number | null
          auth_provider?: string | null
          auth_provider_id?: string | null
          backup_codes?: string[] | null
          created_at?: string | null
          created_by?: string | null
          current_session_id?: string | null
          customer_satisfaction_score?: number | null
          date_format?: string | null
          department?: string | null
          desktop_notifications?: boolean | null
          display_name?: string | null
          email?: string
          email_notifications?: boolean | null
          email_verified?: boolean | null
          emergency_contact?: string | null
          emergency_phone?: string | null
          employee_id?: string | null
          employment_status?: string | null
          failed_login_attempts?: number | null
          first_name?: string
          force_password_change?: boolean | null
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          job_title?: string | null
          language?: string | null
          last_activity?: string | null
          last_login?: string | null
          last_name?: string
          locked_until?: string | null
          login_count?: number | null
          manager_id?: string | null
          notes?: string | null
          notification_frequency?: string | null
          password_expires_at?: string | null
          password_hash?: string | null
          performance_rating?: number | null
          permission_groups?: string[] | null
          permissions?: Json | null
          phone?: string | null
          profile_image_url?: string | null
          role?: string
          salary_range?: string | null
          sms_notifications?: boolean | null
          tasks_completed?: number | null
          theme_preference?: string | null
          timezone?: string | null
          two_factor_enabled?: boolean | null
          two_factor_secret?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_users_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_users_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_users_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_model_performance: {
        Row: {
          avg_response_time_ms: number | null
          created_at: string | null
          date: string
          id: string
          model_name: string
          operation_type: string
          quality_score_avg: number | null
          successful_operations: number | null
          total_cost_cents: number | null
          total_operations: number | null
          total_tokens_input: number | null
          total_tokens_output: number | null
        }
        Insert: {
          avg_response_time_ms?: number | null
          created_at?: string | null
          date: string
          id?: string
          model_name: string
          operation_type: string
          quality_score_avg?: number | null
          successful_operations?: number | null
          total_cost_cents?: number | null
          total_operations?: number | null
          total_tokens_input?: number | null
          total_tokens_output?: number | null
        }
        Update: {
          avg_response_time_ms?: number | null
          created_at?: string | null
          date?: string
          id?: string
          model_name?: string
          operation_type?: string
          quality_score_avg?: number | null
          successful_operations?: number | null
          total_cost_cents?: number | null
          total_operations?: number | null
          total_tokens_input?: number | null
          total_tokens_output?: number | null
        }
        Relationships: []
      }
      ai_operation_costs: {
        Row: {
          cost_cents: number
          created_at: string | null
          id: string
          metadata: Json | null
          model_used: string | null
          operation_type: string
          related_content_id: string | null
          success: boolean | null
          tokens_input: number | null
          tokens_output: number | null
        }
        Insert: {
          cost_cents: number
          created_at?: string | null
          id?: string
          metadata?: Json | null
          model_used?: string | null
          operation_type: string
          related_content_id?: string | null
          success?: boolean | null
          tokens_input?: number | null
          tokens_output?: number | null
        }
        Update: {
          cost_cents?: number
          created_at?: string | null
          id?: string
          metadata?: Json | null
          model_used?: string | null
          operation_type?: string
          related_content_id?: string | null
          success?: boolean | null
          tokens_input?: number | null
          tokens_output?: number | null
        }
        Relationships: []
      }
      ai_processing_queue: {
        Row: {
          completed_at: string | null
          content_id: string
          content_type: string
          error_message: string | null
          id: string
          max_retries: number | null
          operation_type: string
          priority: number | null
          result: Json | null
          retry_count: number | null
          scheduled_at: string | null
          started_at: string | null
          status: string | null
        }
        Insert: {
          completed_at?: string | null
          content_id: string
          content_type: string
          error_message?: string | null
          id?: string
          max_retries?: number | null
          operation_type: string
          priority?: number | null
          result?: Json | null
          retry_count?: number | null
          scheduled_at?: string | null
          started_at?: string | null
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          content_id?: string
          content_type?: string
          error_message?: string | null
          id?: string
          max_retries?: number | null
          operation_type?: string
          priority?: number | null
          result?: Json | null
          retry_count?: number | null
          scheduled_at?: string | null
          started_at?: string | null
          status?: string | null
        }
        Relationships: []
      }
      analytics_daily: {
        Row: {
          ai_assistant_mentions: number | null
          ai_search_clicks: number | null
          ai_search_conversion_rate: number | null
          ai_search_ctr: number | null
          ai_search_impressions: number | null
          ai_search_referrals: number | null
          average_order_value: number | null
          avg_page_load_time: number | null
          avg_search_position: number | null
          avg_session_duration: number | null
          avg_time_on_page: number | null
          bing_chat_visits: number | null
          bing_organic_visits: number | null
          blog_post_views: number | null
          bounce_rate: number | null
          brand_mention_sentiment: number | null
          brochure_downloads: number | null
          cart_abandonment_rate: number | null
          catalog_downloads: number | null
          chatgpt_visits: number | null
          claude_search_visits: number | null
          competitor_gap_analysis: Json | null
          contact_form_submissions: number | null
          conversion_rate: number | null
          created_at: string | null
          customer_acquisition_cost: number | null
          customer_lifetime_value: number | null
          customer_retention_rate: number | null
          date: string
          desktop_traffic_percentage: number | null
          direct_traffic: number | null
          duckduckgo_visits: number | null
          email_bounces: number | null
          email_clicks: number | null
          email_opens: number | null
          email_traffic: number | null
          email_unsubscribes: number | null
          equipment_page_views: number | null
          equipment_utilization_rate: number | null
          gemini_search_visits: number | null
          google_organic_visits: number | null
          id: string
          leads_generated: number | null
          llm_recommendation_clicks: number | null
          market_share_estimate: number | null
          marketing_roi: number | null
          mobile_traffic_percentage: number | null
          new_customers: number | null
          new_visitors: number | null
          newsletter_signups: number | null
          orders_placed: number | null
          organic_traffic: number | null
          page_views: number | null
          pages_per_session: number | null
          paid_traffic: number | null
          perplexity_visits: number | null
          phone_call_conversions: number | null
          portfolio_views: number | null
          profit_margin: number | null
          quote_requests: number | null
          referral_traffic: number | null
          rental_bookings: number | null
          rental_inquiries: number | null
          rental_revenue: number | null
          repeat_purchase_rate: number | null
          return_on_ad_spend: number | null
          returning_visitors: number | null
          revenue_attributed: number | null
          revenue_total: number | null
          search_clicks: number | null
          search_ctr: number | null
          search_impressions: number | null
          searchgpt_visits: number | null
          service_page_views: number | null
          sessions: number | null
          smart_speaker_interactions: number | null
          social_media_clicks: number | null
          social_media_engagement: number | null
          social_media_followers: number | null
          social_media_shares: number | null
          social_traffic: number | null
          tablet_traffic_percentage: number | null
          top_browsers: Json | null
          top_cities: Json | null
          top_countries: Json | null
          top_devices: Json | null
          top_operating_systems: Json | null
          top_regions: Json | null
          unique_visitors: number | null
          updated_at: string | null
          video_completions: number | null
          voice_search_queries: number | null
          yahoo_organic_visits: number | null
        }
        Insert: {
          ai_assistant_mentions?: number | null
          ai_search_clicks?: number | null
          ai_search_conversion_rate?: number | null
          ai_search_ctr?: number | null
          ai_search_impressions?: number | null
          ai_search_referrals?: number | null
          average_order_value?: number | null
          avg_page_load_time?: number | null
          avg_search_position?: number | null
          avg_session_duration?: number | null
          avg_time_on_page?: number | null
          bing_chat_visits?: number | null
          bing_organic_visits?: number | null
          blog_post_views?: number | null
          bounce_rate?: number | null
          brand_mention_sentiment?: number | null
          brochure_downloads?: number | null
          cart_abandonment_rate?: number | null
          catalog_downloads?: number | null
          chatgpt_visits?: number | null
          claude_search_visits?: number | null
          competitor_gap_analysis?: Json | null
          contact_form_submissions?: number | null
          conversion_rate?: number | null
          created_at?: string | null
          customer_acquisition_cost?: number | null
          customer_lifetime_value?: number | null
          customer_retention_rate?: number | null
          date: string
          desktop_traffic_percentage?: number | null
          direct_traffic?: number | null
          duckduckgo_visits?: number | null
          email_bounces?: number | null
          email_clicks?: number | null
          email_opens?: number | null
          email_traffic?: number | null
          email_unsubscribes?: number | null
          equipment_page_views?: number | null
          equipment_utilization_rate?: number | null
          gemini_search_visits?: number | null
          google_organic_visits?: number | null
          id?: string
          leads_generated?: number | null
          llm_recommendation_clicks?: number | null
          market_share_estimate?: number | null
          marketing_roi?: number | null
          mobile_traffic_percentage?: number | null
          new_customers?: number | null
          new_visitors?: number | null
          newsletter_signups?: number | null
          orders_placed?: number | null
          organic_traffic?: number | null
          page_views?: number | null
          pages_per_session?: number | null
          paid_traffic?: number | null
          perplexity_visits?: number | null
          phone_call_conversions?: number | null
          portfolio_views?: number | null
          profit_margin?: number | null
          quote_requests?: number | null
          referral_traffic?: number | null
          rental_bookings?: number | null
          rental_inquiries?: number | null
          rental_revenue?: number | null
          repeat_purchase_rate?: number | null
          return_on_ad_spend?: number | null
          returning_visitors?: number | null
          revenue_attributed?: number | null
          revenue_total?: number | null
          search_clicks?: number | null
          search_ctr?: number | null
          search_impressions?: number | null
          searchgpt_visits?: number | null
          service_page_views?: number | null
          sessions?: number | null
          smart_speaker_interactions?: number | null
          social_media_clicks?: number | null
          social_media_engagement?: number | null
          social_media_followers?: number | null
          social_media_shares?: number | null
          social_traffic?: number | null
          tablet_traffic_percentage?: number | null
          top_browsers?: Json | null
          top_cities?: Json | null
          top_countries?: Json | null
          top_devices?: Json | null
          top_operating_systems?: Json | null
          top_regions?: Json | null
          unique_visitors?: number | null
          updated_at?: string | null
          video_completions?: number | null
          voice_search_queries?: number | null
          yahoo_organic_visits?: number | null
        }
        Update: {
          ai_assistant_mentions?: number | null
          ai_search_clicks?: number | null
          ai_search_conversion_rate?: number | null
          ai_search_ctr?: number | null
          ai_search_impressions?: number | null
          ai_search_referrals?: number | null
          average_order_value?: number | null
          avg_page_load_time?: number | null
          avg_search_position?: number | null
          avg_session_duration?: number | null
          avg_time_on_page?: number | null
          bing_chat_visits?: number | null
          bing_organic_visits?: number | null
          blog_post_views?: number | null
          bounce_rate?: number | null
          brand_mention_sentiment?: number | null
          brochure_downloads?: number | null
          cart_abandonment_rate?: number | null
          catalog_downloads?: number | null
          chatgpt_visits?: number | null
          claude_search_visits?: number | null
          competitor_gap_analysis?: Json | null
          contact_form_submissions?: number | null
          conversion_rate?: number | null
          created_at?: string | null
          customer_acquisition_cost?: number | null
          customer_lifetime_value?: number | null
          customer_retention_rate?: number | null
          date?: string
          desktop_traffic_percentage?: number | null
          direct_traffic?: number | null
          duckduckgo_visits?: number | null
          email_bounces?: number | null
          email_clicks?: number | null
          email_opens?: number | null
          email_traffic?: number | null
          email_unsubscribes?: number | null
          equipment_page_views?: number | null
          equipment_utilization_rate?: number | null
          gemini_search_visits?: number | null
          google_organic_visits?: number | null
          id?: string
          leads_generated?: number | null
          llm_recommendation_clicks?: number | null
          market_share_estimate?: number | null
          marketing_roi?: number | null
          mobile_traffic_percentage?: number | null
          new_customers?: number | null
          new_visitors?: number | null
          newsletter_signups?: number | null
          orders_placed?: number | null
          organic_traffic?: number | null
          page_views?: number | null
          pages_per_session?: number | null
          paid_traffic?: number | null
          perplexity_visits?: number | null
          phone_call_conversions?: number | null
          portfolio_views?: number | null
          profit_margin?: number | null
          quote_requests?: number | null
          referral_traffic?: number | null
          rental_bookings?: number | null
          rental_inquiries?: number | null
          rental_revenue?: number | null
          repeat_purchase_rate?: number | null
          return_on_ad_spend?: number | null
          returning_visitors?: number | null
          revenue_attributed?: number | null
          revenue_total?: number | null
          search_clicks?: number | null
          search_ctr?: number | null
          search_impressions?: number | null
          searchgpt_visits?: number | null
          service_page_views?: number | null
          sessions?: number | null
          smart_speaker_interactions?: number | null
          social_media_clicks?: number | null
          social_media_engagement?: number | null
          social_media_followers?: number | null
          social_media_shares?: number | null
          social_traffic?: number | null
          tablet_traffic_percentage?: number | null
          top_browsers?: Json | null
          top_cities?: Json | null
          top_countries?: Json | null
          top_devices?: Json | null
          top_operating_systems?: Json | null
          top_regions?: Json | null
          unique_visitors?: number | null
          updated_at?: string | null
          video_completions?: number | null
          voice_search_queries?: number | null
          yahoo_organic_visits?: number | null
        }
        Relationships: []
      }
      appointments: {
        Row: {
          agenda_items: string[] | null
          appointment_type: string
          assigned_to: string | null
          attendee_company: string | null
          attendee_email: string | null
          attendee_name: string | null
          attendee_phone: string | null
          backup_assignee: string | null
          calendar_sync_status: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          confirmation_reminder_sent: boolean | null
          confirmation_status: string | null
          created_at: string | null
          customer_id: string | null
          description: string | null
          duration_minutes: number
          estimated_value: number | null
          follow_up_reminder_sent: boolean | null
          follow_up_required: boolean | null
          google_calendar_event_id: string | null
          google_meet_link: string | null
          id: string
          internal_attendees: string[] | null
          lead_id: string | null
          location_address: Json | null
          location_type: string | null
          meeting_notes: string | null
          meeting_room: string | null
          next_steps: string[] | null
          outcome: string | null
          pre_meeting_materials: string[] | null
          preparation_notes: string | null
          priority_level: number | null
          reminder_sent: boolean | null
          reminder_sent_at: string | null
          requires_preparation: boolean | null
          reschedule_count: number | null
          rescheduled_from: string | null
          satisfaction_rating: number | null
          scheduled_end: string
          scheduled_start: string
          status: string | null
          timezone: string | null
          title: string
          travel_time_minutes: number | null
          updated_at: string | null
          virtual_meeting_url: string | null
        }
        Insert: {
          agenda_items?: string[] | null
          appointment_type: string
          assigned_to?: string | null
          attendee_company?: string | null
          attendee_email?: string | null
          attendee_name?: string | null
          attendee_phone?: string | null
          backup_assignee?: string | null
          calendar_sync_status?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          confirmation_reminder_sent?: boolean | null
          confirmation_status?: string | null
          created_at?: string | null
          customer_id?: string | null
          description?: string | null
          duration_minutes: number
          estimated_value?: number | null
          follow_up_reminder_sent?: boolean | null
          follow_up_required?: boolean | null
          google_calendar_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          internal_attendees?: string[] | null
          lead_id?: string | null
          location_address?: Json | null
          location_type?: string | null
          meeting_notes?: string | null
          meeting_room?: string | null
          next_steps?: string[] | null
          outcome?: string | null
          pre_meeting_materials?: string[] | null
          preparation_notes?: string | null
          priority_level?: number | null
          reminder_sent?: boolean | null
          reminder_sent_at?: string | null
          requires_preparation?: boolean | null
          reschedule_count?: number | null
          rescheduled_from?: string | null
          satisfaction_rating?: number | null
          scheduled_end: string
          scheduled_start: string
          status?: string | null
          timezone?: string | null
          title: string
          travel_time_minutes?: number | null
          updated_at?: string | null
          virtual_meeting_url?: string | null
        }
        Update: {
          agenda_items?: string[] | null
          appointment_type?: string
          assigned_to?: string | null
          attendee_company?: string | null
          attendee_email?: string | null
          attendee_name?: string | null
          attendee_phone?: string | null
          backup_assignee?: string | null
          calendar_sync_status?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          confirmation_reminder_sent?: boolean | null
          confirmation_status?: string | null
          created_at?: string | null
          customer_id?: string | null
          description?: string | null
          duration_minutes?: number
          estimated_value?: number | null
          follow_up_reminder_sent?: boolean | null
          follow_up_required?: boolean | null
          google_calendar_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          internal_attendees?: string[] | null
          lead_id?: string | null
          location_address?: Json | null
          location_type?: string | null
          meeting_notes?: string | null
          meeting_room?: string | null
          next_steps?: string[] | null
          outcome?: string | null
          pre_meeting_materials?: string[] | null
          preparation_notes?: string | null
          priority_level?: number | null
          reminder_sent?: boolean | null
          reminder_sent_at?: string | null
          requires_preparation?: boolean | null
          reschedule_count?: number | null
          rescheduled_from?: string | null
          satisfaction_rating?: number | null
          scheduled_end?: string
          scheduled_start?: string
          status?: string | null
          timezone?: string | null
          title?: string
          travel_time_minutes?: number | null
          updated_at?: string | null
          virtual_meeting_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_rescheduled_from_fkey"
            columns: ["rescheduled_from"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      automated_task_executions: {
        Row: {
          completed_at: string | null
          cpu_usage_percentage: number | null
          database_queries: number | null
          duration_ms: number | null
          error_code: string | null
          error_message: string | null
          execution_environment: string | null
          execution_id: string
          id: string
          input_data: Json | null
          memory_usage_mb: number | null
          network_requests: number | null
          output_data: Json | null
          processed_records: number | null
          server_instance: string | null
          stack_trace: string | null
          started_at: string | null
          status: string
          task_id: string
          triggered_by: string | null
          triggered_by_user_id: string | null
          version: string | null
        }
        Insert: {
          completed_at?: string | null
          cpu_usage_percentage?: number | null
          database_queries?: number | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_environment?: string | null
          execution_id: string
          id?: string
          input_data?: Json | null
          memory_usage_mb?: number | null
          network_requests?: number | null
          output_data?: Json | null
          processed_records?: number | null
          server_instance?: string | null
          stack_trace?: string | null
          started_at?: string | null
          status: string
          task_id: string
          triggered_by?: string | null
          triggered_by_user_id?: string | null
          version?: string | null
        }
        Update: {
          completed_at?: string | null
          cpu_usage_percentage?: number | null
          database_queries?: number | null
          duration_ms?: number | null
          error_code?: string | null
          error_message?: string | null
          execution_environment?: string | null
          execution_id?: string
          id?: string
          input_data?: Json | null
          memory_usage_mb?: number | null
          network_requests?: number | null
          output_data?: Json | null
          processed_records?: number | null
          server_instance?: string | null
          stack_trace?: string | null
          started_at?: string | null
          status?: string
          task_id?: string
          triggered_by?: string | null
          triggered_by_user_id?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automated_task_executions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "automated_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automated_task_executions_triggered_by_user_id_fkey"
            columns: ["triggered_by_user_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      automated_tasks: {
        Row: {
          alert_on_failure: boolean | null
          alert_recipients: string[] | null
          automation_roi: number | null
          avg_duration_ms: number | null
          blocks_tasks: string[] | null
          business_critical: boolean | null
          configuration: Json | null
          created_at: string | null
          created_by: string | null
          cron_expression: string | null
          depends_on_tasks: string[] | null
          description: string | null
          documentation_url: string | null
          environment_variables: Json | null
          estimated_savings_per_run: number | null
          failure_count: number | null
          id: string
          input_parameters: Json | null
          interval_minutes: number | null
          last_duration_ms: number | null
          last_error_message: string | null
          last_modified_by: string | null
          last_result: Json | null
          last_run_at: string | null
          max_runtime_minutes: number | null
          monitor_performance: boolean | null
          next_run_at: string | null
          owner_id: string | null
          performance_threshold_ms: number | null
          retry_count: number | null
          retry_delay_minutes: number | null
          run_count: number | null
          runbook_url: string | null
          schedule_type: string | null
          status: string | null
          success_count: number | null
          task_name: string
          task_type: string
          timeout_action: string | null
          timezone: string | null
          troubleshooting_guide: string | null
          updated_at: string | null
        }
        Insert: {
          alert_on_failure?: boolean | null
          alert_recipients?: string[] | null
          automation_roi?: number | null
          avg_duration_ms?: number | null
          blocks_tasks?: string[] | null
          business_critical?: boolean | null
          configuration?: Json | null
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          depends_on_tasks?: string[] | null
          description?: string | null
          documentation_url?: string | null
          environment_variables?: Json | null
          estimated_savings_per_run?: number | null
          failure_count?: number | null
          id?: string
          input_parameters?: Json | null
          interval_minutes?: number | null
          last_duration_ms?: number | null
          last_error_message?: string | null
          last_modified_by?: string | null
          last_result?: Json | null
          last_run_at?: string | null
          max_runtime_minutes?: number | null
          monitor_performance?: boolean | null
          next_run_at?: string | null
          owner_id?: string | null
          performance_threshold_ms?: number | null
          retry_count?: number | null
          retry_delay_minutes?: number | null
          run_count?: number | null
          runbook_url?: string | null
          schedule_type?: string | null
          status?: string | null
          success_count?: number | null
          task_name: string
          task_type: string
          timeout_action?: string | null
          timezone?: string | null
          troubleshooting_guide?: string | null
          updated_at?: string | null
        }
        Update: {
          alert_on_failure?: boolean | null
          alert_recipients?: string[] | null
          automation_roi?: number | null
          avg_duration_ms?: number | null
          blocks_tasks?: string[] | null
          business_critical?: boolean | null
          configuration?: Json | null
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          depends_on_tasks?: string[] | null
          description?: string | null
          documentation_url?: string | null
          environment_variables?: Json | null
          estimated_savings_per_run?: number | null
          failure_count?: number | null
          id?: string
          input_parameters?: Json | null
          interval_minutes?: number | null
          last_duration_ms?: number | null
          last_error_message?: string | null
          last_modified_by?: string | null
          last_result?: Json | null
          last_run_at?: string | null
          max_runtime_minutes?: number | null
          monitor_performance?: boolean | null
          next_run_at?: string | null
          owner_id?: string | null
          performance_threshold_ms?: number | null
          retry_count?: number | null
          retry_delay_minutes?: number | null
          run_count?: number | null
          runbook_url?: string | null
          schedule_type?: string | null
          status?: string | null
          success_count?: number | null
          task_name?: string
          task_type?: string
          timeout_action?: string | null
          timezone?: string | null
          troubleshooting_guide?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automated_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automated_tasks_last_modified_by_fkey"
            columns: ["last_modified_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automated_tasks_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      backlink_opportunities: {
        Row: {
          ai_pitch_generated: boolean | null
          ai_research_completed: boolean | null
          anchor_text_suggested: string | null
          anchor_text_variations: string[] | null
          automation_eligible: boolean | null
          citation_flow: number | null
          compensation_amount: number | null
          compensation_offered: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          contact_role: string | null
          content_angle: string | null
          content_quality_score: number | null
          content_requirements: string | null
          created_at: string | null
          domain: string
          domain_authority: number | null
          domain_authority_impact: number | null
          failure_reasons: string[] | null
          final_anchor_text: string | null
          final_link_url: string | null
          first_contact_date: string | null
          future_opportunities: string[] | null
          id: string
          internal_notes: string | null
          last_contact_date: string | null
          last_relationship_touch: string | null
          link_context: string | null
          link_live_date: string | null
          link_placement_preference: string | null
          link_quality_score: number | null
          link_secured: boolean | null
          link_type: string | null
          opportunity_type: string
          outreach_attempts: number | null
          outreach_notes: string | null
          page_authority: number | null
          page_title: string | null
          page_url: string | null
          personalized_message: string | null
          pitch_template: string | null
          priority_level: number | null
          ranking_impact: number | null
          reciprocal_link_required: boolean | null
          relationship_status: string | null
          relevance_score: number | null
          requirements_from_site: string[] | null
          research_notes: string | null
          response_date: string | null
          response_received: boolean | null
          social_profiles: Json | null
          spam_score: number | null
          status: string | null
          success_factors: string[] | null
          target_page_url: string | null
          topic_relevance: string[] | null
          traffic_impact: number | null
          trust_flow: number | null
          updated_at: string | null
          value_proposition: string | null
          website_name: string | null
          website_url: string | null
        }
        Insert: {
          ai_pitch_generated?: boolean | null
          ai_research_completed?: boolean | null
          anchor_text_suggested?: string | null
          anchor_text_variations?: string[] | null
          automation_eligible?: boolean | null
          citation_flow?: number | null
          compensation_amount?: number | null
          compensation_offered?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_role?: string | null
          content_angle?: string | null
          content_quality_score?: number | null
          content_requirements?: string | null
          created_at?: string | null
          domain: string
          domain_authority?: number | null
          domain_authority_impact?: number | null
          failure_reasons?: string[] | null
          final_anchor_text?: string | null
          final_link_url?: string | null
          first_contact_date?: string | null
          future_opportunities?: string[] | null
          id?: string
          internal_notes?: string | null
          last_contact_date?: string | null
          last_relationship_touch?: string | null
          link_context?: string | null
          link_live_date?: string | null
          link_placement_preference?: string | null
          link_quality_score?: number | null
          link_secured?: boolean | null
          link_type?: string | null
          opportunity_type: string
          outreach_attempts?: number | null
          outreach_notes?: string | null
          page_authority?: number | null
          page_title?: string | null
          page_url?: string | null
          personalized_message?: string | null
          pitch_template?: string | null
          priority_level?: number | null
          ranking_impact?: number | null
          reciprocal_link_required?: boolean | null
          relationship_status?: string | null
          relevance_score?: number | null
          requirements_from_site?: string[] | null
          research_notes?: string | null
          response_date?: string | null
          response_received?: boolean | null
          social_profiles?: Json | null
          spam_score?: number | null
          status?: string | null
          success_factors?: string[] | null
          target_page_url?: string | null
          topic_relevance?: string[] | null
          traffic_impact?: number | null
          trust_flow?: number | null
          updated_at?: string | null
          value_proposition?: string | null
          website_name?: string | null
          website_url?: string | null
        }
        Update: {
          ai_pitch_generated?: boolean | null
          ai_research_completed?: boolean | null
          anchor_text_suggested?: string | null
          anchor_text_variations?: string[] | null
          automation_eligible?: boolean | null
          citation_flow?: number | null
          compensation_amount?: number | null
          compensation_offered?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_role?: string | null
          content_angle?: string | null
          content_quality_score?: number | null
          content_requirements?: string | null
          created_at?: string | null
          domain?: string
          domain_authority?: number | null
          domain_authority_impact?: number | null
          failure_reasons?: string[] | null
          final_anchor_text?: string | null
          final_link_url?: string | null
          first_contact_date?: string | null
          future_opportunities?: string[] | null
          id?: string
          internal_notes?: string | null
          last_contact_date?: string | null
          last_relationship_touch?: string | null
          link_context?: string | null
          link_live_date?: string | null
          link_placement_preference?: string | null
          link_quality_score?: number | null
          link_secured?: boolean | null
          link_type?: string | null
          opportunity_type?: string
          outreach_attempts?: number | null
          outreach_notes?: string | null
          page_authority?: number | null
          page_title?: string | null
          page_url?: string | null
          personalized_message?: string | null
          pitch_template?: string | null
          priority_level?: number | null
          ranking_impact?: number | null
          reciprocal_link_required?: boolean | null
          relationship_status?: string | null
          relevance_score?: number | null
          requirements_from_site?: string[] | null
          research_notes?: string | null
          response_date?: string | null
          response_received?: boolean | null
          social_profiles?: Json | null
          spam_score?: number | null
          status?: string | null
          success_factors?: string[] | null
          target_page_url?: string | null
          topic_relevance?: string[] | null
          traffic_impact?: number | null
          trust_flow?: number | null
          updated_at?: string | null
          value_proposition?: string | null
          website_name?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          agent_generated: boolean | null
          ai_detection_score: number | null
          ai_generation_cost_cents: number | null
          ai_model_used: string | null
          ai_search_performance: Json | null
          ai_search_rankings: Json | null
          ai_writing_prompt: string | null
          author_bio: string | null
          author_id: string | null
          author_name: string | null
          avg_time_on_page: number | null
          backlinks_count: number | null
          bing_ranking: number | null
          bounce_rate: number | null
          campaign_id: string | null
          canonical_url: string | null
          category: string | null
          chatgpt_ranking: number | null
          claude_search_ranking: number | null
          comments_count: number | null
          content: string
          content_freshness_score: number | null
          content_quality_score: number | null
          conversational_readiness_score: number | null
          conversational_variants: string[] | null
          conversion_count: number | null
          created_at: string | null
          cta_click_count: number | null
          domain_authority_impact: number | null
          entity_mentions: Json | null
          excerpt: string | null
          external_links_count: number | null
          featured_image_alt: string | null
          featured_image_caption: string | null
          featured_image_url: string | null
          featured_snippets_optimized: boolean | null
          flesch_reading_score: number | null
          ga4_post_id: string | null
          gemini_search_ranking: number | null
          google_ranking: number | null
          guest_author: boolean | null
          headings: Json | null
          id: string
          internal_links_count: number | null
          language: string | null
          last_seo_audit: string | null
          last_updated_content: string | null
          lead_generation_count: number | null
          llm_recommendation_score: number | null
          llmo_optimized: boolean | null
          meta_description: string | null
          meta_keywords: string[] | null
          meta_title: string | null
          perplexity_ranking: number | null
          plagiarism_score: number | null
          published_at: string | null
          reading_time_minutes: number | null
          related_equipment: string[] | null
          related_posts: string[] | null
          related_services: string[] | null
          revenue_attributed: number | null
          robots_directive: string | null
          scheduled_publish_at: string | null
          schema_markup_added: boolean | null
          search_difficulty: number | null
          search_vector: unknown | null
          search_volume_monthly: number | null
          searchgpt_ranking: number | null
          semantic_entities: Json | null
          semantic_keywords: string[] | null
          seo_keywords: string[] | null
          series_name: string | null
          series_order: number | null
          slug: string
          social_image_url: string | null
          social_shares: number | null
          status: string | null
          structured_data: Json | null
          table_of_contents: Json | null
          tags: string[] | null
          target_keywords: string[] | null
          title: string
          topic_authority_score: number | null
          topic_clusters: string[] | null
          translated_versions: Json | null
          unique_views: number | null
          update_frequency: string | null
          updated_at: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          view_count: number | null
          voice_search_optimized: boolean | null
          word_count: number | null
        }
        Insert: {
          agent_generated?: boolean | null
          ai_detection_score?: number | null
          ai_generation_cost_cents?: number | null
          ai_model_used?: string | null
          ai_search_performance?: Json | null
          ai_search_rankings?: Json | null
          ai_writing_prompt?: string | null
          author_bio?: string | null
          author_id?: string | null
          author_name?: string | null
          avg_time_on_page?: number | null
          backlinks_count?: number | null
          bing_ranking?: number | null
          bounce_rate?: number | null
          campaign_id?: string | null
          canonical_url?: string | null
          category?: string | null
          chatgpt_ranking?: number | null
          claude_search_ranking?: number | null
          comments_count?: number | null
          content: string
          content_freshness_score?: number | null
          content_quality_score?: number | null
          conversational_readiness_score?: number | null
          conversational_variants?: string[] | null
          conversion_count?: number | null
          created_at?: string | null
          cta_click_count?: number | null
          domain_authority_impact?: number | null
          entity_mentions?: Json | null
          excerpt?: string | null
          external_links_count?: number | null
          featured_image_alt?: string | null
          featured_image_caption?: string | null
          featured_image_url?: string | null
          featured_snippets_optimized?: boolean | null
          flesch_reading_score?: number | null
          ga4_post_id?: string | null
          gemini_search_ranking?: number | null
          google_ranking?: number | null
          guest_author?: boolean | null
          headings?: Json | null
          id?: string
          internal_links_count?: number | null
          language?: string | null
          last_seo_audit?: string | null
          last_updated_content?: string | null
          lead_generation_count?: number | null
          llm_recommendation_score?: number | null
          llmo_optimized?: boolean | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          perplexity_ranking?: number | null
          plagiarism_score?: number | null
          published_at?: string | null
          reading_time_minutes?: number | null
          related_equipment?: string[] | null
          related_posts?: string[] | null
          related_services?: string[] | null
          revenue_attributed?: number | null
          robots_directive?: string | null
          scheduled_publish_at?: string | null
          schema_markup_added?: boolean | null
          search_difficulty?: number | null
          search_vector?: unknown | null
          search_volume_monthly?: number | null
          searchgpt_ranking?: number | null
          semantic_entities?: Json | null
          semantic_keywords?: string[] | null
          seo_keywords?: string[] | null
          series_name?: string | null
          series_order?: number | null
          slug: string
          social_image_url?: string | null
          social_shares?: number | null
          status?: string | null
          structured_data?: Json | null
          table_of_contents?: Json | null
          tags?: string[] | null
          target_keywords?: string[] | null
          title: string
          topic_authority_score?: number | null
          topic_clusters?: string[] | null
          translated_versions?: Json | null
          unique_views?: number | null
          update_frequency?: string | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          view_count?: number | null
          voice_search_optimized?: boolean | null
          word_count?: number | null
        }
        Update: {
          agent_generated?: boolean | null
          ai_detection_score?: number | null
          ai_generation_cost_cents?: number | null
          ai_model_used?: string | null
          ai_search_performance?: Json | null
          ai_search_rankings?: Json | null
          ai_writing_prompt?: string | null
          author_bio?: string | null
          author_id?: string | null
          author_name?: string | null
          avg_time_on_page?: number | null
          backlinks_count?: number | null
          bing_ranking?: number | null
          bounce_rate?: number | null
          campaign_id?: string | null
          canonical_url?: string | null
          category?: string | null
          chatgpt_ranking?: number | null
          claude_search_ranking?: number | null
          comments_count?: number | null
          content?: string
          content_freshness_score?: number | null
          content_quality_score?: number | null
          conversational_readiness_score?: number | null
          conversational_variants?: string[] | null
          conversion_count?: number | null
          created_at?: string | null
          cta_click_count?: number | null
          domain_authority_impact?: number | null
          entity_mentions?: Json | null
          excerpt?: string | null
          external_links_count?: number | null
          featured_image_alt?: string | null
          featured_image_caption?: string | null
          featured_image_url?: string | null
          featured_snippets_optimized?: boolean | null
          flesch_reading_score?: number | null
          ga4_post_id?: string | null
          gemini_search_ranking?: number | null
          google_ranking?: number | null
          guest_author?: boolean | null
          headings?: Json | null
          id?: string
          internal_links_count?: number | null
          language?: string | null
          last_seo_audit?: string | null
          last_updated_content?: string | null
          lead_generation_count?: number | null
          llm_recommendation_score?: number | null
          llmo_optimized?: boolean | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          perplexity_ranking?: number | null
          plagiarism_score?: number | null
          published_at?: string | null
          reading_time_minutes?: number | null
          related_equipment?: string[] | null
          related_posts?: string[] | null
          related_services?: string[] | null
          revenue_attributed?: number | null
          robots_directive?: string | null
          scheduled_publish_at?: string | null
          schema_markup_added?: boolean | null
          search_difficulty?: number | null
          search_vector?: unknown | null
          search_volume_monthly?: number | null
          searchgpt_ranking?: number | null
          semantic_entities?: Json | null
          semantic_keywords?: string[] | null
          seo_keywords?: string[] | null
          series_name?: string | null
          series_order?: number | null
          slug?: string
          social_image_url?: string | null
          social_shares?: number | null
          status?: string | null
          structured_data?: Json | null
          table_of_contents?: Json | null
          tags?: string[] | null
          target_keywords?: string[] | null
          title?: string
          topic_authority_score?: number | null
          topic_clusters?: string[] | null
          translated_versions?: Json | null
          unique_views?: number | null
          update_frequency?: string | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          view_count?: number | null
          voice_search_optimized?: boolean | null
          word_count?: number | null
        }
        Relationships: []
      }
      business_metrics_realtime: {
        Row: {
          active_sessions: number | null
          ad_spend_today: number | null
          ai_search_queries_today: number | null
          avg_response_time_ms: number | null
          churn_rate_monthly: number | null
          current_visitors: number | null
          customer_lifetime_value_avg: number | null
          customer_satisfaction_today: number | null
          email_campaign_performance: Json | null
          error_rate: number | null
          high_demand_items: number | null
          id: string
          llm_mentions_today: number | null
          low_stock_items: number | null
          monthly_recurring_revenue: number | null
          out_of_stock_items: number | null
          pending_inquiries: number | null
          real_time_conversions: number | null
          response_time_avg_minutes: number | null
          social_media_engagement_today: number | null
          timestamp: string | null
          today_leads: number | null
          today_orders: number | null
          today_revenue: number | null
          today_visitors: number | null
          website_uptime_percentage: number | null
        }
        Insert: {
          active_sessions?: number | null
          ad_spend_today?: number | null
          ai_search_queries_today?: number | null
          avg_response_time_ms?: number | null
          churn_rate_monthly?: number | null
          current_visitors?: number | null
          customer_lifetime_value_avg?: number | null
          customer_satisfaction_today?: number | null
          email_campaign_performance?: Json | null
          error_rate?: number | null
          high_demand_items?: number | null
          id?: string
          llm_mentions_today?: number | null
          low_stock_items?: number | null
          monthly_recurring_revenue?: number | null
          out_of_stock_items?: number | null
          pending_inquiries?: number | null
          real_time_conversions?: number | null
          response_time_avg_minutes?: number | null
          social_media_engagement_today?: number | null
          timestamp?: string | null
          today_leads?: number | null
          today_orders?: number | null
          today_revenue?: number | null
          today_visitors?: number | null
          website_uptime_percentage?: number | null
        }
        Update: {
          active_sessions?: number | null
          ad_spend_today?: number | null
          ai_search_queries_today?: number | null
          avg_response_time_ms?: number | null
          churn_rate_monthly?: number | null
          current_visitors?: number | null
          customer_lifetime_value_avg?: number | null
          customer_satisfaction_today?: number | null
          email_campaign_performance?: Json | null
          error_rate?: number | null
          high_demand_items?: number | null
          id?: string
          llm_mentions_today?: number | null
          low_stock_items?: number | null
          monthly_recurring_revenue?: number | null
          out_of_stock_items?: number | null
          pending_inquiries?: number | null
          real_time_conversions?: number | null
          response_time_avg_minutes?: number | null
          social_media_engagement_today?: number | null
          timestamp?: string | null
          today_leads?: number | null
          today_orders?: number | null
          today_revenue?: number | null
          today_visitors?: number | null
          website_uptime_percentage?: number | null
        }
        Relationships: []
      }
      communication_logs: {
        Row: {
          anonymized: boolean | null
          assigned_to: string | null
          attachment_count: number | null
          attachment_sizes: number[] | null
          attachment_urls: string[] | null
          automation_id: string | null
          bcc_addresses: string[] | null
          bounce_reason: string | null
          bounce_type: string | null
          campaign_id: string | null
          cc_addresses: string[] | null
          channel: string
          click_count: number | null
          clicked_at: string | null
          content_type: string | null
          cost_cents: number | null
          created_at: string | null
          credits_used: number | null
          customer_id: string | null
          delivered_at: string | null
          delivery_status: string | null
          direction: string
          error_message: string | null
          escalated_to: string | null
          followup_date: string | null
          followup_notes: string | null
          forward_count: number | null
          from_address: string | null
          gdpr_processed: boolean | null
          handled_by: string | null
          id: string
          intent: string | null
          message: string
          message_preview: string | null
          opened_at: string | null
          print_count: number | null
          provider_message_id: string | null
          provider_name: string | null
          provider_response: Json | null
          read_at: string | null
          read_status: string | null
          replied_at: string | null
          requires_followup: boolean | null
          response_deadline: string | null
          response_expected: boolean | null
          response_received: boolean | null
          response_satisfaction: number | null
          retention_until: string | null
          sent_at: string | null
          sentiment: string | null
          status: string | null
          subject: string | null
          tags: string[] | null
          template_id: string | null
          to_addresses: string[] | null
          urgency: number | null
        }
        Insert: {
          anonymized?: boolean | null
          assigned_to?: string | null
          attachment_count?: number | null
          attachment_sizes?: number[] | null
          attachment_urls?: string[] | null
          automation_id?: string | null
          bcc_addresses?: string[] | null
          bounce_reason?: string | null
          bounce_type?: string | null
          campaign_id?: string | null
          cc_addresses?: string[] | null
          channel: string
          click_count?: number | null
          clicked_at?: string | null
          content_type?: string | null
          cost_cents?: number | null
          created_at?: string | null
          credits_used?: number | null
          customer_id?: string | null
          delivered_at?: string | null
          delivery_status?: string | null
          direction: string
          error_message?: string | null
          escalated_to?: string | null
          followup_date?: string | null
          followup_notes?: string | null
          forward_count?: number | null
          from_address?: string | null
          gdpr_processed?: boolean | null
          handled_by?: string | null
          id?: string
          intent?: string | null
          message: string
          message_preview?: string | null
          opened_at?: string | null
          print_count?: number | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_response?: Json | null
          read_at?: string | null
          read_status?: string | null
          replied_at?: string | null
          requires_followup?: boolean | null
          response_deadline?: string | null
          response_expected?: boolean | null
          response_received?: boolean | null
          response_satisfaction?: number | null
          retention_until?: string | null
          sent_at?: string | null
          sentiment?: string | null
          status?: string | null
          subject?: string | null
          tags?: string[] | null
          template_id?: string | null
          to_addresses?: string[] | null
          urgency?: number | null
        }
        Update: {
          anonymized?: boolean | null
          assigned_to?: string | null
          attachment_count?: number | null
          attachment_sizes?: number[] | null
          attachment_urls?: string[] | null
          automation_id?: string | null
          bcc_addresses?: string[] | null
          bounce_reason?: string | null
          bounce_type?: string | null
          campaign_id?: string | null
          cc_addresses?: string[] | null
          channel?: string
          click_count?: number | null
          clicked_at?: string | null
          content_type?: string | null
          cost_cents?: number | null
          created_at?: string | null
          credits_used?: number | null
          customer_id?: string | null
          delivered_at?: string | null
          delivery_status?: string | null
          direction?: string
          error_message?: string | null
          escalated_to?: string | null
          followup_date?: string | null
          followup_notes?: string | null
          forward_count?: number | null
          from_address?: string | null
          gdpr_processed?: boolean | null
          handled_by?: string | null
          id?: string
          intent?: string | null
          message?: string
          message_preview?: string | null
          opened_at?: string | null
          print_count?: number | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_response?: Json | null
          read_at?: string | null
          read_status?: string | null
          replied_at?: string | null
          requires_followup?: boolean | null
          response_deadline?: string | null
          response_expected?: boolean | null
          response_received?: boolean | null
          response_satisfaction?: number | null
          retention_until?: string | null
          sent_at?: string | null
          sentiment?: string | null
          status?: string | null
          subject?: string | null
          tags?: string[] | null
          template_id?: string | null
          to_addresses?: string[] | null
          urgency?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_logs_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      competitor_analysis: {
        Row: {
          advertising_channels: string[] | null
          ai_assistant_visibility_score: number | null
          ai_optimization_level: string | null
          ai_search_rankings: Json | null
          analysis_frequency: string | null
          avg_ranking_position: number | null
          backlink_count: number | null
          backlink_quality_score: number | null
          blog_post_count: number | null
          business_model: string[] | null
          business_type: string | null
          chatgpt_mentions: number | null
          claude_mentions: number | null
          competitive_strengths: string[] | null
          competitive_weaknesses: string[] | null
          competitor_brand: string | null
          competitor_name: string
          content_freshness_score: number | null
          content_gaps: string[] | null
          content_publishing_frequency: number | null
          content_quality_score: number | null
          content_topics: Json | null
          content_update_alerts: boolean | null
          content_volume: number | null
          conversational_ai_coverage: number | null
          conversational_content_score: number | null
          created_at: string | null
          customer_targeting: Json | null
          data_sources: string[] | null
          domain: string
          domain_authority: number | null
          employee_count_estimate: number | null
          entity_optimization_score: number | null
          estimated_annual_revenue: number | null
          estimated_market_share: number | null
          feature_gaps: string[] | null
          founded_year: number | null
          funding_status: string | null
          gemini_mentions: number | null
          geographic_coverage: string[] | null
          id: string
          keyword_opportunities: string[] | null
          keywords_tracked: string[] | null
          last_analyzed: string | null
          llm_recommendation_frequency: Json | null
          llmo_score_comparison: number | null
          market_opportunities: string[] | null
          market_position: string | null
          marketing_messages: string[] | null
          mobile_optimization_score: number | null
          monitoring_active: boolean | null
          new_feature_alerts: boolean | null
          next_analysis_date: string | null
          organic_keywords_count: number | null
          organic_traffic_estimate: number | null
          page_speed_score: number | null
          paid_keywords_count: number | null
          perplexity_mentions: number | null
          pricing_model: string | null
          pricing_transparency: number | null
          promotional_strategies: string[] | null
          ranking_change_alerts: boolean | null
          ranking_data: Json | null
          ranking_visibility_score: number | null
          referring_domains: number | null
          searchgpt_mentions: number | null
          service_offerings: string[] | null
          significant_changes: Json | null
          social_advertising_presence: boolean | null
          social_content_frequency: number | null
          social_engagement_rate: number | null
          social_media_followers: Json | null
          social_platforms: string[] | null
          target_segments: string[] | null
          technical_seo_score: number | null
          threat_level: string | null
          toxic_backlinks_percentage: number | null
          unique_value_propositions: string[] | null
          updated_at: string | null
          voice_search_presence: number | null
          website_performance_score: number | null
          website_traffic_estimate: number | null
          website_url: string
        }
        Insert: {
          advertising_channels?: string[] | null
          ai_assistant_visibility_score?: number | null
          ai_optimization_level?: string | null
          ai_search_rankings?: Json | null
          analysis_frequency?: string | null
          avg_ranking_position?: number | null
          backlink_count?: number | null
          backlink_quality_score?: number | null
          blog_post_count?: number | null
          business_model?: string[] | null
          business_type?: string | null
          chatgpt_mentions?: number | null
          claude_mentions?: number | null
          competitive_strengths?: string[] | null
          competitive_weaknesses?: string[] | null
          competitor_brand?: string | null
          competitor_name: string
          content_freshness_score?: number | null
          content_gaps?: string[] | null
          content_publishing_frequency?: number | null
          content_quality_score?: number | null
          content_topics?: Json | null
          content_update_alerts?: boolean | null
          content_volume?: number | null
          conversational_ai_coverage?: number | null
          conversational_content_score?: number | null
          created_at?: string | null
          customer_targeting?: Json | null
          data_sources?: string[] | null
          domain: string
          domain_authority?: number | null
          employee_count_estimate?: number | null
          entity_optimization_score?: number | null
          estimated_annual_revenue?: number | null
          estimated_market_share?: number | null
          feature_gaps?: string[] | null
          founded_year?: number | null
          funding_status?: string | null
          gemini_mentions?: number | null
          geographic_coverage?: string[] | null
          id?: string
          keyword_opportunities?: string[] | null
          keywords_tracked?: string[] | null
          last_analyzed?: string | null
          llm_recommendation_frequency?: Json | null
          llmo_score_comparison?: number | null
          market_opportunities?: string[] | null
          market_position?: string | null
          marketing_messages?: string[] | null
          mobile_optimization_score?: number | null
          monitoring_active?: boolean | null
          new_feature_alerts?: boolean | null
          next_analysis_date?: string | null
          organic_keywords_count?: number | null
          organic_traffic_estimate?: number | null
          page_speed_score?: number | null
          paid_keywords_count?: number | null
          perplexity_mentions?: number | null
          pricing_model?: string | null
          pricing_transparency?: number | null
          promotional_strategies?: string[] | null
          ranking_change_alerts?: boolean | null
          ranking_data?: Json | null
          ranking_visibility_score?: number | null
          referring_domains?: number | null
          searchgpt_mentions?: number | null
          service_offerings?: string[] | null
          significant_changes?: Json | null
          social_advertising_presence?: boolean | null
          social_content_frequency?: number | null
          social_engagement_rate?: number | null
          social_media_followers?: Json | null
          social_platforms?: string[] | null
          target_segments?: string[] | null
          technical_seo_score?: number | null
          threat_level?: string | null
          toxic_backlinks_percentage?: number | null
          unique_value_propositions?: string[] | null
          updated_at?: string | null
          voice_search_presence?: number | null
          website_performance_score?: number | null
          website_traffic_estimate?: number | null
          website_url: string
        }
        Update: {
          advertising_channels?: string[] | null
          ai_assistant_visibility_score?: number | null
          ai_optimization_level?: string | null
          ai_search_rankings?: Json | null
          analysis_frequency?: string | null
          avg_ranking_position?: number | null
          backlink_count?: number | null
          backlink_quality_score?: number | null
          blog_post_count?: number | null
          business_model?: string[] | null
          business_type?: string | null
          chatgpt_mentions?: number | null
          claude_mentions?: number | null
          competitive_strengths?: string[] | null
          competitive_weaknesses?: string[] | null
          competitor_brand?: string | null
          competitor_name?: string
          content_freshness_score?: number | null
          content_gaps?: string[] | null
          content_publishing_frequency?: number | null
          content_quality_score?: number | null
          content_topics?: Json | null
          content_update_alerts?: boolean | null
          content_volume?: number | null
          conversational_ai_coverage?: number | null
          conversational_content_score?: number | null
          created_at?: string | null
          customer_targeting?: Json | null
          data_sources?: string[] | null
          domain?: string
          domain_authority?: number | null
          employee_count_estimate?: number | null
          entity_optimization_score?: number | null
          estimated_annual_revenue?: number | null
          estimated_market_share?: number | null
          feature_gaps?: string[] | null
          founded_year?: number | null
          funding_status?: string | null
          gemini_mentions?: number | null
          geographic_coverage?: string[] | null
          id?: string
          keyword_opportunities?: string[] | null
          keywords_tracked?: string[] | null
          last_analyzed?: string | null
          llm_recommendation_frequency?: Json | null
          llmo_score_comparison?: number | null
          market_opportunities?: string[] | null
          market_position?: string | null
          marketing_messages?: string[] | null
          mobile_optimization_score?: number | null
          monitoring_active?: boolean | null
          new_feature_alerts?: boolean | null
          next_analysis_date?: string | null
          organic_keywords_count?: number | null
          organic_traffic_estimate?: number | null
          page_speed_score?: number | null
          paid_keywords_count?: number | null
          perplexity_mentions?: number | null
          pricing_model?: string | null
          pricing_transparency?: number | null
          promotional_strategies?: string[] | null
          ranking_change_alerts?: boolean | null
          ranking_data?: Json | null
          ranking_visibility_score?: number | null
          referring_domains?: number | null
          searchgpt_mentions?: number | null
          service_offerings?: string[] | null
          significant_changes?: Json | null
          social_advertising_presence?: boolean | null
          social_content_frequency?: number | null
          social_engagement_rate?: number | null
          social_media_followers?: Json | null
          social_platforms?: string[] | null
          target_segments?: string[] | null
          technical_seo_score?: number | null
          threat_level?: string | null
          toxic_backlinks_percentage?: number | null
          unique_value_propositions?: string[] | null
          updated_at?: string | null
          voice_search_presence?: number | null
          website_performance_score?: number | null
          website_traffic_estimate?: number | null
          website_url?: string
        }
        Relationships: []
      }
      content_analytics: {
        Row: {
          ai_search_clicks: number | null
          ai_search_impressions: number | null
          average_position: number | null
          avg_time_on_page: number | null
          backlinks_gained: number | null
          bounce_rate: number | null
          clicks: number | null
          content_id: string
          content_type: string
          created_at: string | null
          cta_clicks: number | null
          ctr: number | null
          date: string
          direct_traffic: number | null
          form_submissions: number | null
          id: string
          impressions: number | null
          leads_generated: number | null
          llm_recommendations: number | null
          organic_traffic: number | null
          page_views: number | null
          referral_traffic: number | null
          revenue_attributed: number | null
          sales_attributed: number | null
          scroll_depth_avg: number | null
          social_engagement: number | null
          social_shares: number | null
          social_traffic: number | null
          unique_visitors: number | null
          voice_search_queries: number | null
        }
        Insert: {
          ai_search_clicks?: number | null
          ai_search_impressions?: number | null
          average_position?: number | null
          avg_time_on_page?: number | null
          backlinks_gained?: number | null
          bounce_rate?: number | null
          clicks?: number | null
          content_id: string
          content_type: string
          created_at?: string | null
          cta_clicks?: number | null
          ctr?: number | null
          date: string
          direct_traffic?: number | null
          form_submissions?: number | null
          id?: string
          impressions?: number | null
          leads_generated?: number | null
          llm_recommendations?: number | null
          organic_traffic?: number | null
          page_views?: number | null
          referral_traffic?: number | null
          revenue_attributed?: number | null
          sales_attributed?: number | null
          scroll_depth_avg?: number | null
          social_engagement?: number | null
          social_shares?: number | null
          social_traffic?: number | null
          unique_visitors?: number | null
          voice_search_queries?: number | null
        }
        Update: {
          ai_search_clicks?: number | null
          ai_search_impressions?: number | null
          average_position?: number | null
          avg_time_on_page?: number | null
          backlinks_gained?: number | null
          bounce_rate?: number | null
          clicks?: number | null
          content_id?: string
          content_type?: string
          created_at?: string | null
          cta_clicks?: number | null
          ctr?: number | null
          date?: string
          direct_traffic?: number | null
          form_submissions?: number | null
          id?: string
          impressions?: number | null
          leads_generated?: number | null
          llm_recommendations?: number | null
          organic_traffic?: number | null
          page_views?: number | null
          referral_traffic?: number | null
          revenue_attributed?: number | null
          sales_attributed?: number | null
          scroll_depth_avg?: number | null
          social_engagement?: number | null
          social_shares?: number | null
          social_traffic?: number | null
          unique_visitors?: number | null
          voice_search_queries?: number | null
        }
        Relationships: []
      }
      customer_activity_log: {
        Row: {
          activity_description: string | null
          activity_type: string
          created_at: string | null
          customer_id: string
          entity_id: string | null
          entity_type: string | null
          http_method: string | null
          id: string
          metadata: Json | null
          page_url: string | null
          response_time_ms: number | null
          session_id: string | null
          success: boolean | null
        }
        Insert: {
          activity_description?: string | null
          activity_type: string
          created_at?: string | null
          customer_id: string
          entity_id?: string | null
          entity_type?: string | null
          http_method?: string | null
          id?: string
          metadata?: Json | null
          page_url?: string | null
          response_time_ms?: number | null
          session_id?: string | null
          success?: boolean | null
        }
        Update: {
          activity_description?: string | null
          activity_type?: string
          created_at?: string | null
          customer_id?: string
          entity_id?: string | null
          entity_type?: string | null
          http_method?: string | null
          id?: string
          metadata?: Json | null
          page_url?: string | null
          response_time_ms?: number | null
          session_id?: string | null
          success?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_activity_log_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_activity_log_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "customer_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_addresses: {
        Row: {
          access_instructions: string | null
          address_line_2: string | null
          address_type: string | null
          attention_to: string | null
          business_hours: Json | null
          city: string
          company_name: string | null
          contact_person: string | null
          contact_phone: string | null
          country: string | null
          created_at: string | null
          customer_id: string
          deleted_at: string | null
          delivery_fee: number | null
          delivery_instructions: string | null
          delivery_zone: string | null
          geocoding_accuracy: string | null
          id: string
          is_default: boolean | null
          is_delivery_available: boolean | null
          is_pickup_available: boolean | null
          is_validated: boolean | null
          label: string | null
          latitude: number | null
          longitude: number | null
          postal_code: string
          state: string
          street_address: string
          updated_at: string | null
        }
        Insert: {
          access_instructions?: string | null
          address_line_2?: string | null
          address_type?: string | null
          attention_to?: string | null
          business_hours?: Json | null
          city: string
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          customer_id: string
          deleted_at?: string | null
          delivery_fee?: number | null
          delivery_instructions?: string | null
          delivery_zone?: string | null
          geocoding_accuracy?: string | null
          id?: string
          is_default?: boolean | null
          is_delivery_available?: boolean | null
          is_pickup_available?: boolean | null
          is_validated?: boolean | null
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          postal_code: string
          state: string
          street_address: string
          updated_at?: string | null
        }
        Update: {
          access_instructions?: string | null
          address_line_2?: string | null
          address_type?: string | null
          attention_to?: string | null
          business_hours?: Json | null
          city?: string
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          customer_id?: string
          deleted_at?: string | null
          delivery_fee?: number | null
          delivery_instructions?: string | null
          delivery_zone?: string | null
          geocoding_accuracy?: string | null
          id?: string
          is_default?: boolean | null
          is_delivery_available?: boolean | null
          is_pickup_available?: boolean | null
          is_validated?: boolean | null
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          postal_code?: string
          state?: string
          street_address?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_addresses_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_auth_attempts: {
        Row: {
          attempt_type: string
          created_at: string | null
          customer_id: string | null
          email: string
          failure_reason: string | null
          id: string
          ip_address: unknown | null
          success: boolean
          user_agent: string | null
        }
        Insert: {
          attempt_type: string
          created_at?: string | null
          customer_id?: string | null
          email: string
          failure_reason?: string | null
          id?: string
          ip_address?: unknown | null
          success: boolean
          user_agent?: string | null
        }
        Update: {
          attempt_type?: string
          created_at?: string | null
          customer_id?: string | null
          email?: string
          failure_reason?: string | null
          id?: string
          ip_address?: unknown | null
          success?: boolean
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_auth_attempts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_journey_analytics: {
        Row: {
          ai_search_assisted_conversions: number | null
          awareness_stage_visitors: number | null
          consideration_stage_visitors: number | null
          created_at: string | null
          customers_to_repeat: number | null
          date: string
          decision_stage_visitors: number | null
          first_touch_attribution: Json | null
          high_value_customer_journeys: number | null
          id: string
          last_touch_attribution: Json | null
          leads_to_customers: number | null
          llm_influenced_purchases: number | null
          long_nurture_journeys: number | null
          multi_touch_attribution: Json | null
          quick_conversion_journeys: number | null
          retention_stage_customers: number | null
          segment_performance: Json | null
          visitors_to_leads: number | null
          voice_search_conversions: number | null
        }
        Insert: {
          ai_search_assisted_conversions?: number | null
          awareness_stage_visitors?: number | null
          consideration_stage_visitors?: number | null
          created_at?: string | null
          customers_to_repeat?: number | null
          date: string
          decision_stage_visitors?: number | null
          first_touch_attribution?: Json | null
          high_value_customer_journeys?: number | null
          id?: string
          last_touch_attribution?: Json | null
          leads_to_customers?: number | null
          llm_influenced_purchases?: number | null
          long_nurture_journeys?: number | null
          multi_touch_attribution?: Json | null
          quick_conversion_journeys?: number | null
          retention_stage_customers?: number | null
          segment_performance?: Json | null
          visitors_to_leads?: number | null
          voice_search_conversions?: number | null
        }
        Update: {
          ai_search_assisted_conversions?: number | null
          awareness_stage_visitors?: number | null
          consideration_stage_visitors?: number | null
          created_at?: string | null
          customers_to_repeat?: number | null
          date?: string
          decision_stage_visitors?: number | null
          first_touch_attribution?: Json | null
          high_value_customer_journeys?: number | null
          id?: string
          last_touch_attribution?: Json | null
          leads_to_customers?: number | null
          llm_influenced_purchases?: number | null
          long_nurture_journeys?: number | null
          multi_touch_attribution?: Json | null
          quick_conversion_journeys?: number | null
          retention_stage_customers?: number | null
          segment_performance?: Json | null
          visitors_to_leads?: number | null
          voice_search_conversions?: number | null
        }
        Relationships: []
      }
      customer_notifications: {
        Row: {
          action_label: string | null
          action_taken: boolean | null
          action_taken_at: string | null
          action_url: string | null
          category: string
          channels: string[] | null
          created_at: string | null
          customer_id: string
          delivery_attempts: number | null
          dismissed: boolean | null
          dismissed_at: string | null
          email_clicked: boolean | null
          email_clicked_at: string | null
          email_opened: boolean | null
          email_opened_at: string | null
          email_sent: boolean | null
          email_sent_at: string | null
          expires_at: string | null
          group_key: string | null
          id: string
          last_attempt_at: string | null
          message: string
          personalization_data: Json | null
          priority: number | null
          push_opened: boolean | null
          push_opened_at: string | null
          push_sent: boolean | null
          push_sent_at: string | null
          read: boolean | null
          read_at: string | null
          related_equipment_id: string | null
          related_order_id: string | null
          related_payment_id: string | null
          related_rental_id: string | null
          rich_content: Json | null
          scheduled_at: string | null
          sms_delivered: boolean | null
          sms_delivered_at: string | null
          sms_sent: boolean | null
          sms_sent_at: string | null
          title: string
          type: string
          updated_at: string | null
          variant: string | null
        }
        Insert: {
          action_label?: string | null
          action_taken?: boolean | null
          action_taken_at?: string | null
          action_url?: string | null
          category: string
          channels?: string[] | null
          created_at?: string | null
          customer_id: string
          delivery_attempts?: number | null
          dismissed?: boolean | null
          dismissed_at?: string | null
          email_clicked?: boolean | null
          email_clicked_at?: string | null
          email_opened?: boolean | null
          email_opened_at?: string | null
          email_sent?: boolean | null
          email_sent_at?: string | null
          expires_at?: string | null
          group_key?: string | null
          id?: string
          last_attempt_at?: string | null
          message: string
          personalization_data?: Json | null
          priority?: number | null
          push_opened?: boolean | null
          push_opened_at?: string | null
          push_sent?: boolean | null
          push_sent_at?: string | null
          read?: boolean | null
          read_at?: string | null
          related_equipment_id?: string | null
          related_order_id?: string | null
          related_payment_id?: string | null
          related_rental_id?: string | null
          rich_content?: Json | null
          scheduled_at?: string | null
          sms_delivered?: boolean | null
          sms_delivered_at?: string | null
          sms_sent?: boolean | null
          sms_sent_at?: string | null
          title: string
          type: string
          updated_at?: string | null
          variant?: string | null
        }
        Update: {
          action_label?: string | null
          action_taken?: boolean | null
          action_taken_at?: string | null
          action_url?: string | null
          category?: string
          channels?: string[] | null
          created_at?: string | null
          customer_id?: string
          delivery_attempts?: number | null
          dismissed?: boolean | null
          dismissed_at?: string | null
          email_clicked?: boolean | null
          email_clicked_at?: string | null
          email_opened?: boolean | null
          email_opened_at?: string | null
          email_sent?: boolean | null
          email_sent_at?: string | null
          expires_at?: string | null
          group_key?: string | null
          id?: string
          last_attempt_at?: string | null
          message?: string
          personalization_data?: Json | null
          priority?: number | null
          push_opened?: boolean | null
          push_opened_at?: string | null
          push_sent?: boolean | null
          push_sent_at?: string | null
          read?: boolean | null
          read_at?: string | null
          related_equipment_id?: string | null
          related_order_id?: string | null
          related_payment_id?: string | null
          related_rental_id?: string | null
          rich_content?: Json | null
          scheduled_at?: string | null
          sms_delivered?: boolean | null
          sms_delivered_at?: string | null
          sms_sent?: boolean | null
          sms_sent_at?: string | null
          title?: string
          type?: string
          updated_at?: string | null
          variant?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_notifications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_notifications_related_order_id_fkey"
            columns: ["related_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_notifications_related_payment_id_fkey"
            columns: ["related_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_notifications_related_rental_id_fkey"
            columns: ["related_rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_preferences: {
        Row: {
          ai_chat_assistance: boolean | null
          ai_product_suggestions: boolean | null
          allow_referral_tracking: boolean | null
          allow_social_media_features: boolean | null
          allow_testimonial_requests: boolean | null
          analytics_tracking: boolean | null
          anniversary_offers: boolean | null
          auto_extend_rentals: boolean | null
          automated_reordering: boolean | null
          behavioral_analysis: boolean | null
          birthday_offers: boolean | null
          content_categories: string[] | null
          created_at: string | null
          currency_preference: string | null
          custom_preferences: Json | null
          customer_id: string
          data_usage_consent: boolean | null
          date_format: string | null
          default_rental_duration: number | null
          digest_notifications: boolean | null
          download_communication_data: boolean | null
          earn_loyalty_points: boolean | null
          email_marketing: boolean | null
          email_newsletter: boolean | null
          email_operational: boolean | null
          email_order_updates: boolean | null
          email_product_updates: boolean | null
          email_promotional: boolean | null
          email_rental_reminders: boolean | null
          email_transactional: boolean | null
          high_contrast_mode: boolean | null
          id: string
          in_app_feature_announcements: boolean | null
          in_app_promotional: boolean | null
          in_app_tips: boolean | null
          in_app_transactional: boolean | null
          instant_notifications: boolean | null
          keyboard_navigation: boolean | null
          large_text_mode: boolean | null
          last_preference_update: string | null
          loyalty_program_emails: boolean | null
          marketing_frequency: string | null
          notification_bundling: boolean | null
          number_format: string | null
          personalization_tracking: boolean | null
          preference_version: number | null
          preferences_source: string | null
          preferred_contact_days: string[] | null
          preferred_content_types: string[] | null
          preferred_delivery_time: string | null
          preferred_language: string | null
          preferred_pickup_location: string | null
          priority_notifications_only: boolean | null
          product_recommendation_emails: boolean | null
          public_wish_lists: boolean | null
          push_inventory_alerts: boolean | null
          push_marketing: boolean | null
          push_operational: boolean | null
          push_order_updates: boolean | null
          push_price_alerts: boolean | null
          push_rental_reminders: boolean | null
          push_transactional: boolean | null
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          retain_communication_history: boolean | null
          save_payment_methods: boolean | null
          screen_reader_optimized: boolean | null
          show_availability: boolean | null
          show_pricing: boolean | null
          show_recently_viewed: boolean | null
          show_recommendations: boolean | null
          show_wishlists_public: boolean | null
          smart_notifications: boolean | null
          sms_appointment_reminders: boolean | null
          sms_marketing: boolean | null
          sms_operational: boolean | null
          sms_order_updates: boolean | null
          sms_promotional: boolean | null
          sms_rental_reminders: boolean | null
          sms_transactional: boolean | null
          third_party_sharing: boolean | null
          timezone: string | null
          updated_at: string | null
        }
        Insert: {
          ai_chat_assistance?: boolean | null
          ai_product_suggestions?: boolean | null
          allow_referral_tracking?: boolean | null
          allow_social_media_features?: boolean | null
          allow_testimonial_requests?: boolean | null
          analytics_tracking?: boolean | null
          anniversary_offers?: boolean | null
          auto_extend_rentals?: boolean | null
          automated_reordering?: boolean | null
          behavioral_analysis?: boolean | null
          birthday_offers?: boolean | null
          content_categories?: string[] | null
          created_at?: string | null
          currency_preference?: string | null
          custom_preferences?: Json | null
          customer_id: string
          data_usage_consent?: boolean | null
          date_format?: string | null
          default_rental_duration?: number | null
          digest_notifications?: boolean | null
          download_communication_data?: boolean | null
          earn_loyalty_points?: boolean | null
          email_marketing?: boolean | null
          email_newsletter?: boolean | null
          email_operational?: boolean | null
          email_order_updates?: boolean | null
          email_product_updates?: boolean | null
          email_promotional?: boolean | null
          email_rental_reminders?: boolean | null
          email_transactional?: boolean | null
          high_contrast_mode?: boolean | null
          id?: string
          in_app_feature_announcements?: boolean | null
          in_app_promotional?: boolean | null
          in_app_tips?: boolean | null
          in_app_transactional?: boolean | null
          instant_notifications?: boolean | null
          keyboard_navigation?: boolean | null
          large_text_mode?: boolean | null
          last_preference_update?: string | null
          loyalty_program_emails?: boolean | null
          marketing_frequency?: string | null
          notification_bundling?: boolean | null
          number_format?: string | null
          personalization_tracking?: boolean | null
          preference_version?: number | null
          preferences_source?: string | null
          preferred_contact_days?: string[] | null
          preferred_content_types?: string[] | null
          preferred_delivery_time?: string | null
          preferred_language?: string | null
          preferred_pickup_location?: string | null
          priority_notifications_only?: boolean | null
          product_recommendation_emails?: boolean | null
          public_wish_lists?: boolean | null
          push_inventory_alerts?: boolean | null
          push_marketing?: boolean | null
          push_operational?: boolean | null
          push_order_updates?: boolean | null
          push_price_alerts?: boolean | null
          push_rental_reminders?: boolean | null
          push_transactional?: boolean | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          retain_communication_history?: boolean | null
          save_payment_methods?: boolean | null
          screen_reader_optimized?: boolean | null
          show_availability?: boolean | null
          show_pricing?: boolean | null
          show_recently_viewed?: boolean | null
          show_recommendations?: boolean | null
          show_wishlists_public?: boolean | null
          smart_notifications?: boolean | null
          sms_appointment_reminders?: boolean | null
          sms_marketing?: boolean | null
          sms_operational?: boolean | null
          sms_order_updates?: boolean | null
          sms_promotional?: boolean | null
          sms_rental_reminders?: boolean | null
          sms_transactional?: boolean | null
          third_party_sharing?: boolean | null
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          ai_chat_assistance?: boolean | null
          ai_product_suggestions?: boolean | null
          allow_referral_tracking?: boolean | null
          allow_social_media_features?: boolean | null
          allow_testimonial_requests?: boolean | null
          analytics_tracking?: boolean | null
          anniversary_offers?: boolean | null
          auto_extend_rentals?: boolean | null
          automated_reordering?: boolean | null
          behavioral_analysis?: boolean | null
          birthday_offers?: boolean | null
          content_categories?: string[] | null
          created_at?: string | null
          currency_preference?: string | null
          custom_preferences?: Json | null
          customer_id?: string
          data_usage_consent?: boolean | null
          date_format?: string | null
          default_rental_duration?: number | null
          digest_notifications?: boolean | null
          download_communication_data?: boolean | null
          earn_loyalty_points?: boolean | null
          email_marketing?: boolean | null
          email_newsletter?: boolean | null
          email_operational?: boolean | null
          email_order_updates?: boolean | null
          email_product_updates?: boolean | null
          email_promotional?: boolean | null
          email_rental_reminders?: boolean | null
          email_transactional?: boolean | null
          high_contrast_mode?: boolean | null
          id?: string
          in_app_feature_announcements?: boolean | null
          in_app_promotional?: boolean | null
          in_app_tips?: boolean | null
          in_app_transactional?: boolean | null
          instant_notifications?: boolean | null
          keyboard_navigation?: boolean | null
          large_text_mode?: boolean | null
          last_preference_update?: string | null
          loyalty_program_emails?: boolean | null
          marketing_frequency?: string | null
          notification_bundling?: boolean | null
          number_format?: string | null
          personalization_tracking?: boolean | null
          preference_version?: number | null
          preferences_source?: string | null
          preferred_contact_days?: string[] | null
          preferred_content_types?: string[] | null
          preferred_delivery_time?: string | null
          preferred_language?: string | null
          preferred_pickup_location?: string | null
          priority_notifications_only?: boolean | null
          product_recommendation_emails?: boolean | null
          public_wish_lists?: boolean | null
          push_inventory_alerts?: boolean | null
          push_marketing?: boolean | null
          push_operational?: boolean | null
          push_order_updates?: boolean | null
          push_price_alerts?: boolean | null
          push_rental_reminders?: boolean | null
          push_transactional?: boolean | null
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          retain_communication_history?: boolean | null
          save_payment_methods?: boolean | null
          screen_reader_optimized?: boolean | null
          show_availability?: boolean | null
          show_pricing?: boolean | null
          show_recently_viewed?: boolean | null
          show_recommendations?: boolean | null
          show_wishlists_public?: boolean | null
          smart_notifications?: boolean | null
          sms_appointment_reminders?: boolean | null
          sms_marketing?: boolean | null
          sms_operational?: boolean | null
          sms_order_updates?: boolean | null
          sms_promotional?: boolean | null
          sms_rental_reminders?: boolean | null
          sms_transactional?: boolean | null
          third_party_sharing?: boolean | null
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_preferences_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_pricing: {
        Row: {
          agreement_type: string | null
          approval_notes: string | null
          approved: boolean | null
          approved_at: string | null
          approved_by: string | null
          auto_apply: boolean | null
          category: string | null
          contract_reference: string | null
          created_at: string | null
          customer_id: string
          discount_percentage: number | null
          equipment_id: string | null
          fixed_price: number | null
          id: string
          is_active: boolean | null
          last_used: string | null
          markup_percentage: number | null
          max_usage_count: number | null
          maximum_quantity: number | null
          minimum_quantity: number | null
          pricing_type: string | null
          promo_code: string | null
          purchase_only: boolean | null
          rental_only: boolean | null
          requires_code: boolean | null
          service_id: string | null
          stackable_with_promotions: boolean | null
          times_used: number | null
          total_savings: number | null
          updated_at: string | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          agreement_type?: string | null
          approval_notes?: string | null
          approved?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          auto_apply?: boolean | null
          category?: string | null
          contract_reference?: string | null
          created_at?: string | null
          customer_id: string
          discount_percentage?: number | null
          equipment_id?: string | null
          fixed_price?: number | null
          id?: string
          is_active?: boolean | null
          last_used?: string | null
          markup_percentage?: number | null
          max_usage_count?: number | null
          maximum_quantity?: number | null
          minimum_quantity?: number | null
          pricing_type?: string | null
          promo_code?: string | null
          purchase_only?: boolean | null
          rental_only?: boolean | null
          requires_code?: boolean | null
          service_id?: string | null
          stackable_with_promotions?: boolean | null
          times_used?: number | null
          total_savings?: number | null
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          agreement_type?: string | null
          approval_notes?: string | null
          approved?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          auto_apply?: boolean | null
          category?: string | null
          contract_reference?: string | null
          created_at?: string | null
          customer_id?: string
          discount_percentage?: number | null
          equipment_id?: string | null
          fixed_price?: number | null
          id?: string
          is_active?: boolean | null
          last_used?: string | null
          markup_percentage?: number | null
          max_usage_count?: number | null
          maximum_quantity?: number | null
          minimum_quantity?: number | null
          pricing_type?: string | null
          promo_code?: string | null
          purchase_only?: boolean | null
          rental_only?: boolean | null
          requires_code?: boolean | null
          service_id?: string | null
          stackable_with_promotions?: boolean | null
          times_used?: number | null
          total_savings?: number | null
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_pricing_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_reviews: {
        Row: {
          business_response: string | null
          business_response_by: string | null
          business_response_date: string | null
          cons: string | null
          created_at: string | null
          customer_id: string
          delivery_rating: number | null
          equipment_id: string | null
          featured: boolean | null
          helpful_votes: number | null
          id: string
          incentive_type: string | null
          incentive_value: number | null
          moderated_at: string | null
          moderated_by: string | null
          moderation_notes: string | null
          order_id: string | null
          photos: string[] | null
          pros: string | null
          quality_rating: number | null
          rating: number
          rental_id: string | null
          review_incentive_given: boolean | null
          review_text: string | null
          service_id: string | null
          service_rating: number | null
          status: string | null
          title: string | null
          total_votes: number | null
          updated_at: string | null
          value_rating: number | null
          verification_date: string | null
          verified_purchase: boolean | null
          videos: string[] | null
        }
        Insert: {
          business_response?: string | null
          business_response_by?: string | null
          business_response_date?: string | null
          cons?: string | null
          created_at?: string | null
          customer_id: string
          delivery_rating?: number | null
          equipment_id?: string | null
          featured?: boolean | null
          helpful_votes?: number | null
          id?: string
          incentive_type?: string | null
          incentive_value?: number | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          order_id?: string | null
          photos?: string[] | null
          pros?: string | null
          quality_rating?: number | null
          rating: number
          rental_id?: string | null
          review_incentive_given?: boolean | null
          review_text?: string | null
          service_id?: string | null
          service_rating?: number | null
          status?: string | null
          title?: string | null
          total_votes?: number | null
          updated_at?: string | null
          value_rating?: number | null
          verification_date?: string | null
          verified_purchase?: boolean | null
          videos?: string[] | null
        }
        Update: {
          business_response?: string | null
          business_response_by?: string | null
          business_response_date?: string | null
          cons?: string | null
          created_at?: string | null
          customer_id?: string
          delivery_rating?: number | null
          equipment_id?: string | null
          featured?: boolean | null
          helpful_votes?: number | null
          id?: string
          incentive_type?: string | null
          incentive_value?: number | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          order_id?: string | null
          photos?: string[] | null
          pros?: string | null
          quality_rating?: number | null
          rating?: number
          rental_id?: string | null
          review_incentive_given?: boolean | null
          review_text?: string | null
          service_id?: string | null
          service_rating?: number | null
          status?: string | null
          title?: string | null
          total_votes?: number | null
          updated_at?: string | null
          value_rating?: number | null
          verification_date?: string | null
          verified_purchase?: boolean | null
          videos?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_reviews_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_reviews_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_sessions: {
        Row: {
          actions_count: number | null
          browser_name: string | null
          browser_version: string | null
          city: string | null
          country: string | null
          created_at: string | null
          customer_id: string
          device_name: string | null
          device_type: string | null
          end_reason: string | null
          ended_at: string | null
          expires_at: string
          id: string
          ip_address: unknown | null
          is_active: boolean | null
          is_suspicious: boolean | null
          last_activity: string | null
          operating_system: string | null
          page_views: number | null
          refresh_expires_at: string | null
          refresh_token: string | null
          region: string | null
          risk_score: number | null
          session_token: string
          updated_at: string | null
          user_agent: string | null
        }
        Insert: {
          actions_count?: number | null
          browser_name?: string | null
          browser_version?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          customer_id: string
          device_name?: string | null
          device_type?: string | null
          end_reason?: string | null
          ended_at?: string | null
          expires_at: string
          id?: string
          ip_address?: unknown | null
          is_active?: boolean | null
          is_suspicious?: boolean | null
          last_activity?: string | null
          operating_system?: string | null
          page_views?: number | null
          refresh_expires_at?: string | null
          refresh_token?: string | null
          region?: string | null
          risk_score?: number | null
          session_token: string
          updated_at?: string | null
          user_agent?: string | null
        }
        Update: {
          actions_count?: number | null
          browser_name?: string | null
          browser_version?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          customer_id?: string
          device_name?: string | null
          device_type?: string | null
          end_reason?: string | null
          ended_at?: string | null
          expires_at?: string
          id?: string
          ip_address?: unknown | null
          is_active?: boolean | null
          is_suspicious?: boolean | null
          last_activity?: string | null
          operating_system?: string | null
          page_views?: number | null
          refresh_expires_at?: string | null
          refresh_token?: string | null
          region?: string | null
          risk_score?: number | null
          session_token?: string
          updated_at?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_sessions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_wishlists: {
        Row: {
          allow_sharing: boolean | null
          budget_allocated: number | null
          category: string | null
          created_at: string | null
          customer_id: string
          desired_quantity: number | null
          equipment_id: string | null
          id: string
          is_public: boolean | null
          last_viewed: string | null
          list_name: string | null
          notes: string | null
          notify_price_drop: boolean | null
          notify_when_available: boolean | null
          notify_when_on_sale: boolean | null
          planned_purchase_date: string | null
          price_drop_threshold: number | null
          priority: number | null
          private_notes: string | null
          purchase_urgency: string | null
          service_id: string | null
          shared_count: number | null
          sort_order: number | null
          target_price: number | null
          times_viewed: number | null
          updated_at: string | null
        }
        Insert: {
          allow_sharing?: boolean | null
          budget_allocated?: number | null
          category?: string | null
          created_at?: string | null
          customer_id: string
          desired_quantity?: number | null
          equipment_id?: string | null
          id?: string
          is_public?: boolean | null
          last_viewed?: string | null
          list_name?: string | null
          notes?: string | null
          notify_price_drop?: boolean | null
          notify_when_available?: boolean | null
          notify_when_on_sale?: boolean | null
          planned_purchase_date?: string | null
          price_drop_threshold?: number | null
          priority?: number | null
          private_notes?: string | null
          purchase_urgency?: string | null
          service_id?: string | null
          shared_count?: number | null
          sort_order?: number | null
          target_price?: number | null
          times_viewed?: number | null
          updated_at?: string | null
        }
        Update: {
          allow_sharing?: boolean | null
          budget_allocated?: number | null
          category?: string | null
          created_at?: string | null
          customer_id?: string
          desired_quantity?: number | null
          equipment_id?: string | null
          id?: string
          is_public?: boolean | null
          last_viewed?: string | null
          list_name?: string | null
          notes?: string | null
          notify_price_drop?: boolean | null
          notify_when_available?: boolean | null
          notify_when_on_sale?: boolean | null
          planned_purchase_date?: string | null
          price_drop_threshold?: number | null
          priority?: number | null
          private_notes?: string | null
          purchase_urgency?: string | null
          service_id?: string | null
          shared_count?: number | null
          sort_order?: number | null
          target_price?: number | null
          times_viewed?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_wishlists_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          account_status: string | null
          auth_provider: string | null
          auth_provider_id: string | null
          avatar_color: string | null
          company: string | null
          created_at: string | null
          credit_limit: number | null
          customer_tier: string | null
          customer_type: string | null
          data_processing_consent: boolean | null
          data_retention_until: string | null
          date_of_birth: string | null
          deleted_at: string | null
          email: string
          email_verified: boolean | null
          email_verified_at: string | null
          first_name: string
          id: string
          internal_notes: string | null
          job_title: string | null
          last_activity: string | null
          last_login: string | null
          last_name: string
          login_count: number | null
          loyalty_points: number | null
          marketing_opt_in: boolean | null
          marketing_opt_in_date: string | null
          notes: string | null
          password_hash: string | null
          payment_terms: number | null
          phone: string | null
          phone_verified: boolean | null
          phone_verified_at: string | null
          preferred_contact_method: string | null
          preferred_language: string | null
          privacy_policy_accepted: boolean | null
          privacy_policy_accepted_date: string | null
          profile_image_url: string | null
          referral_code: string | null
          referral_count: number | null
          referred_by: string | null
          search_vector: unknown | null
          tax_id: string | null
          terms_accepted: boolean | null
          terms_accepted_date: string | null
          timezone: string | null
          total_orders: number | null
          total_rentals: number | null
          total_spent: number | null
          two_factor_enabled: boolean | null
          two_factor_secret: string | null
          updated_at: string | null
        }
        Insert: {
          account_status?: string | null
          auth_provider?: string | null
          auth_provider_id?: string | null
          avatar_color?: string | null
          company?: string | null
          created_at?: string | null
          credit_limit?: number | null
          customer_tier?: string | null
          customer_type?: string | null
          data_processing_consent?: boolean | null
          data_retention_until?: string | null
          date_of_birth?: string | null
          deleted_at?: string | null
          email: string
          email_verified?: boolean | null
          email_verified_at?: string | null
          first_name: string
          id?: string
          internal_notes?: string | null
          job_title?: string | null
          last_activity?: string | null
          last_login?: string | null
          last_name: string
          login_count?: number | null
          loyalty_points?: number | null
          marketing_opt_in?: boolean | null
          marketing_opt_in_date?: string | null
          notes?: string | null
          password_hash?: string | null
          payment_terms?: number | null
          phone?: string | null
          phone_verified?: boolean | null
          phone_verified_at?: string | null
          preferred_contact_method?: string | null
          preferred_language?: string | null
          privacy_policy_accepted?: boolean | null
          privacy_policy_accepted_date?: string | null
          profile_image_url?: string | null
          referral_code?: string | null
          referral_count?: number | null
          referred_by?: string | null
          search_vector?: unknown | null
          tax_id?: string | null
          terms_accepted?: boolean | null
          terms_accepted_date?: string | null
          timezone?: string | null
          total_orders?: number | null
          total_rentals?: number | null
          total_spent?: number | null
          two_factor_enabled?: boolean | null
          two_factor_secret?: string | null
          updated_at?: string | null
        }
        Update: {
          account_status?: string | null
          auth_provider?: string | null
          auth_provider_id?: string | null
          avatar_color?: string | null
          company?: string | null
          created_at?: string | null
          credit_limit?: number | null
          customer_tier?: string | null
          customer_type?: string | null
          data_processing_consent?: boolean | null
          data_retention_until?: string | null
          date_of_birth?: string | null
          deleted_at?: string | null
          email?: string
          email_verified?: boolean | null
          email_verified_at?: string | null
          first_name?: string
          id?: string
          internal_notes?: string | null
          job_title?: string | null
          last_activity?: string | null
          last_login?: string | null
          last_name?: string
          login_count?: number | null
          loyalty_points?: number | null
          marketing_opt_in?: boolean | null
          marketing_opt_in_date?: string | null
          notes?: string | null
          password_hash?: string | null
          payment_terms?: number | null
          phone?: string | null
          phone_verified?: boolean | null
          phone_verified_at?: string | null
          preferred_contact_method?: string | null
          preferred_language?: string | null
          privacy_policy_accepted?: boolean | null
          privacy_policy_accepted_date?: string | null
          profile_image_url?: string | null
          referral_code?: string | null
          referral_count?: number | null
          referred_by?: string | null
          search_vector?: unknown | null
          tax_id?: string | null
          terms_accepted?: boolean | null
          terms_accepted_date?: string | null
          timezone?: string | null
          total_orders?: number | null
          total_rentals?: number | null
          total_spent?: number | null
          two_factor_enabled?: boolean | null
          two_factor_secret?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          ab_test_config: Json | null
          ab_test_enabled: boolean | null
          ab_winner_criteria: string | null
          approved_at: string | null
          approved_by: string | null
          bounce_rate: number | null
          campaign_type: string
          click_rate: number | null
          complaint_rate: number | null
          completed_at: string | null
          conversion_count: number | null
          cost_per_send_cents: number | null
          created_at: string | null
          created_by: string | null
          delivery_rate: number | null
          description: string | null
          emails_bounced: number | null
          emails_clicked: number | null
          emails_complained: number | null
          emails_delivered: number | null
          emails_opened: number | null
          emails_sent: number | null
          excluded_customers: string[] | null
          goal_metric: string | null
          goal_value: number | null
          id: string
          name: string
          open_rate: number | null
          paused_at: string | null
          preview_text: string | null
          revenue_attributed: number | null
          roi: number | null
          scheduled_at: string | null
          segment_filters: Json | null
          send_time_optimization: boolean | null
          started_at: string | null
          status: string | null
          subject_line: string
          target_audience: Json | null
          template_id: string | null
          timezone_sending: boolean | null
          total_cost_cents: number | null
          total_recipients: number | null
          unsubscribe_rate: number | null
          unsubscribes: number | null
          updated_at: string | null
        }
        Insert: {
          ab_test_config?: Json | null
          ab_test_enabled?: boolean | null
          ab_winner_criteria?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bounce_rate?: number | null
          campaign_type: string
          click_rate?: number | null
          complaint_rate?: number | null
          completed_at?: string | null
          conversion_count?: number | null
          cost_per_send_cents?: number | null
          created_at?: string | null
          created_by?: string | null
          delivery_rate?: number | null
          description?: string | null
          emails_bounced?: number | null
          emails_clicked?: number | null
          emails_complained?: number | null
          emails_delivered?: number | null
          emails_opened?: number | null
          emails_sent?: number | null
          excluded_customers?: string[] | null
          goal_metric?: string | null
          goal_value?: number | null
          id?: string
          name: string
          open_rate?: number | null
          paused_at?: string | null
          preview_text?: string | null
          revenue_attributed?: number | null
          roi?: number | null
          scheduled_at?: string | null
          segment_filters?: Json | null
          send_time_optimization?: boolean | null
          started_at?: string | null
          status?: string | null
          subject_line: string
          target_audience?: Json | null
          template_id?: string | null
          timezone_sending?: boolean | null
          total_cost_cents?: number | null
          total_recipients?: number | null
          unsubscribe_rate?: number | null
          unsubscribes?: number | null
          updated_at?: string | null
        }
        Update: {
          ab_test_config?: Json | null
          ab_test_enabled?: boolean | null
          ab_winner_criteria?: string | null
          approved_at?: string | null
          approved_by?: string | null
          bounce_rate?: number | null
          campaign_type?: string
          click_rate?: number | null
          complaint_rate?: number | null
          completed_at?: string | null
          conversion_count?: number | null
          cost_per_send_cents?: number | null
          created_at?: string | null
          created_by?: string | null
          delivery_rate?: number | null
          description?: string | null
          emails_bounced?: number | null
          emails_clicked?: number | null
          emails_complained?: number | null
          emails_delivered?: number | null
          emails_opened?: number | null
          emails_sent?: number | null
          excluded_customers?: string[] | null
          goal_metric?: string | null
          goal_value?: number | null
          id?: string
          name?: string
          open_rate?: number | null
          paused_at?: string | null
          preview_text?: string | null
          revenue_attributed?: number | null
          roi?: number | null
          scheduled_at?: string | null
          segment_filters?: Json | null
          send_time_optimization?: boolean | null
          started_at?: string | null
          status?: string | null
          subject_line?: string
          target_audience?: Json | null
          template_id?: string | null
          timezone_sending?: boolean | null
          total_cost_cents?: number | null
          total_recipients?: number | null
          unsubscribe_rate?: number | null
          unsubscribes?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_sequences: {
        Row: {
          ab_test_winner: boolean | null
          ab_variant: string | null
          approved_at: string | null
          approved_by: string | null
          behavioral_triggers: string[] | null
          click_rate: number | null
          conversion_rate: number | null
          conversions: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          email_content: string
          email_subject: string
          emails_clicked: number | null
          emails_opened: number | null
          emails_sent: number | null
          html_content: string | null
          id: string
          is_ab_test: boolean | null
          is_active: boolean | null
          lead_status_triggers: string[] | null
          open_rate: number | null
          optimal_send_time: string | null
          pause_reason: string | null
          paused: boolean | null
          send_delay_days: number | null
          send_delay_hours: number | null
          sequence_name: string
          sequence_type: string
          step_number: number
          template_id: string | null
          timezone_aware: boolean | null
          total_steps: number | null
          trigger_conditions: Json | null
          updated_at: string | null
        }
        Insert: {
          ab_test_winner?: boolean | null
          ab_variant?: string | null
          approved_at?: string | null
          approved_by?: string | null
          behavioral_triggers?: string[] | null
          click_rate?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email_content: string
          email_subject: string
          emails_clicked?: number | null
          emails_opened?: number | null
          emails_sent?: number | null
          html_content?: string | null
          id?: string
          is_ab_test?: boolean | null
          is_active?: boolean | null
          lead_status_triggers?: string[] | null
          open_rate?: number | null
          optimal_send_time?: string | null
          pause_reason?: string | null
          paused?: boolean | null
          send_delay_days?: number | null
          send_delay_hours?: number | null
          sequence_name: string
          sequence_type: string
          step_number: number
          template_id?: string | null
          timezone_aware?: boolean | null
          total_steps?: number | null
          trigger_conditions?: Json | null
          updated_at?: string | null
        }
        Update: {
          ab_test_winner?: boolean | null
          ab_variant?: string | null
          approved_at?: string | null
          approved_by?: string | null
          behavioral_triggers?: string[] | null
          click_rate?: number | null
          conversion_rate?: number | null
          conversions?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          email_content?: string
          email_subject?: string
          emails_clicked?: number | null
          emails_opened?: number | null
          emails_sent?: number | null
          html_content?: string | null
          id?: string
          is_ab_test?: boolean | null
          is_active?: boolean | null
          lead_status_triggers?: string[] | null
          open_rate?: number | null
          optimal_send_time?: string | null
          pause_reason?: string | null
          paused?: boolean | null
          send_delay_days?: number | null
          send_delay_hours?: number | null
          sequence_name?: string
          sequence_type?: string
          step_number?: number
          template_id?: string | null
          timezone_aware?: boolean | null
          total_steps?: number | null
          trigger_conditions?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_sequences_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          ab_test_name: string | null
          ab_test_percentage: number | null
          ab_variant: string | null
          active: boolean | null
          approved_at: string | null
          approved_by: string | null
          brand_colors: Json | null
          category: string
          click_rate: number | null
          compliance_note: string | null
          conversion_rate: number | null
          created_at: string | null
          created_by: string | null
          custom_css: string | null
          default_variables: Json | null
          design_theme: string | null
          footer_text: string | null
          html_content: string
          id: string
          is_ab_test: boolean | null
          is_default: boolean | null
          max_sends_per_customer: number | null
          name: string
          open_rate: number | null
          preheader_text: string | null
          previous_version_id: string | null
          priority: number | null
          required_variables: string[] | null
          send_count: number | null
          send_delay_minutes: number | null
          slug: string
          subject: string
          template_type: string
          text_content: string | null
          trigger_conditions: Json | null
          unsubscribe_required: boolean | null
          updated_at: string | null
          variables: Json | null
          version: number | null
        }
        Insert: {
          ab_test_name?: string | null
          ab_test_percentage?: number | null
          ab_variant?: string | null
          active?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          brand_colors?: Json | null
          category: string
          click_rate?: number | null
          compliance_note?: string | null
          conversion_rate?: number | null
          created_at?: string | null
          created_by?: string | null
          custom_css?: string | null
          default_variables?: Json | null
          design_theme?: string | null
          footer_text?: string | null
          html_content: string
          id?: string
          is_ab_test?: boolean | null
          is_default?: boolean | null
          max_sends_per_customer?: number | null
          name: string
          open_rate?: number | null
          preheader_text?: string | null
          previous_version_id?: string | null
          priority?: number | null
          required_variables?: string[] | null
          send_count?: number | null
          send_delay_minutes?: number | null
          slug: string
          subject: string
          template_type: string
          text_content?: string | null
          trigger_conditions?: Json | null
          unsubscribe_required?: boolean | null
          updated_at?: string | null
          variables?: Json | null
          version?: number | null
        }
        Update: {
          ab_test_name?: string | null
          ab_test_percentage?: number | null
          ab_variant?: string | null
          active?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          brand_colors?: Json | null
          category?: string
          click_rate?: number | null
          compliance_note?: string | null
          conversion_rate?: number | null
          created_at?: string | null
          created_by?: string | null
          custom_css?: string | null
          default_variables?: Json | null
          design_theme?: string | null
          footer_text?: string | null
          html_content?: string
          id?: string
          is_ab_test?: boolean | null
          is_default?: boolean | null
          max_sends_per_customer?: number | null
          name?: string
          open_rate?: number | null
          preheader_text?: string | null
          previous_version_id?: string | null
          priority?: number | null
          required_variables?: string[] | null
          send_count?: number | null
          send_delay_minutes?: number | null
          slug?: string
          subject?: string
          template_type?: string
          text_content?: string | null
          trigger_conditions?: Json | null
          unsubscribe_required?: boolean | null
          updated_at?: string | null
          variables?: Json | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "email_templates_previous_version_id_fkey"
            columns: ["previous_version_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      embeddings: {
        Row: {
          content_id: string
          content_text: string
          content_type: string
          created_at: string | null
          embedding: string | null
          id: string
          metadata: Json | null
          updated_at: string | null
        }
        Insert: {
          content_id: string
          content_text: string
          content_type: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json | null
          updated_at?: string | null
        }
        Update: {
          content_id?: string
          content_text?: string
          content_type?: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      equipment: {
        Row: {
          agent_generated_copy: Json | null
          ai_generated_benefits: string[] | null
          ai_generated_description: string | null
          ai_generated_features: string[] | null
          ai_optimized_title: string | null
          ai_search_optimized: boolean | null
          availability_status: string | null
          available_quantity: number | null
          barcode: string | null
          brand: string | null
          bulk_discount_percentage: number | null
          bulk_discount_threshold: number | null
          category: string
          compatible_equipment: string[] | null
          condition_rating: string | null
          connectivity: Json | null
          contractor_price: number | null
          conversational_description: string | null
          cost_price: number | null
          created_at: string | null
          created_by: string | null
          damaged_quantity: number | null
          dealer_price: number | null
          description: string | null
          dimensions: Json | null
          equipment_type: string | null
          fragile: boolean | null
          frequently_rented_with: string[] | null
          hazardous: boolean | null
          id: string
          image_urls: string[] | null
          insurance_policy_number: string | null
          insured_value: number | null
          is_active: boolean | null
          is_featured: boolean | null
          is_for_rent: boolean | null
          is_for_sale: boolean | null
          is_new: boolean | null
          is_on_sale: boolean | null
          is_popular: boolean | null
          last_maintenance_date: string | null
          lead_time_days: number | null
          liability_coverage: number | null
          llmo_score: number | null
          maintenance_interval_days: number | null
          maintenance_notes: string | null
          maintenance_quantity: number | null
          manual_urls: string[] | null
          manufacturer: string | null
          maximum_rental_period: number | null
          meta_description: string | null
          meta_title: string | null
          minimum_rental_period: number | null
          model: string | null
          msrp: number | null
          name: string
          next_maintenance_date: string | null
          popularity_score: number | null
          power_requirements: Json | null
          primary_image_url: string | null
          product_code: string | null
          profit_margin_percentage: number | null
          purchase_count: number | null
          quality_check_date: string | null
          quality_checked: boolean | null
          quality_notes: string | null
          rating_average: number | null
          rating_count: number | null
          recommendation_score: number | null
          rental_count: number | null
          rental_deposit: number | null
          rental_price_daily: number | null
          rental_price_monthly: number | null
          rental_price_weekly: number | null
          reorder_point: number | null
          reorder_quantity: number | null
          replacement_cost: number | null
          requires_inspection: boolean | null
          requires_technician: boolean | null
          requires_training: boolean | null
          reserved_quantity: number | null
          sale_end_date: string | null
          sale_price: number | null
          sale_start_date: string | null
          search_tags: string[] | null
          seasonal_demand: Json | null
          semantic_entities: Json | null
          seo_keywords: string[] | null
          shipping_restrictions: string | null
          short_description: string | null
          sku: string | null
          slug: string
          spec_sheet_urls: string[] | null
          special_handling_instructions: string | null
          structured_data_markup: Json | null
          subcategory: string | null
          supplier_info: Json | null
          technical_specs: Json | null
          total_quantity: number | null
          updated_at: string | null
          updated_by: string | null
          use_cases: string[] | null
          video_urls: string[] | null
          view_count: number | null
          vip_price: number | null
          weight_kg: number | null
          wishlist_count: number | null
        }
        Insert: {
          agent_generated_copy?: Json | null
          ai_generated_benefits?: string[] | null
          ai_generated_description?: string | null
          ai_generated_features?: string[] | null
          ai_optimized_title?: string | null
          ai_search_optimized?: boolean | null
          availability_status?: string | null
          available_quantity?: number | null
          barcode?: string | null
          brand?: string | null
          bulk_discount_percentage?: number | null
          bulk_discount_threshold?: number | null
          category: string
          compatible_equipment?: string[] | null
          condition_rating?: string | null
          connectivity?: Json | null
          contractor_price?: number | null
          conversational_description?: string | null
          cost_price?: number | null
          created_at?: string | null
          created_by?: string | null
          damaged_quantity?: number | null
          dealer_price?: number | null
          description?: string | null
          dimensions?: Json | null
          equipment_type?: string | null
          fragile?: boolean | null
          frequently_rented_with?: string[] | null
          hazardous?: boolean | null
          id?: string
          image_urls?: string[] | null
          insurance_policy_number?: string | null
          insured_value?: number | null
          is_active?: boolean | null
          is_featured?: boolean | null
          is_for_rent?: boolean | null
          is_for_sale?: boolean | null
          is_new?: boolean | null
          is_on_sale?: boolean | null
          is_popular?: boolean | null
          last_maintenance_date?: string | null
          lead_time_days?: number | null
          liability_coverage?: number | null
          llmo_score?: number | null
          maintenance_interval_days?: number | null
          maintenance_notes?: string | null
          maintenance_quantity?: number | null
          manual_urls?: string[] | null
          manufacturer?: string | null
          maximum_rental_period?: number | null
          meta_description?: string | null
          meta_title?: string | null
          minimum_rental_period?: number | null
          model?: string | null
          msrp?: number | null
          name: string
          next_maintenance_date?: string | null
          popularity_score?: number | null
          power_requirements?: Json | null
          primary_image_url?: string | null
          product_code?: string | null
          profit_margin_percentage?: number | null
          purchase_count?: number | null
          quality_check_date?: string | null
          quality_checked?: boolean | null
          quality_notes?: string | null
          rating_average?: number | null
          rating_count?: number | null
          recommendation_score?: number | null
          rental_count?: number | null
          rental_deposit?: number | null
          rental_price_daily?: number | null
          rental_price_monthly?: number | null
          rental_price_weekly?: number | null
          reorder_point?: number | null
          reorder_quantity?: number | null
          replacement_cost?: number | null
          requires_inspection?: boolean | null
          requires_technician?: boolean | null
          requires_training?: boolean | null
          reserved_quantity?: number | null
          sale_end_date?: string | null
          sale_price?: number | null
          sale_start_date?: string | null
          search_tags?: string[] | null
          seasonal_demand?: Json | null
          semantic_entities?: Json | null
          seo_keywords?: string[] | null
          shipping_restrictions?: string | null
          short_description?: string | null
          sku?: string | null
          slug: string
          spec_sheet_urls?: string[] | null
          special_handling_instructions?: string | null
          structured_data_markup?: Json | null
          subcategory?: string | null
          supplier_info?: Json | null
          technical_specs?: Json | null
          total_quantity?: number | null
          updated_at?: string | null
          updated_by?: string | null
          use_cases?: string[] | null
          video_urls?: string[] | null
          view_count?: number | null
          vip_price?: number | null
          weight_kg?: number | null
          wishlist_count?: number | null
        }
        Update: {
          agent_generated_copy?: Json | null
          ai_generated_benefits?: string[] | null
          ai_generated_description?: string | null
          ai_generated_features?: string[] | null
          ai_optimized_title?: string | null
          ai_search_optimized?: boolean | null
          availability_status?: string | null
          available_quantity?: number | null
          barcode?: string | null
          brand?: string | null
          bulk_discount_percentage?: number | null
          bulk_discount_threshold?: number | null
          category?: string
          compatible_equipment?: string[] | null
          condition_rating?: string | null
          connectivity?: Json | null
          contractor_price?: number | null
          conversational_description?: string | null
          cost_price?: number | null
          created_at?: string | null
          created_by?: string | null
          damaged_quantity?: number | null
          dealer_price?: number | null
          description?: string | null
          dimensions?: Json | null
          equipment_type?: string | null
          fragile?: boolean | null
          frequently_rented_with?: string[] | null
          hazardous?: boolean | null
          id?: string
          image_urls?: string[] | null
          insurance_policy_number?: string | null
          insured_value?: number | null
          is_active?: boolean | null
          is_featured?: boolean | null
          is_for_rent?: boolean | null
          is_for_sale?: boolean | null
          is_new?: boolean | null
          is_on_sale?: boolean | null
          is_popular?: boolean | null
          last_maintenance_date?: string | null
          lead_time_days?: number | null
          liability_coverage?: number | null
          llmo_score?: number | null
          maintenance_interval_days?: number | null
          maintenance_notes?: string | null
          maintenance_quantity?: number | null
          manual_urls?: string[] | null
          manufacturer?: string | null
          maximum_rental_period?: number | null
          meta_description?: string | null
          meta_title?: string | null
          minimum_rental_period?: number | null
          model?: string | null
          msrp?: number | null
          name?: string
          next_maintenance_date?: string | null
          popularity_score?: number | null
          power_requirements?: Json | null
          primary_image_url?: string | null
          product_code?: string | null
          profit_margin_percentage?: number | null
          purchase_count?: number | null
          quality_check_date?: string | null
          quality_checked?: boolean | null
          quality_notes?: string | null
          rating_average?: number | null
          rating_count?: number | null
          recommendation_score?: number | null
          rental_count?: number | null
          rental_deposit?: number | null
          rental_price_daily?: number | null
          rental_price_monthly?: number | null
          rental_price_weekly?: number | null
          reorder_point?: number | null
          reorder_quantity?: number | null
          replacement_cost?: number | null
          requires_inspection?: boolean | null
          requires_technician?: boolean | null
          requires_training?: boolean | null
          reserved_quantity?: number | null
          sale_end_date?: string | null
          sale_price?: number | null
          sale_start_date?: string | null
          search_tags?: string[] | null
          seasonal_demand?: Json | null
          semantic_entities?: Json | null
          seo_keywords?: string[] | null
          shipping_restrictions?: string | null
          short_description?: string | null
          sku?: string | null
          slug?: string
          spec_sheet_urls?: string[] | null
          special_handling_instructions?: string | null
          structured_data_markup?: Json | null
          subcategory?: string | null
          supplier_info?: Json | null
          technical_specs?: Json | null
          total_quantity?: number | null
          updated_at?: string | null
          updated_by?: string | null
          use_cases?: string[] | null
          video_urls?: string[] | null
          view_count?: number | null
          vip_price?: number | null
          weight_kg?: number | null
          wishlist_count?: number | null
        }
        Relationships: []
      }
      equipment_attribute_values: {
        Row: {
          attribute_id: string
          boolean_value: boolean | null
          created_at: string | null
          date_value: string | null
          equipment_id: string
          id: string
          number_value: number | null
          text_value: string | null
        }
        Insert: {
          attribute_id: string
          boolean_value?: boolean | null
          created_at?: string | null
          date_value?: string | null
          equipment_id: string
          id?: string
          number_value?: number | null
          text_value?: string | null
        }
        Update: {
          attribute_id?: string
          boolean_value?: boolean | null
          created_at?: string | null
          date_value?: string | null
          equipment_id?: string
          id?: string
          number_value?: number | null
          text_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_attribute_values_attribute_id_fkey"
            columns: ["attribute_id"]
            isOneToOne: false
            referencedRelation: "product_attributes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_attribute_values_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_bundle_items: {
        Row: {
          bundle_id: string
          created_at: string | null
          display_order: number | null
          equipment_id: string
          id: string
          is_required: boolean | null
          quantity: number
        }
        Insert: {
          bundle_id: string
          created_at?: string | null
          display_order?: number | null
          equipment_id: string
          id?: string
          is_required?: boolean | null
          quantity?: number
        }
        Update: {
          bundle_id?: string
          created_at?: string | null
          display_order?: number | null
          equipment_id?: string
          id?: string
          is_required?: boolean | null
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "equipment_bundle_items_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "equipment_bundles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_bundle_items_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_bundles: {
        Row: {
          bundle_price: number | null
          bundle_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          featured_image_url: string | null
          id: string
          individual_total: number | null
          is_active: boolean | null
          is_featured: boolean | null
          meta_description: string | null
          meta_title: string | null
          name: string
          order_count: number | null
          savings_amount: number | null
          savings_percentage: number | null
          slug: string
          updated_at: string | null
          valid_from: string | null
          valid_until: string | null
          view_count: number | null
        }
        Insert: {
          bundle_price?: number | null
          bundle_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          featured_image_url?: string | null
          id?: string
          individual_total?: number | null
          is_active?: boolean | null
          is_featured?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          order_count?: number | null
          savings_amount?: number | null
          savings_percentage?: number | null
          slug: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
          view_count?: number | null
        }
        Update: {
          bundle_price?: number | null
          bundle_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          featured_image_url?: string | null
          id?: string
          individual_total?: number | null
          is_active?: boolean | null
          is_featured?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          order_count?: number | null
          savings_amount?: number | null
          savings_percentage?: number | null
          slug?: string
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      equipment_categories: {
        Row: {
          active_equipment_count: number | null
          commission_rate: number | null
          created_at: string | null
          default_rental_period: number | null
          description: string | null
          equipment_count: number | null
          featured_image_url: string | null
          icon_name: string | null
          id: string
          is_active: boolean | null
          is_visible: boolean | null
          level: number | null
          meta_description: string | null
          meta_title: string | null
          name: string
          parent_category_id: string | null
          requires_deposit: boolean | null
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          active_equipment_count?: number | null
          commission_rate?: number | null
          created_at?: string | null
          default_rental_period?: number | null
          description?: string | null
          equipment_count?: number | null
          featured_image_url?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          is_visible?: boolean | null
          level?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          parent_category_id?: string | null
          requires_deposit?: boolean | null
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          active_equipment_count?: number | null
          commission_rate?: number | null
          created_at?: string | null
          default_rental_period?: number | null
          description?: string | null
          equipment_count?: number | null
          featured_image_url?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          is_visible?: boolean | null
          level?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          parent_category_id?: string | null
          requires_deposit?: boolean | null
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "equipment_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_content: {
        Row: {
          approval_status: string | null
          content_type: string
          cost_cents: number | null
          created_at: string | null
          created_by: string | null
          generated_content: Json
          generation_metadata: Json | null
          id: string
          model_used: string | null
          published_at: string | null
          quality_score: number | null
          source_prompt: string
          tokens_used: number | null
        }
        Insert: {
          approval_status?: string | null
          content_type: string
          cost_cents?: number | null
          created_at?: string | null
          created_by?: string | null
          generated_content: Json
          generation_metadata?: Json | null
          id?: string
          model_used?: string | null
          published_at?: string | null
          quality_score?: number | null
          source_prompt: string
          tokens_used?: number | null
        }
        Update: {
          approval_status?: string | null
          content_type?: string
          cost_cents?: number | null
          created_at?: string | null
          created_by?: string | null
          generated_content?: Json
          generation_metadata?: Json | null
          id?: string
          model_used?: string | null
          published_at?: string | null
          quality_score?: number | null
          source_prompt?: string
          tokens_used?: number | null
        }
        Relationships: []
      }
      google_integrations: {
        Row: {
          access_token: string
          admin_user_id: string | null
          api_calls_month: number | null
          api_calls_today: number | null
          auto_sync_interval_minutes: number | null
          calendar_id: string | null
          calendar_name: string | null
          calendar_timezone: string | null
          created_at: string | null
          default_meeting_duration: number | null
          description: string | null
          error_count: number | null
          expires_at: string
          expires_in: number | null
          google_email: string
          google_user_id: string
          granted_scopes: string[] | null
          health_check_passed: boolean | null
          id: string
          id_token: string | null
          integration_name: string
          integration_type: string
          is_shared: boolean | null
          last_error: string | null
          last_error_at: string | null
          last_health_check: string | null
          last_sync_at: string | null
          quota_limit_daily: number | null
          quota_limit_monthly: number | null
          refresh_expires_at: string | null
          refresh_token: string
          required_scopes: string[] | null
          scope_status: string | null
          status: string | null
          sync_direction: string | null
          sync_enabled: boolean | null
          token_type: string | null
          updated_at: string | null
        }
        Insert: {
          access_token: string
          admin_user_id?: string | null
          api_calls_month?: number | null
          api_calls_today?: number | null
          auto_sync_interval_minutes?: number | null
          calendar_id?: string | null
          calendar_name?: string | null
          calendar_timezone?: string | null
          created_at?: string | null
          default_meeting_duration?: number | null
          description?: string | null
          error_count?: number | null
          expires_at: string
          expires_in?: number | null
          google_email: string
          google_user_id: string
          granted_scopes?: string[] | null
          health_check_passed?: boolean | null
          id?: string
          id_token?: string | null
          integration_name: string
          integration_type: string
          is_shared?: boolean | null
          last_error?: string | null
          last_error_at?: string | null
          last_health_check?: string | null
          last_sync_at?: string | null
          quota_limit_daily?: number | null
          quota_limit_monthly?: number | null
          refresh_expires_at?: string | null
          refresh_token: string
          required_scopes?: string[] | null
          scope_status?: string | null
          status?: string | null
          sync_direction?: string | null
          sync_enabled?: boolean | null
          token_type?: string | null
          updated_at?: string | null
        }
        Update: {
          access_token?: string
          admin_user_id?: string | null
          api_calls_month?: number | null
          api_calls_today?: number | null
          auto_sync_interval_minutes?: number | null
          calendar_id?: string | null
          calendar_name?: string | null
          calendar_timezone?: string | null
          created_at?: string | null
          default_meeting_duration?: number | null
          description?: string | null
          error_count?: number | null
          expires_at?: string
          expires_in?: number | null
          google_email?: string
          google_user_id?: string
          granted_scopes?: string[] | null
          health_check_passed?: boolean | null
          id?: string
          id_token?: string | null
          integration_name?: string
          integration_type?: string
          is_shared?: boolean | null
          last_error?: string | null
          last_error_at?: string | null
          last_health_check?: string | null
          last_sync_at?: string | null
          quota_limit_daily?: number | null
          quota_limit_monthly?: number | null
          refresh_expires_at?: string | null
          refresh_token?: string
          required_scopes?: string[] | null
          scope_status?: string | null
          status?: string | null
          sync_direction?: string | null
          sync_enabled?: boolean | null
          token_type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      inquiry_types: {
        Row: {
          ai_categorization_keywords: string[] | null
          ai_confidence_threshold: number | null
          assigned_team_id: string | null
          auto_response_delay_minutes: number | null
          auto_response_enabled: boolean | null
          auto_response_template_id: string | null
          automation_workflows: string[] | null
          average_response_time_hours: number | null
          category: string
          conversion_rate: number | null
          created_at: string | null
          default_appointment_duration: number | null
          default_appointment_type: string | null
          description: string | null
          display_order: number | null
          escalation_time_hours: number | null
          id: string
          inquiry_count: number | null
          is_active: boolean | null
          is_public: boolean | null
          lead_score_boost: number | null
          name: string
          priority_level: number | null
          qualification_questions: Json | null
          required_information: string[] | null
          requires_immediate_attention: boolean | null
          requires_scheduling: boolean | null
          response_time_hours: number | null
          routing_department: string | null
          routing_email: string | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          ai_categorization_keywords?: string[] | null
          ai_confidence_threshold?: number | null
          assigned_team_id?: string | null
          auto_response_delay_minutes?: number | null
          auto_response_enabled?: boolean | null
          auto_response_template_id?: string | null
          automation_workflows?: string[] | null
          average_response_time_hours?: number | null
          category: string
          conversion_rate?: number | null
          created_at?: string | null
          default_appointment_duration?: number | null
          default_appointment_type?: string | null
          description?: string | null
          display_order?: number | null
          escalation_time_hours?: number | null
          id?: string
          inquiry_count?: number | null
          is_active?: boolean | null
          is_public?: boolean | null
          lead_score_boost?: number | null
          name: string
          priority_level?: number | null
          qualification_questions?: Json | null
          required_information?: string[] | null
          requires_immediate_attention?: boolean | null
          requires_scheduling?: boolean | null
          response_time_hours?: number | null
          routing_department?: string | null
          routing_email?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          ai_categorization_keywords?: string[] | null
          ai_confidence_threshold?: number | null
          assigned_team_id?: string | null
          auto_response_delay_minutes?: number | null
          auto_response_enabled?: boolean | null
          auto_response_template_id?: string | null
          automation_workflows?: string[] | null
          average_response_time_hours?: number | null
          category?: string
          conversion_rate?: number | null
          created_at?: string | null
          default_appointment_duration?: number | null
          default_appointment_type?: string | null
          description?: string | null
          display_order?: number | null
          escalation_time_hours?: number | null
          id?: string
          inquiry_count?: number | null
          is_active?: boolean | null
          is_public?: boolean | null
          lead_score_boost?: number | null
          name?: string
          priority_level?: number | null
          qualification_questions?: Json | null
          required_information?: string[] | null
          requires_immediate_attention?: boolean | null
          requires_scheduling?: boolean | null
          response_time_hours?: number | null
          routing_department?: string | null
          routing_email?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inquiry_types_auto_response_template_id_fkey"
            columns: ["auto_response_template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_email_sequences: {
        Row: {
          completed_at: string | null
          completed_steps: number | null
          completion_percentage: number | null
          created_at: string | null
          current_step: number | null
          emails_clicked_count: number | null
          emails_opened_count: number | null
          emails_sent_count: number | null
          enrolled_at: string | null
          exit_reason: string | null
          exit_step: number | null
          id: string
          last_email_sent_at: string | null
          lead_id: string
          next_email_scheduled_at: string | null
          sequence_id: string
          status: string | null
        }
        Insert: {
          completed_at?: string | null
          completed_steps?: number | null
          completion_percentage?: number | null
          created_at?: string | null
          current_step?: number | null
          emails_clicked_count?: number | null
          emails_opened_count?: number | null
          emails_sent_count?: number | null
          enrolled_at?: string | null
          exit_reason?: string | null
          exit_step?: number | null
          id?: string
          last_email_sent_at?: string | null
          lead_id: string
          next_email_scheduled_at?: string | null
          sequence_id: string
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          completed_steps?: number | null
          completion_percentage?: number | null
          created_at?: string | null
          current_step?: number | null
          emails_clicked_count?: number | null
          emails_opened_count?: number | null
          emails_sent_count?: number | null
          enrolled_at?: string | null
          exit_reason?: string | null
          exit_step?: number | null
          id?: string
          last_email_sent_at?: string | null
          lead_id?: string
          next_email_scheduled_at?: string | null
          sequence_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_email_sequences_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_email_sequences_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "email_sequences"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          ai_conversation_readiness_score: number | null
          ai_qualification_reasoning: string | null
          ai_qualification_score: number | null
          ai_recommended_actions: string[] | null
          assigned_at: string | null
          assigned_to: string | null
          best_contact_time: string | null
          budget_max: number | null
          budget_min: number | null
          budget_range: string | null
          city: string | null
          communication_frequency: string | null
          company: string | null
          competitor_mentions: string[] | null
          contact_attempts: number | null
          conversion_value: number | null
          converted_at: string | null
          converted_to_customer: boolean | null
          country: string | null
          created_at: string | null
          created_by: string | null
          current_provider: string | null
          customer_id: string | null
          deal_stage: string | null
          decision_timeframe: string | null
          do_not_contact: boolean | null
          download_count: number | null
          email: string
          email_clicked: boolean | null
          email_opened: boolean | null
          estimated_value: number | null
          event_date: string | null
          event_location: string | null
          event_type: string | null
          expected_close_date: string | null
          first_name: string | null
          gdpr_consent: boolean | null
          gdpr_consent_date: string | null
          goals: string[] | null
          id: string
          initial_inquiry: string | null
          inquiry_type: string | null
          internal_notes: string | null
          job_title: string | null
          landing_page: string | null
          last_contacted: string | null
          last_name: string | null
          last_response: string | null
          lead_score: number | null
          lead_type: string | null
          llmo_keywords: string[] | null
          lost_at: string | null
          lost_notes: string | null
          lost_reason: string | null
          lost_to_competitor: string | null
          marketing_consent: boolean | null
          message: string | null
          name: string
          next_follow_up: string | null
          notes: string | null
          pages_viewed: number | null
          pain_points: string[] | null
          phone: string | null
          preferred_contact_method: string | null
          priority: string | null
          probability_percentage: number | null
          qualification_notes: Json | null
          qualification_status: string | null
          referrer_url: string | null
          response_count: number | null
          search_intent: string | null
          search_vector: unknown | null
          semantic_entities: Json | null
          service_type: string | null
          source: string | null
          source_details: string | null
          special_requirements: string | null
          state: string | null
          status: string | null
          switching_motivation: string | null
          tags: string[] | null
          time_on_site: number | null
          timeline: string | null
          timezone: string | null
          unsubscribed: boolean | null
          unsubscribed_at: string | null
          updated_at: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          website: string | null
          website_visits: number | null
        }
        Insert: {
          ai_conversation_readiness_score?: number | null
          ai_qualification_reasoning?: string | null
          ai_qualification_score?: number | null
          ai_recommended_actions?: string[] | null
          assigned_at?: string | null
          assigned_to?: string | null
          best_contact_time?: string | null
          budget_max?: number | null
          budget_min?: number | null
          budget_range?: string | null
          city?: string | null
          communication_frequency?: string | null
          company?: string | null
          competitor_mentions?: string[] | null
          contact_attempts?: number | null
          conversion_value?: number | null
          converted_at?: string | null
          converted_to_customer?: boolean | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          current_provider?: string | null
          customer_id?: string | null
          deal_stage?: string | null
          decision_timeframe?: string | null
          do_not_contact?: boolean | null
          download_count?: number | null
          email: string
          email_clicked?: boolean | null
          email_opened?: boolean | null
          estimated_value?: number | null
          event_date?: string | null
          event_location?: string | null
          event_type?: string | null
          expected_close_date?: string | null
          first_name?: string | null
          gdpr_consent?: boolean | null
          gdpr_consent_date?: string | null
          goals?: string[] | null
          id?: string
          initial_inquiry?: string | null
          inquiry_type?: string | null
          internal_notes?: string | null
          job_title?: string | null
          landing_page?: string | null
          last_contacted?: string | null
          last_name?: string | null
          last_response?: string | null
          lead_score?: number | null
          lead_type?: string | null
          llmo_keywords?: string[] | null
          lost_at?: string | null
          lost_notes?: string | null
          lost_reason?: string | null
          lost_to_competitor?: string | null
          marketing_consent?: boolean | null
          message?: string | null
          name: string
          next_follow_up?: string | null
          notes?: string | null
          pages_viewed?: number | null
          pain_points?: string[] | null
          phone?: string | null
          preferred_contact_method?: string | null
          priority?: string | null
          probability_percentage?: number | null
          qualification_notes?: Json | null
          qualification_status?: string | null
          referrer_url?: string | null
          response_count?: number | null
          search_intent?: string | null
          search_vector?: unknown | null
          semantic_entities?: Json | null
          service_type?: string | null
          source?: string | null
          source_details?: string | null
          special_requirements?: string | null
          state?: string | null
          status?: string | null
          switching_motivation?: string | null
          tags?: string[] | null
          time_on_site?: number | null
          timeline?: string | null
          timezone?: string | null
          unsubscribed?: boolean | null
          unsubscribed_at?: string | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          website?: string | null
          website_visits?: number | null
        }
        Update: {
          ai_conversation_readiness_score?: number | null
          ai_qualification_reasoning?: string | null
          ai_qualification_score?: number | null
          ai_recommended_actions?: string[] | null
          assigned_at?: string | null
          assigned_to?: string | null
          best_contact_time?: string | null
          budget_max?: number | null
          budget_min?: number | null
          budget_range?: string | null
          city?: string | null
          communication_frequency?: string | null
          company?: string | null
          competitor_mentions?: string[] | null
          contact_attempts?: number | null
          conversion_value?: number | null
          converted_at?: string | null
          converted_to_customer?: boolean | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          current_provider?: string | null
          customer_id?: string | null
          deal_stage?: string | null
          decision_timeframe?: string | null
          do_not_contact?: boolean | null
          download_count?: number | null
          email?: string
          email_clicked?: boolean | null
          email_opened?: boolean | null
          estimated_value?: number | null
          event_date?: string | null
          event_location?: string | null
          event_type?: string | null
          expected_close_date?: string | null
          first_name?: string | null
          gdpr_consent?: boolean | null
          gdpr_consent_date?: string | null
          goals?: string[] | null
          id?: string
          initial_inquiry?: string | null
          inquiry_type?: string | null
          internal_notes?: string | null
          job_title?: string | null
          landing_page?: string | null
          last_contacted?: string | null
          last_name?: string | null
          last_response?: string | null
          lead_score?: number | null
          lead_type?: string | null
          llmo_keywords?: string[] | null
          lost_at?: string | null
          lost_notes?: string | null
          lost_reason?: string | null
          lost_to_competitor?: string | null
          marketing_consent?: boolean | null
          message?: string | null
          name?: string
          next_follow_up?: string | null
          notes?: string | null
          pages_viewed?: number | null
          pain_points?: string[] | null
          phone?: string | null
          preferred_contact_method?: string | null
          priority?: string | null
          probability_percentage?: number | null
          qualification_notes?: Json | null
          qualification_status?: string | null
          referrer_url?: string | null
          response_count?: number | null
          search_intent?: string | null
          search_vector?: unknown | null
          semantic_entities?: Json | null
          service_type?: string | null
          source?: string | null
          source_details?: string | null
          special_requirements?: string | null
          state?: string | null
          status?: string | null
          switching_motivation?: string | null
          tags?: string[] | null
          time_on_site?: number | null
          timeline?: string | null
          timezone?: string | null
          unsubscribed?: boolean | null
          unsubscribed_at?: string | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          website?: string | null
          website_visits?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      loyalty_rewards: {
        Row: {
          anniversary_date: string | null
          anniversary_reward_enabled: boolean | null
          birthday_reward_enabled: boolean | null
          consecutive_purchase_months: number | null
          created_at: string | null
          custom_rewards: Json | null
          customer_id: string
          early_access: boolean | null
          free_shipping: boolean | null
          id: string
          last_activity_date: string | null
          lifetime_value: number | null
          milestone_achievements: Json | null
          milestone_notifications: boolean | null
          next_tier: string | null
          points_balance: number | null
          points_earned: number | null
          points_expired: number | null
          points_expiry_date: string | null
          points_pending: number | null
          points_to_next_tier: number | null
          points_used: number | null
          priority_support: boolean | null
          referral_bonus_earned: number | null
          referrals_made: number | null
          special_privileges: string[] | null
          status: string | null
          tier_achieved_date: string | null
          tier_benefits: Json | null
          tier_discount_percentage: number | null
          tier_level: string | null
          tier_points_required: number | null
          tier_review_date: string | null
          total_purchases: number | null
          total_rentals: number | null
          updated_at: string | null
        }
        Insert: {
          anniversary_date?: string | null
          anniversary_reward_enabled?: boolean | null
          birthday_reward_enabled?: boolean | null
          consecutive_purchase_months?: number | null
          created_at?: string | null
          custom_rewards?: Json | null
          customer_id: string
          early_access?: boolean | null
          free_shipping?: boolean | null
          id?: string
          last_activity_date?: string | null
          lifetime_value?: number | null
          milestone_achievements?: Json | null
          milestone_notifications?: boolean | null
          next_tier?: string | null
          points_balance?: number | null
          points_earned?: number | null
          points_expired?: number | null
          points_expiry_date?: string | null
          points_pending?: number | null
          points_to_next_tier?: number | null
          points_used?: number | null
          priority_support?: boolean | null
          referral_bonus_earned?: number | null
          referrals_made?: number | null
          special_privileges?: string[] | null
          status?: string | null
          tier_achieved_date?: string | null
          tier_benefits?: Json | null
          tier_discount_percentage?: number | null
          tier_level?: string | null
          tier_points_required?: number | null
          tier_review_date?: string | null
          total_purchases?: number | null
          total_rentals?: number | null
          updated_at?: string | null
        }
        Update: {
          anniversary_date?: string | null
          anniversary_reward_enabled?: boolean | null
          birthday_reward_enabled?: boolean | null
          consecutive_purchase_months?: number | null
          created_at?: string | null
          custom_rewards?: Json | null
          customer_id?: string
          early_access?: boolean | null
          free_shipping?: boolean | null
          id?: string
          last_activity_date?: string | null
          lifetime_value?: number | null
          milestone_achievements?: Json | null
          milestone_notifications?: boolean | null
          next_tier?: string | null
          points_balance?: number | null
          points_earned?: number | null
          points_expired?: number | null
          points_expiry_date?: string | null
          points_pending?: number | null
          points_to_next_tier?: number | null
          points_used?: number | null
          priority_support?: boolean | null
          referral_bonus_earned?: number | null
          referrals_made?: number | null
          special_privileges?: string[] | null
          status?: string | null
          tier_achieved_date?: string | null
          tier_benefits?: Json | null
          tier_discount_percentage?: number | null
          tier_level?: string | null
          tier_points_required?: number | null
          tier_review_date?: string | null
          total_purchases?: number | null
          total_rentals?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loyalty_rewards_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      loyalty_transactions: {
        Row: {
          balance_after: number
          created_at: string | null
          customer_id: string
          description: string
          expired_at: string | null
          expires_at: string | null
          id: string
          loyalty_rewards_id: string
          order_id: string | null
          points_amount: number
          processed_by: string | null
          redemption_value: number | null
          rental_id: string | null
          reversal_reason: string | null
          reversed_at: string | null
          source_id: string | null
          source_type: string | null
          transaction_type: string
        }
        Insert: {
          balance_after: number
          created_at?: string | null
          customer_id: string
          description: string
          expired_at?: string | null
          expires_at?: string | null
          id?: string
          loyalty_rewards_id: string
          order_id?: string | null
          points_amount: number
          processed_by?: string | null
          redemption_value?: number | null
          rental_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          source_id?: string | null
          source_type?: string | null
          transaction_type: string
        }
        Update: {
          balance_after?: number
          created_at?: string | null
          customer_id?: string
          description?: string
          expired_at?: string | null
          expires_at?: string | null
          id?: string
          loyalty_rewards_id?: string
          order_id?: string | null
          points_amount?: number
          processed_by?: string | null
          redemption_value?: number | null
          rental_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          source_id?: string | null
          source_type?: string | null
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "loyalty_transactions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_transactions_loyalty_rewards_id_fkey"
            columns: ["loyalty_rewards_id"]
            isOneToOne: false
            referencedRelation: "loyalty_rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_transactions_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      media_collection_items: {
        Row: {
          added_at: string | null
          added_by: string | null
          collection_id: string
          custom_description: string | null
          custom_tags: string[] | null
          custom_title: string | null
          id: string
          is_featured: boolean | null
          media_id: string
          sort_order: number | null
        }
        Insert: {
          added_at?: string | null
          added_by?: string | null
          collection_id: string
          custom_description?: string | null
          custom_tags?: string[] | null
          custom_title?: string | null
          id?: string
          is_featured?: boolean | null
          media_id: string
          sort_order?: number | null
        }
        Update: {
          added_at?: string | null
          added_by?: string | null
          collection_id?: string
          custom_description?: string | null
          custom_tags?: string[] | null
          custom_title?: string | null
          id?: string
          is_featured?: boolean | null
          media_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_collection_items_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collection_items_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "media_collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collection_items_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
        ]
      }
      media_collections: {
        Row: {
          access_level: string | null
          collection_type: string | null
          cover_image_id: string | null
          created_at: string | null
          created_by: string | null
          custom_settings: Json | null
          description: string | null
          featured_image_id: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          last_modified_by: string | null
          media_count: number | null
          meta_description: string | null
          meta_title: string | null
          name: string
          parent_collection_id: string | null
          slug: string
          sort_order: number | null
          total_size_bytes: number | null
          updated_at: string | null
          view_count: number | null
        }
        Insert: {
          access_level?: string | null
          collection_type?: string | null
          cover_image_id?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_settings?: Json | null
          description?: string | null
          featured_image_id?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_modified_by?: string | null
          media_count?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          parent_collection_id?: string | null
          slug: string
          sort_order?: number | null
          total_size_bytes?: number | null
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          access_level?: string | null
          collection_type?: string | null
          cover_image_id?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_settings?: Json | null
          description?: string | null
          featured_image_id?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_modified_by?: string | null
          media_count?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          parent_collection_id?: string | null
          slug?: string
          sort_order?: number | null
          total_size_bytes?: number | null
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_collections_cover_image_id_fkey"
            columns: ["cover_image_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collections_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collections_featured_image_id_fkey"
            columns: ["featured_image_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collections_last_modified_by_fkey"
            columns: ["last_modified_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_collections_parent_collection_id_fkey"
            columns: ["parent_collection_id"]
            isOneToOne: false
            referencedRelation: "media_collections"
            referencedColumns: ["id"]
          },
        ]
      }
      media_files: {
        Row: {
          ai_analysis_date: string | null
          ai_analyzed: boolean | null
          ai_content_score: number | null
          ai_description: string | null
          ai_detected_objects: string[] | null
          ai_detected_text: string | null
          ai_generated: boolean | null
          ai_generation_cost_cents: number | null
          ai_generation_prompt: string | null
          ai_metadata: Json | null
          ai_model_used: string | null
          ai_safety_score: number | null
          ai_sentiment_score: number | null
          ai_tags: string[] | null
          alt_text: string | null
          approval_date: string | null
          approved_by: string | null
          approved_for_use: boolean | null
          attribution_required: boolean | null
          audio_bitrate_kbps: number | null
          audio_codec: string | null
          audio_duration_seconds: number | null
          auto_delete_date: string | null
          backup_date: string | null
          backup_status: string | null
          bandwidth_used_mb: number | null
          bitrate_kbps: number | null
          caption: string | null
          category: string
          cdn_url: string | null
          channels: number | null
          checksum_md5: string | null
          checksum_sha256: string | null
          color_space: string | null
          commercial_use_allowed: boolean | null
          compressed_versions: Json | null
          copyright_holder: string | null
          created_at: string | null
          custom_metadata: Json | null
          description: string | null
          document_author: string | null
          document_created_date: string | null
          document_title: string | null
          download_count: number | null
          duration_seconds: number | null
          entity_id: string | null
          entity_type: string | null
          expires_at: string | null
          file_extension: string
          file_path: string
          file_size_bytes: number
          file_type: string
          filename: string
          frame_rate: number | null
          has_avif_version: boolean | null
          has_transparency: boolean | null
          has_webp_version: boolean | null
          height: number | null
          id: string
          is_current_version: boolean | null
          last_accessed: string | null
          license_type: string | null
          media_type: string | null
          mime_type: string
          moderated_at: string | null
          moderated_by: string | null
          moderation_flags: string[] | null
          moderation_status: string | null
          original_filename: string
          page_count: number | null
          previous_version_id: string | null
          processed_at: string | null
          processing_error: string | null
          processing_status: string | null
          public_url: string
          quality_check_notes: string | null
          quality_score: number | null
          resolution_dpi: number | null
          retention_policy: string | null
          sample_rate_hz: number | null
          search_vector: unknown | null
          seo_keywords: string[] | null
          storage_bucket: string | null
          storage_provider: string | null
          storage_region: string | null
          subcategory: string | null
          thumbnails_generated: boolean | null
          title: string | null
          updated_at: string | null
          upload_session_id: string | null
          upload_source: string | null
          uploaded_by: string | null
          usage_rights: string | null
          version_notes: string | null
          version_number: number | null
          video_codec: string | null
          view_count: number | null
          width: number | null
        }
        Insert: {
          ai_analysis_date?: string | null
          ai_analyzed?: boolean | null
          ai_content_score?: number | null
          ai_description?: string | null
          ai_detected_objects?: string[] | null
          ai_detected_text?: string | null
          ai_generated?: boolean | null
          ai_generation_cost_cents?: number | null
          ai_generation_prompt?: string | null
          ai_metadata?: Json | null
          ai_model_used?: string | null
          ai_safety_score?: number | null
          ai_sentiment_score?: number | null
          ai_tags?: string[] | null
          alt_text?: string | null
          approval_date?: string | null
          approved_by?: string | null
          approved_for_use?: boolean | null
          attribution_required?: boolean | null
          audio_bitrate_kbps?: number | null
          audio_codec?: string | null
          audio_duration_seconds?: number | null
          auto_delete_date?: string | null
          backup_date?: string | null
          backup_status?: string | null
          bandwidth_used_mb?: number | null
          bitrate_kbps?: number | null
          caption?: string | null
          category: string
          cdn_url?: string | null
          channels?: number | null
          checksum_md5?: string | null
          checksum_sha256?: string | null
          color_space?: string | null
          commercial_use_allowed?: boolean | null
          compressed_versions?: Json | null
          copyright_holder?: string | null
          created_at?: string | null
          custom_metadata?: Json | null
          description?: string | null
          document_author?: string | null
          document_created_date?: string | null
          document_title?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string | null
          file_extension: string
          file_path: string
          file_size_bytes: number
          file_type: string
          filename: string
          frame_rate?: number | null
          has_avif_version?: boolean | null
          has_transparency?: boolean | null
          has_webp_version?: boolean | null
          height?: number | null
          id?: string
          is_current_version?: boolean | null
          last_accessed?: string | null
          license_type?: string | null
          media_type?: string | null
          mime_type: string
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_flags?: string[] | null
          moderation_status?: string | null
          original_filename: string
          page_count?: number | null
          previous_version_id?: string | null
          processed_at?: string | null
          processing_error?: string | null
          processing_status?: string | null
          public_url: string
          quality_check_notes?: string | null
          quality_score?: number | null
          resolution_dpi?: number | null
          retention_policy?: string | null
          sample_rate_hz?: number | null
          search_vector?: unknown | null
          seo_keywords?: string[] | null
          storage_bucket?: string | null
          storage_provider?: string | null
          storage_region?: string | null
          subcategory?: string | null
          thumbnails_generated?: boolean | null
          title?: string | null
          updated_at?: string | null
          upload_session_id?: string | null
          upload_source?: string | null
          uploaded_by?: string | null
          usage_rights?: string | null
          version_notes?: string | null
          version_number?: number | null
          video_codec?: string | null
          view_count?: number | null
          width?: number | null
        }
        Update: {
          ai_analysis_date?: string | null
          ai_analyzed?: boolean | null
          ai_content_score?: number | null
          ai_description?: string | null
          ai_detected_objects?: string[] | null
          ai_detected_text?: string | null
          ai_generated?: boolean | null
          ai_generation_cost_cents?: number | null
          ai_generation_prompt?: string | null
          ai_metadata?: Json | null
          ai_model_used?: string | null
          ai_safety_score?: number | null
          ai_sentiment_score?: number | null
          ai_tags?: string[] | null
          alt_text?: string | null
          approval_date?: string | null
          approved_by?: string | null
          approved_for_use?: boolean | null
          attribution_required?: boolean | null
          audio_bitrate_kbps?: number | null
          audio_codec?: string | null
          audio_duration_seconds?: number | null
          auto_delete_date?: string | null
          backup_date?: string | null
          backup_status?: string | null
          bandwidth_used_mb?: number | null
          bitrate_kbps?: number | null
          caption?: string | null
          category?: string
          cdn_url?: string | null
          channels?: number | null
          checksum_md5?: string | null
          checksum_sha256?: string | null
          color_space?: string | null
          commercial_use_allowed?: boolean | null
          compressed_versions?: Json | null
          copyright_holder?: string | null
          created_at?: string | null
          custom_metadata?: Json | null
          description?: string | null
          document_author?: string | null
          document_created_date?: string | null
          document_title?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string | null
          file_extension?: string
          file_path?: string
          file_size_bytes?: number
          file_type?: string
          filename?: string
          frame_rate?: number | null
          has_avif_version?: boolean | null
          has_transparency?: boolean | null
          has_webp_version?: boolean | null
          height?: number | null
          id?: string
          is_current_version?: boolean | null
          last_accessed?: string | null
          license_type?: string | null
          media_type?: string | null
          mime_type?: string
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_flags?: string[] | null
          moderation_status?: string | null
          original_filename?: string
          page_count?: number | null
          previous_version_id?: string | null
          processed_at?: string | null
          processing_error?: string | null
          processing_status?: string | null
          public_url?: string
          quality_check_notes?: string | null
          quality_score?: number | null
          resolution_dpi?: number | null
          retention_policy?: string | null
          sample_rate_hz?: number | null
          search_vector?: unknown | null
          seo_keywords?: string[] | null
          storage_bucket?: string | null
          storage_provider?: string | null
          storage_region?: string | null
          subcategory?: string | null
          thumbnails_generated?: boolean | null
          title?: string | null
          updated_at?: string | null
          upload_session_id?: string | null
          upload_source?: string | null
          uploaded_by?: string | null
          usage_rights?: string | null
          version_notes?: string | null
          version_number?: number | null
          video_codec?: string | null
          view_count?: number | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_files_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_files_moderated_by_fkey"
            columns: ["moderated_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_files_previous_version_id_fkey"
            columns: ["previous_version_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "admin_users"
            referencedColumns: ["id"]
          },
        ]
      }
      media_thumbnails: {
        Row: {
          cdn_distributed: boolean | null
          compression_ratio: number | null
          created_at: string | null
          file_path: string
          file_size_bytes: number
          format: string
          generation_method: string | null
          generation_time_ms: number | null
          height: number
          id: string
          media_id: string
          quality_setting: number | null
          size_name: string
          url: string
          width: number
        }
        Insert: {
          cdn_distributed?: boolean | null
          compression_ratio?: number | null
          created_at?: string | null
          file_path: string
          file_size_bytes: number
          format: string
          generation_method?: string | null
          generation_time_ms?: number | null
          height: number
          id?: string
          media_id: string
          quality_setting?: number | null
          size_name: string
          url: string
          width: number
        }
        Update: {
          cdn_distributed?: boolean | null
          compression_ratio?: number | null
          created_at?: string | null
          file_path?: string
          file_size_bytes?: number
          format?: string
          generation_method?: string | null
          generation_time_ms?: number | null
          height?: number
          id?: string
          media_id?: string
          quality_setting?: number | null
          size_name?: string
          url?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "media_thumbnails_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
        ]
      }
      media_usage_analytics: {
        Row: {
          api_access: number | null
          avg_load_time_ms: number | null
          bandwidth_mb: number | null
          cdn_access: number | null
          conversion_impact: number | null
          created_at: string | null
          date: string
          desktop_views: number | null
          direct_access: number | null
          downloads: number | null
          embed_access: number | null
          id: string
          media_id: string
          mobile_views: number | null
          tablet_views: number | null
          top_countries: Json | null
          top_regions: Json | null
          unique_viewers: number | null
          views: number | null
        }
        Insert: {
          api_access?: number | null
          avg_load_time_ms?: number | null
          bandwidth_mb?: number | null
          cdn_access?: number | null
          conversion_impact?: number | null
          created_at?: string | null
          date: string
          desktop_views?: number | null
          direct_access?: number | null
          downloads?: number | null
          embed_access?: number | null
          id?: string
          media_id: string
          mobile_views?: number | null
          tablet_views?: number | null
          top_countries?: Json | null
          top_regions?: Json | null
          unique_viewers?: number | null
          views?: number | null
        }
        Update: {
          api_access?: number | null
          avg_load_time_ms?: number | null
          bandwidth_mb?: number | null
          cdn_access?: number | null
          conversion_impact?: number | null
          created_at?: string | null
          date?: string
          desktop_views?: number | null
          direct_access?: number | null
          downloads?: number | null
          embed_access?: number | null
          id?: string
          media_id?: string
          mobile_views?: number | null
          tablet_views?: number | null
          top_countries?: Json | null
          top_regions?: Json | null
          unique_viewers?: number | null
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_usage_analytics_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_queue: {
        Row: {
          attempts: number | null
          backoff_multiplier: number | null
          batch_id: string | null
          bounced_at: string | null
          channel: string
          clicked_at: string | null
          complained_at: string | null
          content: string
          cost_cents: number | null
          created_at: string | null
          delivered_at: string | null
          error_code: string | null
          error_message: string | null
          group_key: string | null
          html_content: string | null
          id: string
          last_error_at: string | null
          max_attempts: number | null
          notification_type: string
          opened_at: string | null
          priority: number | null
          processed_at: string | null
          provider_message_id: string | null
          provider_name: string | null
          provider_status: string | null
          recipient_email: string | null
          recipient_id: string | null
          recipient_phone: string | null
          recipient_type: string
          related_customer_id: string | null
          related_order_id: string | null
          related_rental_id: string | null
          retry_after: string | null
          scheduled_at: string | null
          send_after: string | null
          send_before: string | null
          status: string | null
          subject: string | null
          template_id: string | null
          tracking_data: Json | null
          updated_at: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          variables: Json | null
        }
        Insert: {
          attempts?: number | null
          backoff_multiplier?: number | null
          batch_id?: string | null
          bounced_at?: string | null
          channel: string
          clicked_at?: string | null
          complained_at?: string | null
          content: string
          cost_cents?: number | null
          created_at?: string | null
          delivered_at?: string | null
          error_code?: string | null
          error_message?: string | null
          group_key?: string | null
          html_content?: string | null
          id?: string
          last_error_at?: string | null
          max_attempts?: number | null
          notification_type: string
          opened_at?: string | null
          priority?: number | null
          processed_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_status?: string | null
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          recipient_type: string
          related_customer_id?: string | null
          related_order_id?: string | null
          related_rental_id?: string | null
          retry_after?: string | null
          scheduled_at?: string | null
          send_after?: string | null
          send_before?: string | null
          status?: string | null
          subject?: string | null
          template_id?: string | null
          tracking_data?: Json | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          variables?: Json | null
        }
        Update: {
          attempts?: number | null
          backoff_multiplier?: number | null
          batch_id?: string | null
          bounced_at?: string | null
          channel?: string
          clicked_at?: string | null
          complained_at?: string | null
          content?: string
          cost_cents?: number | null
          created_at?: string | null
          delivered_at?: string | null
          error_code?: string | null
          error_message?: string | null
          group_key?: string | null
          html_content?: string | null
          id?: string
          last_error_at?: string | null
          max_attempts?: number | null
          notification_type?: string
          opened_at?: string | null
          priority?: number | null
          processed_at?: string | null
          provider_message_id?: string | null
          provider_name?: string | null
          provider_status?: string | null
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          recipient_type?: string
          related_customer_id?: string | null
          related_order_id?: string | null
          related_rental_id?: string | null
          retry_after?: string | null
          scheduled_at?: string | null
          send_after?: string | null
          send_before?: string | null
          status?: string | null
          subject?: string | null
          template_id?: string | null
          tracking_data?: Json | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_queue_related_customer_id_fkey"
            columns: ["related_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_queue_related_order_id_fkey"
            columns: ["related_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_queue_related_rental_id_fkey"
            columns: ["related_rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_queue_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string | null
          custom_options: Json | null
          discount_amount: number | null
          discount_percentage: number | null
          equipment_id: string | null
          exchange_item_id: string | null
          extended_warranty: boolean | null
          id: string
          is_returnable: boolean | null
          item_category: string | null
          item_description: string | null
          item_name: string
          item_sku: string | null
          item_status: string | null
          item_type: string | null
          lot_numbers: string[] | null
          order_id: string
          personalization: string | null
          quantity: number
          rental_daily_rate: number | null
          rental_duration_days: number | null
          rental_end_date: string | null
          rental_start_date: string | null
          return_deadline: string | null
          return_reason: string | null
          serial_numbers: string[] | null
          service_id: string | null
          shipping_method: string | null
          total_price: number
          tracking_number: string | null
          unit_price: number
          warranty_period_months: number | null
          warranty_start_date: string | null
        }
        Insert: {
          created_at?: string | null
          custom_options?: Json | null
          discount_amount?: number | null
          discount_percentage?: number | null
          equipment_id?: string | null
          exchange_item_id?: string | null
          extended_warranty?: boolean | null
          id?: string
          is_returnable?: boolean | null
          item_category?: string | null
          item_description?: string | null
          item_name: string
          item_sku?: string | null
          item_status?: string | null
          item_type?: string | null
          lot_numbers?: string[] | null
          order_id: string
          personalization?: string | null
          quantity: number
          rental_daily_rate?: number | null
          rental_duration_days?: number | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          return_deadline?: string | null
          return_reason?: string | null
          serial_numbers?: string[] | null
          service_id?: string | null
          shipping_method?: string | null
          total_price: number
          tracking_number?: string | null
          unit_price: number
          warranty_period_months?: number | null
          warranty_start_date?: string | null
        }
        Update: {
          created_at?: string | null
          custom_options?: Json | null
          discount_amount?: number | null
          discount_percentage?: number | null
          equipment_id?: string | null
          exchange_item_id?: string | null
          extended_warranty?: boolean | null
          id?: string
          is_returnable?: boolean | null
          item_category?: string | null
          item_description?: string | null
          item_name?: string
          item_sku?: string | null
          item_status?: string | null
          item_type?: string | null
          lot_numbers?: string[] | null
          order_id?: string
          personalization?: string | null
          quantity?: number
          rental_daily_rate?: number | null
          rental_duration_days?: number | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          return_deadline?: string | null
          return_reason?: string | null
          serial_numbers?: string[] | null
          service_id?: string | null
          shipping_method?: string | null
          total_price?: number
          tracking_number?: string | null
          unit_price?: number
          warranty_period_months?: number | null
          warranty_start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_exchange_item_id_fkey"
            columns: ["exchange_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          actual_delivery: string | null
          billing_address: Json | null
          cancelled_at: string | null
          carrier: string | null
          confirmed_at: string | null
          created_at: string | null
          currency: string | null
          customer_id: string | null
          customer_notes: string | null
          delivered_at: string | null
          delivery_instructions: string | null
          delivery_method: string | null
          deposit_paid: number | null
          deposit_required: number | null
          discount_amount: number | null
          estimated_delivery: string | null
          fragile_items: boolean | null
          fulfillment_status: string | null
          guest_email: string | null
          handling_fee: number | null
          id: string
          internal_notes: string | null
          order_notes: string | null
          order_number: string
          order_type: string | null
          payment_status: string | null
          priority_level: number | null
          referrer_url: string | null
          rental_contract_signed: boolean | null
          requires_signature: boolean | null
          rush_order: boolean | null
          sales_channel: string | null
          sales_rep_id: string | null
          shipped_at: string | null
          shipping_address: Json | null
          shipping_amount: number | null
          status: string | null
          subtotal: number
          tax_amount: number | null
          tax_rate: number | null
          total_amount: number
          tracking_numbers: string[] | null
          updated_at: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          actual_delivery?: string | null
          billing_address?: Json | null
          cancelled_at?: string | null
          carrier?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          currency?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          delivered_at?: string | null
          delivery_instructions?: string | null
          delivery_method?: string | null
          deposit_paid?: number | null
          deposit_required?: number | null
          discount_amount?: number | null
          estimated_delivery?: string | null
          fragile_items?: boolean | null
          fulfillment_status?: string | null
          guest_email?: string | null
          handling_fee?: number | null
          id?: string
          internal_notes?: string | null
          order_notes?: string | null
          order_number: string
          order_type?: string | null
          payment_status?: string | null
          priority_level?: number | null
          referrer_url?: string | null
          rental_contract_signed?: boolean | null
          requires_signature?: boolean | null
          rush_order?: boolean | null
          sales_channel?: string | null
          sales_rep_id?: string | null
          shipped_at?: string | null
          shipping_address?: Json | null
          shipping_amount?: number | null
          status?: string | null
          subtotal: number
          tax_amount?: number | null
          tax_rate?: number | null
          total_amount: number
          tracking_numbers?: string[] | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          actual_delivery?: string | null
          billing_address?: Json | null
          cancelled_at?: string | null
          carrier?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          currency?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          delivered_at?: string | null
          delivery_instructions?: string | null
          delivery_method?: string | null
          deposit_paid?: number | null
          deposit_required?: number | null
          discount_amount?: number | null
          estimated_delivery?: string | null
          fragile_items?: boolean | null
          fulfillment_status?: string | null
          guest_email?: string | null
          handling_fee?: number | null
          id?: string
          internal_notes?: string | null
          order_notes?: string | null
          order_number?: string
          order_type?: string | null
          payment_status?: string | null
          priority_level?: number | null
          referrer_url?: string | null
          rental_contract_signed?: boolean | null
          requires_signature?: boolean | null
          rush_order?: boolean | null
          sales_channel?: string | null
          sales_rep_id?: string | null
          shipped_at?: string | null
          shipping_address?: Json | null
          shipping_amount?: number | null
          status?: string | null
          subtotal?: number
          tax_amount?: number | null
          tax_rate?: number | null
          total_amount?: number
          tracking_numbers?: string[] | null
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_attempts: {
        Row: {
          attempt_number: number
          created_at: string | null
          decline_code: string | null
          error_code: string | null
          error_message: string | null
          gateway_response: Json | null
          id: string
          payment_id: string
          processing_time_ms: number | null
          status: string
        }
        Insert: {
          attempt_number: number
          created_at?: string | null
          decline_code?: string | null
          error_code?: string | null
          error_message?: string | null
          gateway_response?: Json | null
          id?: string
          payment_id: string
          processing_time_ms?: number | null
          status: string
        }
        Update: {
          attempt_number?: number
          created_at?: string | null
          decline_code?: string | null
          error_code?: string | null
          error_message?: string | null
          gateway_response?: Json | null
          id?: string
          payment_id?: string
          processing_time_ms?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_attempts_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_methods: {
        Row: {
          bank_account_last_four: string | null
          bank_account_type: string | null
          bank_name: string | null
          bank_routing_number: string | null
          billing_address: Json | null
          card_brand: string | null
          card_exp_month: number | null
          card_exp_year: number | null
          card_fingerprint: string | null
          card_last_four: string | null
          created_at: string | null
          customer_id: string
          deactivated_at: string | null
          deactivation_reason: string | null
          id: string
          is_active: boolean | null
          is_default: boolean | null
          last_used: string | null
          nickname: string | null
          stripe_payment_method_id: string
          type: string
          updated_at: string | null
          usage_count: number | null
          wallet_type: string | null
        }
        Insert: {
          bank_account_last_four?: string | null
          bank_account_type?: string | null
          bank_name?: string | null
          bank_routing_number?: string | null
          billing_address?: Json | null
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_fingerprint?: string | null
          card_last_four?: string | null
          created_at?: string | null
          customer_id: string
          deactivated_at?: string | null
          deactivation_reason?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          last_used?: string | null
          nickname?: string | null
          stripe_payment_method_id: string
          type: string
          updated_at?: string | null
          usage_count?: number | null
          wallet_type?: string | null
        }
        Update: {
          bank_account_last_four?: string | null
          bank_account_type?: string | null
          bank_name?: string | null
          bank_routing_number?: string | null
          billing_address?: Json | null
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_fingerprint?: string | null
          card_last_four?: string | null
          created_at?: string | null
          customer_id?: string
          deactivated_at?: string | null
          deactivation_reason?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          last_used?: string | null
          nickname?: string | null
          stripe_payment_method_id?: string
          type?: string
          updated_at?: string | null
          usage_count?: number | null
          wallet_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_methods_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          application_fee: number | null
          authorized_at: string | null
          captured_at: string | null
          chargeback_reason: string | null
          chargeback_status: string | null
          created_at: string | null
          currency: string | null
          customer_id: string | null
          dispute_id: string | null
          failed_at: string | null
          failure_code: string | null
          failure_reason: string | null
          id: string
          invoice_id: string | null
          manually_processed: boolean | null
          metadata: Json | null
          order_id: string | null
          payment_method: string
          payment_method_details: Json | null
          payment_method_id: string | null
          payment_type: string | null
          processed_at: string | null
          processed_by: string | null
          processing_fee: number | null
          processing_notes: string | null
          receipt_url: string | null
          refund_reason: string | null
          refunded_amount: number | null
          refunded_at: string | null
          risk_level: string | null
          risk_score: number | null
          status: string | null
          stripe_charge_id: string | null
          stripe_customer_id: string | null
          stripe_fee: number | null
          stripe_payment_intent_id: string | null
          updated_at: string | null
          webhook_events: Json | null
        }
        Insert: {
          amount: number
          application_fee?: number | null
          authorized_at?: string | null
          captured_at?: string | null
          chargeback_reason?: string | null
          chargeback_status?: string | null
          created_at?: string | null
          currency?: string | null
          customer_id?: string | null
          dispute_id?: string | null
          failed_at?: string | null
          failure_code?: string | null
          failure_reason?: string | null
          id?: string
          invoice_id?: string | null
          manually_processed?: boolean | null
          metadata?: Json | null
          order_id?: string | null
          payment_method: string
          payment_method_details?: Json | null
          payment_method_id?: string | null
          payment_type?: string | null
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number | null
          processing_notes?: string | null
          receipt_url?: string | null
          refund_reason?: string | null
          refunded_amount?: number | null
          refunded_at?: string | null
          risk_level?: string | null
          risk_score?: number | null
          status?: string | null
          stripe_charge_id?: string | null
          stripe_customer_id?: string | null
          stripe_fee?: number | null
          stripe_payment_intent_id?: string | null
          updated_at?: string | null
          webhook_events?: Json | null
        }
        Update: {
          amount?: number
          application_fee?: number | null
          authorized_at?: string | null
          captured_at?: string | null
          chargeback_reason?: string | null
          chargeback_status?: string | null
          created_at?: string | null
          currency?: string | null
          customer_id?: string | null
          dispute_id?: string | null
          failed_at?: string | null
          failure_code?: string | null
          failure_reason?: string | null
          id?: string
          invoice_id?: string | null
          manually_processed?: boolean | null
          metadata?: Json | null
          order_id?: string | null
          payment_method?: string
          payment_method_details?: Json | null
          payment_method_id?: string | null
          payment_type?: string | null
          processed_at?: string | null
          processed_by?: string | null
          processing_fee?: number | null
          processing_notes?: string | null
          receipt_url?: string | null
          refund_reason?: string | null
          refunded_amount?: number | null
          refunded_at?: string | null
          risk_level?: string | null
          risk_score?: number | null
          status?: string | null
          stripe_charge_id?: string | null
          stripe_customer_id?: string | null
          stripe_fee?: number | null
          stripe_payment_intent_id?: string | null
          updated_at?: string | null
          webhook_events?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_payment_method_id_fkey"
            columns: ["payment_method_id"]
            isOneToOne: false
            referencedRelation: "payment_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio_projects: {
        Row: {
          ai_content_score: number | null
          ai_generated_description: string | null
          ai_generated_keywords: string[] | null
          awards_received: string[] | null
          before_after_images: Json | null
          best_practices: string[] | null
          budget_max: number | null
          budget_min: number | null
          budget_range: string | null
          case_study_potential: boolean | null
          challenges_overcome: string[] | null
          client_company: string | null
          client_contact_info: Json | null
          client_feedback: string | null
          client_industry: string | null
          client_name: string | null
          client_rating: number | null
          client_satisfaction_score: number | null
          client_website: string | null
          complexity_level: string | null
          content_reviewed: boolean | null
          conversion_impact: number | null
          created_at: string | null
          crew_size: number | null
          custom_solutions: string[] | null
          description: string | null
          display_priority: number | null
          drone_footage_urls: string[] | null
          equipment_used: string[] | null
          event_date: string | null
          event_duration_hours: number | null
          external_partners: string[] | null
          featured: boolean | null
          featured_image_url: string | null
          featured_order: number | null
          featured_until: string | null
          final_cost: number | null
          follow_up_projects: string[] | null
          has_testimonial: boolean | null
          id: string
          image_urls: string[] | null
          indoor_outdoor: string | null
          industry_recognition: string[] | null
          innovative_solutions: string[] | null
          inquiry_count: number | null
          is_public: boolean | null
          lessons_learned: string[] | null
          marketing_approved: boolean | null
          meta_description: string | null
          meta_title: string | null
          panoramic_images: string[] | null
          power_requirements: string | null
          press_coverage: string[] | null
          profit_margin: number | null
          project_category: string | null
          project_duration_days: number | null
          project_end_date: string | null
          project_manager_id: string | null
          project_notes: string | null
          project_size: string | null
          project_start_date: string | null
          project_success_rating: number | null
          project_type: string | null
          public_testimonial_id: string | null
          quality_score: number | null
          referrals_generated: number | null
          repeat_client: boolean | null
          requires_nda: boolean | null
          review_date: string | null
          reviewed_by: string | null
          search_vector: unknown | null
          seo_keywords: string[] | null
          seo_optimized: boolean | null
          services_provided: string[] | null
          services_used: string[] | null
          setup_efficiency_score: number | null
          setup_time_hours: number | null
          short_description: string | null
          slug: string
          social_media_shared: boolean | null
          sort_order: number | null
          special_considerations: string[] | null
          status: string | null
          structured_data: Json | null
          team_members: string[] | null
          team_performance_score: number | null
          technical_documentation: string | null
          technical_execution_score: number | null
          technical_requirements: Json | null
          testimonial_approved: boolean | null
          testimonial_featured: boolean | null
          time_lapse_urls: string[] | null
          title: string
          updated_at: string | null
          upsell_opportunities: string[] | null
          venue_address: Json | null
          venue_capacity: number | null
          venue_name: string | null
          venue_type: string | null
          video_urls: string[] | null
          view_count: number | null
          virtual_tour_url: string | null
          vr_experience_url: string | null
        }
        Insert: {
          ai_content_score?: number | null
          ai_generated_description?: string | null
          ai_generated_keywords?: string[] | null
          awards_received?: string[] | null
          before_after_images?: Json | null
          best_practices?: string[] | null
          budget_max?: number | null
          budget_min?: number | null
          budget_range?: string | null
          case_study_potential?: boolean | null
          challenges_overcome?: string[] | null
          client_company?: string | null
          client_contact_info?: Json | null
          client_feedback?: string | null
          client_industry?: string | null
          client_name?: string | null
          client_rating?: number | null
          client_satisfaction_score?: number | null
          client_website?: string | null
          complexity_level?: string | null
          content_reviewed?: boolean | null
          conversion_impact?: number | null
          created_at?: string | null
          crew_size?: number | null
          custom_solutions?: string[] | null
          description?: string | null
          display_priority?: number | null
          drone_footage_urls?: string[] | null
          equipment_used?: string[] | null
          event_date?: string | null
          event_duration_hours?: number | null
          external_partners?: string[] | null
          featured?: boolean | null
          featured_image_url?: string | null
          featured_order?: number | null
          featured_until?: string | null
          final_cost?: number | null
          follow_up_projects?: string[] | null
          has_testimonial?: boolean | null
          id?: string
          image_urls?: string[] | null
          indoor_outdoor?: string | null
          industry_recognition?: string[] | null
          innovative_solutions?: string[] | null
          inquiry_count?: number | null
          is_public?: boolean | null
          lessons_learned?: string[] | null
          marketing_approved?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          panoramic_images?: string[] | null
          power_requirements?: string | null
          press_coverage?: string[] | null
          profit_margin?: number | null
          project_category?: string | null
          project_duration_days?: number | null
          project_end_date?: string | null
          project_manager_id?: string | null
          project_notes?: string | null
          project_size?: string | null
          project_start_date?: string | null
          project_success_rating?: number | null
          project_type?: string | null
          public_testimonial_id?: string | null
          quality_score?: number | null
          referrals_generated?: number | null
          repeat_client?: boolean | null
          requires_nda?: boolean | null
          review_date?: string | null
          reviewed_by?: string | null
          search_vector?: unknown | null
          seo_keywords?: string[] | null
          seo_optimized?: boolean | null
          services_provided?: string[] | null
          services_used?: string[] | null
          setup_efficiency_score?: number | null
          setup_time_hours?: number | null
          short_description?: string | null
          slug: string
          social_media_shared?: boolean | null
          sort_order?: number | null
          special_considerations?: string[] | null
          status?: string | null
          structured_data?: Json | null
          team_members?: string[] | null
          team_performance_score?: number | null
          technical_documentation?: string | null
          technical_execution_score?: number | null
          technical_requirements?: Json | null
          testimonial_approved?: boolean | null
          testimonial_featured?: boolean | null
          time_lapse_urls?: string[] | null
          title: string
          updated_at?: string | null
          upsell_opportunities?: string[] | null
          venue_address?: Json | null
          venue_capacity?: number | null
          venue_name?: string | null
          venue_type?: string | null
          video_urls?: string[] | null
          view_count?: number | null
          virtual_tour_url?: string | null
          vr_experience_url?: string | null
        }
        Update: {
          ai_content_score?: number | null
          ai_generated_description?: string | null
          ai_generated_keywords?: string[] | null
          awards_received?: string[] | null
          before_after_images?: Json | null
          best_practices?: string[] | null
          budget_max?: number | null
          budget_min?: number | null
          budget_range?: string | null
          case_study_potential?: boolean | null
          challenges_overcome?: string[] | null
          client_company?: string | null
          client_contact_info?: Json | null
          client_feedback?: string | null
          client_industry?: string | null
          client_name?: string | null
          client_rating?: number | null
          client_satisfaction_score?: number | null
          client_website?: string | null
          complexity_level?: string | null
          content_reviewed?: boolean | null
          conversion_impact?: number | null
          created_at?: string | null
          crew_size?: number | null
          custom_solutions?: string[] | null
          description?: string | null
          display_priority?: number | null
          drone_footage_urls?: string[] | null
          equipment_used?: string[] | null
          event_date?: string | null
          event_duration_hours?: number | null
          external_partners?: string[] | null
          featured?: boolean | null
          featured_image_url?: string | null
          featured_order?: number | null
          featured_until?: string | null
          final_cost?: number | null
          follow_up_projects?: string[] | null
          has_testimonial?: boolean | null
          id?: string
          image_urls?: string[] | null
          indoor_outdoor?: string | null
          industry_recognition?: string[] | null
          innovative_solutions?: string[] | null
          inquiry_count?: number | null
          is_public?: boolean | null
          lessons_learned?: string[] | null
          marketing_approved?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          panoramic_images?: string[] | null
          power_requirements?: string | null
          press_coverage?: string[] | null
          profit_margin?: number | null
          project_category?: string | null
          project_duration_days?: number | null
          project_end_date?: string | null
          project_manager_id?: string | null
          project_notes?: string | null
          project_size?: string | null
          project_start_date?: string | null
          project_success_rating?: number | null
          project_type?: string | null
          public_testimonial_id?: string | null
          quality_score?: number | null
          referrals_generated?: number | null
          repeat_client?: boolean | null
          requires_nda?: boolean | null
          review_date?: string | null
          reviewed_by?: string | null
          search_vector?: unknown | null
          seo_keywords?: string[] | null
          seo_optimized?: boolean | null
          services_provided?: string[] | null
          services_used?: string[] | null
          setup_efficiency_score?: number | null
          setup_time_hours?: number | null
          short_description?: string | null
          slug?: string
          social_media_shared?: boolean | null
          sort_order?: number | null
          special_considerations?: string[] | null
          status?: string | null
          structured_data?: Json | null
          team_members?: string[] | null
          team_performance_score?: number | null
          technical_documentation?: string | null
          technical_execution_score?: number | null
          technical_requirements?: Json | null
          testimonial_approved?: boolean | null
          testimonial_featured?: boolean | null
          time_lapse_urls?: string[] | null
          title?: string
          updated_at?: string | null
          upsell_opportunities?: string[] | null
          venue_address?: Json | null
          venue_capacity?: number | null
          venue_name?: string | null
          venue_type?: string | null
          video_urls?: string[] | null
          view_count?: number | null
          virtual_tour_url?: string | null
          vr_experience_url?: string | null
        }
        Relationships: []
      }
      product_attributes: {
        Row: {
          allowed_values: string[] | null
          attribute_type: string
          category_id: string | null
          created_at: string | null
          description: string | null
          display_name: string
          display_order: number | null
          id: string
          is_active: boolean | null
          is_filterable: boolean | null
          is_required: boolean | null
          is_searchable: boolean | null
          max_value: number | null
          min_value: number | null
          name: string
          show_in_listing: boolean | null
          slug: string
          unit: string | null
          validation_pattern: string | null
        }
        Insert: {
          allowed_values?: string[] | null
          attribute_type: string
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          display_name: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          is_filterable?: boolean | null
          is_required?: boolean | null
          is_searchable?: boolean | null
          max_value?: number | null
          min_value?: number | null
          name: string
          show_in_listing?: boolean | null
          slug: string
          unit?: string | null
          validation_pattern?: string | null
        }
        Update: {
          allowed_values?: string[] | null
          attribute_type?: string
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          display_name?: string
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          is_filterable?: boolean | null
          is_required?: boolean | null
          is_searchable?: boolean | null
          max_value?: number | null
          min_value?: number | null
          name?: string
          show_in_listing?: boolean | null
          slug?: string
          unit?: string | null
          validation_pattern?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_attributes_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "equipment_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      project_media: {
        Row: {
          ai_analyzed: boolean | null
          ai_content_moderation: Json | null
          ai_description: string | null
          ai_quality_score: number | null
          ai_tags: string[] | null
          alt_text: string | null
          approval_date: string | null
          approved_by: string | null
          approved_for_marketing: boolean | null
          approved_for_portfolio: boolean | null
          aspect_ratio: string | null
          camera_settings: Json | null
          caption: string | null
          copyright_holder: string | null
          created_at: string | null
          description: string | null
          download_count: number | null
          duration_seconds: number | null
          equipment_featured: string[] | null
          file_path: string
          file_size_bytes: number
          file_type: string
          filename: string
          frame_rate: number | null
          height: number | null
          id: string
          is_primary: boolean | null
          license_type: string | null
          location_data: Json | null
          media_category: string | null
          media_type: string
          mime_type: string
          optimized_versions: Json | null
          original_filename: string | null
          photographer_credit: string | null
          processing_status: string | null
          project_id: string
          public_url: string
          quality_score: number | null
          resolution: string | null
          seo_keywords: string[] | null
          social_shares: number | null
          structured_data: Json | null
          team_members_featured: string[] | null
          thumbnails_generated: boolean | null
          title: string | null
          usage_rights: string | null
          view_count: number | null
          width: number | null
        }
        Insert: {
          ai_analyzed?: boolean | null
          ai_content_moderation?: Json | null
          ai_description?: string | null
          ai_quality_score?: number | null
          ai_tags?: string[] | null
          alt_text?: string | null
          approval_date?: string | null
          approved_by?: string | null
          approved_for_marketing?: boolean | null
          approved_for_portfolio?: boolean | null
          aspect_ratio?: string | null
          camera_settings?: Json | null
          caption?: string | null
          copyright_holder?: string | null
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          equipment_featured?: string[] | null
          file_path: string
          file_size_bytes: number
          file_type: string
          filename: string
          frame_rate?: number | null
          height?: number | null
          id?: string
          is_primary?: boolean | null
          license_type?: string | null
          location_data?: Json | null
          media_category?: string | null
          media_type: string
          mime_type: string
          optimized_versions?: Json | null
          original_filename?: string | null
          photographer_credit?: string | null
          processing_status?: string | null
          project_id: string
          public_url: string
          quality_score?: number | null
          resolution?: string | null
          seo_keywords?: string[] | null
          social_shares?: number | null
          structured_data?: Json | null
          team_members_featured?: string[] | null
          thumbnails_generated?: boolean | null
          title?: string | null
          usage_rights?: string | null
          view_count?: number | null
          width?: number | null
        }
        Update: {
          ai_analyzed?: boolean | null
          ai_content_moderation?: Json | null
          ai_description?: string | null
          ai_quality_score?: number | null
          ai_tags?: string[] | null
          alt_text?: string | null
          approval_date?: string | null
          approved_by?: string | null
          approved_for_marketing?: boolean | null
          approved_for_portfolio?: boolean | null
          aspect_ratio?: string | null
          camera_settings?: Json | null
          caption?: string | null
          copyright_holder?: string | null
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          duration_seconds?: number | null
          equipment_featured?: string[] | null
          file_path?: string
          file_size_bytes?: number
          file_type?: string
          filename?: string
          frame_rate?: number | null
          height?: number | null
          id?: string
          is_primary?: boolean | null
          license_type?: string | null
          location_data?: Json | null
          media_category?: string | null
          media_type?: string
          mime_type?: string
          optimized_versions?: Json | null
          original_filename?: string | null
          photographer_credit?: string | null
          processing_status?: string | null
          project_id?: string
          public_url?: string
          quality_score?: number | null
          resolution?: string | null
          seo_keywords?: string[] | null
          social_shares?: number | null
          structured_data?: Json | null
          team_members_featured?: string[] | null
          thumbnails_generated?: boolean | null
          title?: string | null
          usage_rights?: string | null
          view_count?: number | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_media_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portfolio_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_timeline: {
        Row: {
          actual_date: string | null
          completion_percentage: number | null
          created_at: string | null
          deliverable_urls: string[] | null
          deliverables: string[] | null
          duration_hours: number | null
          efficiency_rating: number | null
          equipment_required: string[] | null
          id: string
          milestone_description: string | null
          milestone_name: string
          milestone_type: string | null
          notes: string | null
          planned_date: string | null
          project_id: string
          quality_rating: number | null
          responsible_team_member: string | null
          status: string | null
          team_members_involved: string[] | null
        }
        Insert: {
          actual_date?: string | null
          completion_percentage?: number | null
          created_at?: string | null
          deliverable_urls?: string[] | null
          deliverables?: string[] | null
          duration_hours?: number | null
          efficiency_rating?: number | null
          equipment_required?: string[] | null
          id?: string
          milestone_description?: string | null
          milestone_name: string
          milestone_type?: string | null
          notes?: string | null
          planned_date?: string | null
          project_id: string
          quality_rating?: number | null
          responsible_team_member?: string | null
          status?: string | null
          team_members_involved?: string[] | null
        }
        Update: {
          actual_date?: string | null
          completion_percentage?: number | null
          created_at?: string | null
          deliverable_urls?: string[] | null
          deliverables?: string[] | null
          duration_hours?: number | null
          efficiency_rating?: number | null
          equipment_required?: string[] | null
          id?: string
          milestone_description?: string | null
          milestone_name?: string
          milestone_type?: string | null
          notes?: string | null
          planned_date?: string | null
          project_id?: string
          quality_rating?: number | null
          responsible_team_member?: string | null
          status?: string | null
          team_members_involved?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "project_timeline_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portfolio_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_availability: {
        Row: {
          available_quantity: number
          created_at: string | null
          end_date: string
          equipment_id: string
          id: string
          is_active: boolean | null
          maintenance_quantity: number | null
          notes: string | null
          rate_reason: string | null
          reserved_quantity: number | null
          special_rate: number | null
          start_date: string
          total_quantity: number
          updated_at: string | null
        }
        Insert: {
          available_quantity?: number
          created_at?: string | null
          end_date: string
          equipment_id: string
          id?: string
          is_active?: boolean | null
          maintenance_quantity?: number | null
          notes?: string | null
          rate_reason?: string | null
          reserved_quantity?: number | null
          special_rate?: number | null
          start_date: string
          total_quantity?: number
          updated_at?: string | null
        }
        Update: {
          available_quantity?: number
          created_at?: string | null
          end_date?: string
          equipment_id?: string
          id?: string
          is_active?: boolean | null
          maintenance_quantity?: number | null
          notes?: string | null
          rate_reason?: string | null
          reserved_quantity?: number | null
          special_rate?: number | null
          start_date?: string
          total_quantity?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      rental_extensions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          extension_cost: number
          extension_days: number
          id: string
          new_end_date: string
          original_end_date: string
          payment_id: string | null
          payment_required: number
          rejection_reason: string | null
          rental_id: string
          requested_by: string | null
          status: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          extension_cost: number
          extension_days: number
          id?: string
          new_end_date: string
          original_end_date: string
          payment_id?: string | null
          payment_required: number
          rejection_reason?: string | null
          rental_id: string
          requested_by?: string | null
          status?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          extension_cost?: number
          extension_days?: number
          id?: string
          new_end_date?: string
          original_end_date?: string
          payment_id?: string | null
          payment_required?: number
          rejection_reason?: string | null
          rental_id?: string
          requested_by?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rental_extensions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rental_extensions_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rental_extensions_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_items: {
        Row: {
          accessories_included: Json | null
          accessories_returned: Json | null
          asset_tag: string | null
          barcode: string | null
          cleaning_completed_date: string | null
          cleaning_required: boolean | null
          condition_in: string | null
          condition_in_notes: string | null
          condition_out: string | null
          condition_out_notes: string | null
          created_at: string | null
          daily_rate: number
          damage_assessment: Json | null
          damage_photos: string[] | null
          damage_repair_cost: number | null
          damage_reported: boolean | null
          equipment_id: string | null
          id: string
          insurance_claim_filed: boolean | null
          insurance_claim_number: string | null
          insured_value: number | null
          item_model: string | null
          item_name: string
          item_sku: string | null
          item_status: string | null
          last_calibration_date: string | null
          maintenance_completed_date: string | null
          maintenance_required: boolean | null
          missing_accessories: string[] | null
          monthly_rate: number | null
          next_maintenance_date: string | null
          post_rental_inspection_by: string | null
          post_rental_inspection_date: string | null
          post_rental_inspection_notes: string | null
          pre_rental_inspection_by: string | null
          pre_rental_inspection_date: string | null
          pre_rental_inspection_notes: string | null
          quantity_allocated: number | null
          quantity_damaged: number | null
          quantity_delivered: number | null
          quantity_missing: number | null
          quantity_requested: number
          quantity_returned: number | null
          rental_id: string
          replacement_cost: number | null
          rfid_tag: string | null
          serial_number: string | null
          total_item_cost: number
          updated_at: string | null
          usage_hours: number | null
          usage_meter_in: number | null
          usage_meter_out: number | null
          weekly_rate: number | null
        }
        Insert: {
          accessories_included?: Json | null
          accessories_returned?: Json | null
          asset_tag?: string | null
          barcode?: string | null
          cleaning_completed_date?: string | null
          cleaning_required?: boolean | null
          condition_in?: string | null
          condition_in_notes?: string | null
          condition_out?: string | null
          condition_out_notes?: string | null
          created_at?: string | null
          daily_rate: number
          damage_assessment?: Json | null
          damage_photos?: string[] | null
          damage_repair_cost?: number | null
          damage_reported?: boolean | null
          equipment_id?: string | null
          id?: string
          insurance_claim_filed?: boolean | null
          insurance_claim_number?: string | null
          insured_value?: number | null
          item_model?: string | null
          item_name: string
          item_sku?: string | null
          item_status?: string | null
          last_calibration_date?: string | null
          maintenance_completed_date?: string | null
          maintenance_required?: boolean | null
          missing_accessories?: string[] | null
          monthly_rate?: number | null
          next_maintenance_date?: string | null
          post_rental_inspection_by?: string | null
          post_rental_inspection_date?: string | null
          post_rental_inspection_notes?: string | null
          pre_rental_inspection_by?: string | null
          pre_rental_inspection_date?: string | null
          pre_rental_inspection_notes?: string | null
          quantity_allocated?: number | null
          quantity_damaged?: number | null
          quantity_delivered?: number | null
          quantity_missing?: number | null
          quantity_requested: number
          quantity_returned?: number | null
          rental_id: string
          replacement_cost?: number | null
          rfid_tag?: string | null
          serial_number?: string | null
          total_item_cost: number
          updated_at?: string | null
          usage_hours?: number | null
          usage_meter_in?: number | null
          usage_meter_out?: number | null
          weekly_rate?: number | null
        }
        Update: {
          accessories_included?: Json | null
          accessories_returned?: Json | null
          asset_tag?: string | null
          barcode?: string | null
          cleaning_completed_date?: string | null
          cleaning_required?: boolean | null
          condition_in?: string | null
          condition_in_notes?: string | null
          condition_out?: string | null
          condition_out_notes?: string | null
          created_at?: string | null
          daily_rate?: number
          damage_assessment?: Json | null
          damage_photos?: string[] | null
          damage_repair_cost?: number | null
          damage_reported?: boolean | null
          equipment_id?: string | null
          id?: string
          insurance_claim_filed?: boolean | null
          insurance_claim_number?: string | null
          insured_value?: number | null
          item_model?: string | null
          item_name?: string
          item_sku?: string | null
          item_status?: string | null
          last_calibration_date?: string | null
          maintenance_completed_date?: string | null
          maintenance_required?: boolean | null
          missing_accessories?: string[] | null
          monthly_rate?: number | null
          next_maintenance_date?: string | null
          post_rental_inspection_by?: string | null
          post_rental_inspection_date?: string | null
          post_rental_inspection_notes?: string | null
          pre_rental_inspection_by?: string | null
          pre_rental_inspection_date?: string | null
          pre_rental_inspection_notes?: string | null
          quantity_allocated?: number | null
          quantity_damaged?: number | null
          quantity_delivered?: number | null
          quantity_missing?: number | null
          quantity_requested?: number
          quantity_returned?: number | null
          rental_id?: string
          replacement_cost?: number | null
          rfid_tag?: string | null
          serial_number?: string | null
          total_item_cost?: number
          updated_at?: string | null
          usage_hours?: number | null
          usage_meter_in?: number | null
          usage_meter_out?: number | null
          weekly_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rental_items_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_late_returns: {
        Row: {
          actual_return_date: string | null
          contact_method: string | null
          created_at: string | null
          customer_contacted: boolean | null
          daily_late_fee: number
          days_late: number
          due_date: string
          grace_period_days: number | null
          id: string
          late_fee_waived: boolean | null
          notice_sent: boolean | null
          notice_sent_date: string | null
          payment_id: string | null
          rental_id: string
          total_late_fee: number
          waived_at: string | null
          waived_by: string | null
          waiver_reason: string | null
        }
        Insert: {
          actual_return_date?: string | null
          contact_method?: string | null
          created_at?: string | null
          customer_contacted?: boolean | null
          daily_late_fee: number
          days_late: number
          due_date: string
          grace_period_days?: number | null
          id?: string
          late_fee_waived?: boolean | null
          notice_sent?: boolean | null
          notice_sent_date?: string | null
          payment_id?: string | null
          rental_id: string
          total_late_fee: number
          waived_at?: string | null
          waived_by?: string | null
          waiver_reason?: string | null
        }
        Update: {
          actual_return_date?: string | null
          contact_method?: string | null
          created_at?: string | null
          customer_contacted?: boolean | null
          daily_late_fee?: number
          days_late?: number
          due_date?: string
          grace_period_days?: number | null
          id?: string
          late_fee_waived?: boolean | null
          notice_sent?: boolean | null
          notice_sent_date?: string | null
          payment_id?: string | null
          rental_id?: string
          total_late_fee?: number
          waived_at?: string | null
          waived_by?: string | null
          waiver_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rental_late_returns_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rental_late_returns_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_maintenance_schedules: {
        Row: {
          created_at: string | null
          equipment_id: string
          frequency_days: number
          id: string
          is_active: boolean | null
          last_maintenance_date: string | null
          maintenance_type: string
          maintenance_window_hours: number | null
          next_maintenance_date: string
          rental_count_trigger: number | null
          updated_at: string | null
          usage_hours_trigger: number | null
        }
        Insert: {
          created_at?: string | null
          equipment_id: string
          frequency_days: number
          id?: string
          is_active?: boolean | null
          last_maintenance_date?: string | null
          maintenance_type: string
          maintenance_window_hours?: number | null
          next_maintenance_date: string
          rental_count_trigger?: number | null
          updated_at?: string | null
          usage_hours_trigger?: number | null
        }
        Update: {
          created_at?: string | null
          equipment_id?: string
          frequency_days?: number
          id?: string
          is_active?: boolean | null
          last_maintenance_date?: string | null
          maintenance_type?: string
          maintenance_window_hours?: number | null
          next_maintenance_date?: string
          rental_count_trigger?: number | null
          updated_at?: string | null
          usage_hours_trigger?: number | null
        }
        Relationships: []
      }
      rentals: {
        Row: {
          actual_pickup_date: string | null
          actual_return_date: string | null
          additional_insurance_required: boolean | null
          assigned_tech_id: string | null
          auto_extension_enabled: boolean | null
          booking_source: string | null
          cancellation_fee: number | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          cleaning_fees: number | null
          cleaning_required: boolean | null
          contract_signed: boolean | null
          contract_signed_date: string | null
          contract_url: string | null
          created_at: string | null
          customer_id: string | null
          customer_notes: string | null
          damage_fees: number | null
          delivery_driver_id: string | null
          delivery_fee: number | null
          delivery_method: string | null
          delivery_window_end: string | null
          delivery_window_start: string | null
          deposit_amount: number | null
          deposit_paid: boolean | null
          deposit_payment_id: string | null
          deposit_return_amount: number | null
          deposit_return_date: string | null
          deposit_return_reason: string | null
          deposit_returned: boolean | null
          extension_count: number | null
          extension_end_date: string | null
          extension_fees: number | null
          id: string
          internal_notes: string | null
          late_fees: number | null
          liability_waiver_signed: boolean | null
          maintenance_required: boolean | null
          max_extensions: number | null
          order_id: string | null
          pickup_address: Json | null
          pickup_fee: number | null
          pickup_window_end: string | null
          pickup_window_start: string | null
          post_rental_inspection: boolean | null
          pre_rental_inspection: boolean | null
          referral_source: string | null
          rental_end_date: string
          rental_number: string
          rental_start_date: string
          rental_type: string | null
          return_address: Json | null
          risk_level: string | null
          security_deposit_required: boolean | null
          setup_instructions: string | null
          special_instructions: string | null
          status: string | null
          subtotal: number
          tax_amount: number | null
          total_rental_cost: number
          updated_at: string | null
        }
        Insert: {
          actual_pickup_date?: string | null
          actual_return_date?: string | null
          additional_insurance_required?: boolean | null
          assigned_tech_id?: string | null
          auto_extension_enabled?: boolean | null
          booking_source?: string | null
          cancellation_fee?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          cleaning_fees?: number | null
          cleaning_required?: boolean | null
          contract_signed?: boolean | null
          contract_signed_date?: string | null
          contract_url?: string | null
          created_at?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          damage_fees?: number | null
          delivery_driver_id?: string | null
          delivery_fee?: number | null
          delivery_method?: string | null
          delivery_window_end?: string | null
          delivery_window_start?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          deposit_payment_id?: string | null
          deposit_return_amount?: number | null
          deposit_return_date?: string | null
          deposit_return_reason?: string | null
          deposit_returned?: boolean | null
          extension_count?: number | null
          extension_end_date?: string | null
          extension_fees?: number | null
          id?: string
          internal_notes?: string | null
          late_fees?: number | null
          liability_waiver_signed?: boolean | null
          maintenance_required?: boolean | null
          max_extensions?: number | null
          order_id?: string | null
          pickup_address?: Json | null
          pickup_fee?: number | null
          pickup_window_end?: string | null
          pickup_window_start?: string | null
          post_rental_inspection?: boolean | null
          pre_rental_inspection?: boolean | null
          referral_source?: string | null
          rental_end_date: string
          rental_number: string
          rental_start_date: string
          rental_type?: string | null
          return_address?: Json | null
          risk_level?: string | null
          security_deposit_required?: boolean | null
          setup_instructions?: string | null
          special_instructions?: string | null
          status?: string | null
          subtotal: number
          tax_amount?: number | null
          total_rental_cost: number
          updated_at?: string | null
        }
        Update: {
          actual_pickup_date?: string | null
          actual_return_date?: string | null
          additional_insurance_required?: boolean | null
          assigned_tech_id?: string | null
          auto_extension_enabled?: boolean | null
          booking_source?: string | null
          cancellation_fee?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          cleaning_fees?: number | null
          cleaning_required?: boolean | null
          contract_signed?: boolean | null
          contract_signed_date?: string | null
          contract_url?: string | null
          created_at?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          damage_fees?: number | null
          delivery_driver_id?: string | null
          delivery_fee?: number | null
          delivery_method?: string | null
          delivery_window_end?: string | null
          delivery_window_start?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          deposit_payment_id?: string | null
          deposit_return_amount?: number | null
          deposit_return_date?: string | null
          deposit_return_reason?: string | null
          deposit_returned?: boolean | null
          extension_count?: number | null
          extension_end_date?: string | null
          extension_fees?: number | null
          id?: string
          internal_notes?: string | null
          late_fees?: number | null
          liability_waiver_signed?: boolean | null
          maintenance_required?: boolean | null
          max_extensions?: number | null
          order_id?: string | null
          pickup_address?: Json | null
          pickup_fee?: number | null
          pickup_window_end?: string | null
          pickup_window_start?: string | null
          post_rental_inspection?: boolean | null
          pre_rental_inspection?: boolean | null
          referral_source?: string | null
          rental_end_date?: string
          rental_number?: string
          rental_start_date?: string
          rental_type?: string | null
          return_address?: Json | null
          risk_level?: string | null
          security_deposit_required?: boolean | null
          setup_instructions?: string | null
          special_instructions?: string | null
          status?: string | null
          subtotal?: number
          tax_amount?: number | null
          total_rental_cost?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rentals_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rentals_deposit_payment_id_fkey"
            columns: ["deposit_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rentals_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      seo_audits: {
        Row: {
          accessibility_score: number | null
          ai_audit_performed: boolean | null
          audit_date: string
          audit_notes: string | null
          audit_type: string
          audited_url: string | null
          authority_score: number | null
          automation_opportunities: string[] | null
          broken_links: number | null
          content_score: number | null
          core_web_vitals: Json | null
          crawl_errors: number | null
          created_at: string | null
          critical_issues: Json | null
          duplicate_content_issues: number | null
          id: string
          improvement_suggestions: Json | null
          issues_resolved: number | null
          llmo_recommendations: Json | null
          long_term_strategy: Json | null
          missing_meta_descriptions: number | null
          missing_title_tags: number | null
          mobile_usability_score: number | null
          next_audit_date: string | null
          overall_score: number | null
          page_speed_score: number | null
          priority_actions: Json | null
          quick_wins: Json | null
          redirect_issues: number | null
          sitemap_issues: number | null
          technical_score: number | null
          thin_content_pages: number | null
          warning_issues: Json | null
        }
        Insert: {
          accessibility_score?: number | null
          ai_audit_performed?: boolean | null
          audit_date: string
          audit_notes?: string | null
          audit_type: string
          audited_url?: string | null
          authority_score?: number | null
          automation_opportunities?: string[] | null
          broken_links?: number | null
          content_score?: number | null
          core_web_vitals?: Json | null
          crawl_errors?: number | null
          created_at?: string | null
          critical_issues?: Json | null
          duplicate_content_issues?: number | null
          id?: string
          improvement_suggestions?: Json | null
          issues_resolved?: number | null
          llmo_recommendations?: Json | null
          long_term_strategy?: Json | null
          missing_meta_descriptions?: number | null
          missing_title_tags?: number | null
          mobile_usability_score?: number | null
          next_audit_date?: string | null
          overall_score?: number | null
          page_speed_score?: number | null
          priority_actions?: Json | null
          quick_wins?: Json | null
          redirect_issues?: number | null
          sitemap_issues?: number | null
          technical_score?: number | null
          thin_content_pages?: number | null
          warning_issues?: Json | null
        }
        Update: {
          accessibility_score?: number | null
          ai_audit_performed?: boolean | null
          audit_date?: string
          audit_notes?: string | null
          audit_type?: string
          audited_url?: string | null
          authority_score?: number | null
          automation_opportunities?: string[] | null
          broken_links?: number | null
          content_score?: number | null
          core_web_vitals?: Json | null
          crawl_errors?: number | null
          created_at?: string | null
          critical_issues?: Json | null
          duplicate_content_issues?: number | null
          id?: string
          improvement_suggestions?: Json | null
          issues_resolved?: number | null
          llmo_recommendations?: Json | null
          long_term_strategy?: Json | null
          missing_meta_descriptions?: number | null
          missing_title_tags?: number | null
          mobile_usability_score?: number | null
          next_audit_date?: string | null
          overall_score?: number | null
          page_speed_score?: number | null
          priority_actions?: Json | null
          quick_wins?: Json | null
          redirect_issues?: number | null
          sitemap_issues?: number | null
          technical_score?: number | null
          thin_content_pages?: number | null
          warning_issues?: Json | null
        }
        Relationships: []
      }
      seo_keywords: {
        Row: {
          ai_assistant_visibility: Json | null
          ai_search_engine_rankings: Json | null
          alert_threshold_change: number | null
          answer_box_potential: number | null
          best_ranking_achieved: number | null
          bing_ranking: number | null
          business_value_score: number | null
          chatgpt_ranking: number | null
          chatgpt_visibility_score: number | null
          claude_search_ranking: number | null
          claude_visibility_score: number | null
          competition_level: string | null
          competitive_difficulty: number | null
          competitor_rankings: Json | null
          content_created: boolean | null
          content_gaps_identified: string[] | null
          content_optimized: boolean | null
          conversation_readiness: number | null
          conversational_variants: string[] | null
          conversion_rate: number | null
          created_at: string | null
          current_ranking: number | null
          difficulty: number | null
          entity_associations: Json | null
          featured_snippet_potential: number | null
          gemini_search_ranking: number | null
          gemini_visibility_score: number | null
          google_ranking: number | null
          id: string
          internal_linking_optimized: boolean | null
          keyword: string
          keyword_variations: string[] | null
          last_ranking_check: string | null
          last_updated: string | null
          llm_recommendation_frequency: number | null
          llm_recommendation_score: number | null
          llmo_optimization_score: number | null
          long_tail_variations: string[] | null
          monitoring_active: boolean | null
          monthly_traffic: number | null
          natural_language_queries: string[] | null
          opportunity_score: number | null
          perplexity_ranking: number | null
          perplexity_visibility_score: number | null
          question_variations: string[] | null
          ranking_trend: string | null
          revenue_per_visitor: number | null
          schema_markup_implemented: boolean | null
          search_volume: number | null
          search_volume_trend: string | null
          searchgpt_ranking: number | null
          searchgpt_visibility_score: number | null
          semantic_clusters: string[] | null
          supporting_content: string[] | null
          target_pages: string[] | null
          target_ranking: number | null
          topic_authority: number | null
          updated_at: string | null
          voice_search_presence: boolean | null
        }
        Insert: {
          ai_assistant_visibility?: Json | null
          ai_search_engine_rankings?: Json | null
          alert_threshold_change?: number | null
          answer_box_potential?: number | null
          best_ranking_achieved?: number | null
          bing_ranking?: number | null
          business_value_score?: number | null
          chatgpt_ranking?: number | null
          chatgpt_visibility_score?: number | null
          claude_search_ranking?: number | null
          claude_visibility_score?: number | null
          competition_level?: string | null
          competitive_difficulty?: number | null
          competitor_rankings?: Json | null
          content_created?: boolean | null
          content_gaps_identified?: string[] | null
          content_optimized?: boolean | null
          conversation_readiness?: number | null
          conversational_variants?: string[] | null
          conversion_rate?: number | null
          created_at?: string | null
          current_ranking?: number | null
          difficulty?: number | null
          entity_associations?: Json | null
          featured_snippet_potential?: number | null
          gemini_search_ranking?: number | null
          gemini_visibility_score?: number | null
          google_ranking?: number | null
          id?: string
          internal_linking_optimized?: boolean | null
          keyword: string
          keyword_variations?: string[] | null
          last_ranking_check?: string | null
          last_updated?: string | null
          llm_recommendation_frequency?: number | null
          llm_recommendation_score?: number | null
          llmo_optimization_score?: number | null
          long_tail_variations?: string[] | null
          monitoring_active?: boolean | null
          monthly_traffic?: number | null
          natural_language_queries?: string[] | null
          opportunity_score?: number | null
          perplexity_ranking?: number | null
          perplexity_visibility_score?: number | null
          question_variations?: string[] | null
          ranking_trend?: string | null
          revenue_per_visitor?: number | null
          schema_markup_implemented?: boolean | null
          search_volume?: number | null
          search_volume_trend?: string | null
          searchgpt_ranking?: number | null
          searchgpt_visibility_score?: number | null
          semantic_clusters?: string[] | null
          supporting_content?: string[] | null
          target_pages?: string[] | null
          target_ranking?: number | null
          topic_authority?: number | null
          updated_at?: string | null
          voice_search_presence?: boolean | null
        }
        Update: {
          ai_assistant_visibility?: Json | null
          ai_search_engine_rankings?: Json | null
          alert_threshold_change?: number | null
          answer_box_potential?: number | null
          best_ranking_achieved?: number | null
          bing_ranking?: number | null
          business_value_score?: number | null
          chatgpt_ranking?: number | null
          chatgpt_visibility_score?: number | null
          claude_search_ranking?: number | null
          claude_visibility_score?: number | null
          competition_level?: string | null
          competitive_difficulty?: number | null
          competitor_rankings?: Json | null
          content_created?: boolean | null
          content_gaps_identified?: string[] | null
          content_optimized?: boolean | null
          conversation_readiness?: number | null
          conversational_variants?: string[] | null
          conversion_rate?: number | null
          created_at?: string | null
          current_ranking?: number | null
          difficulty?: number | null
          entity_associations?: Json | null
          featured_snippet_potential?: number | null
          gemini_search_ranking?: number | null
          gemini_visibility_score?: number | null
          google_ranking?: number | null
          id?: string
          internal_linking_optimized?: boolean | null
          keyword?: string
          keyword_variations?: string[] | null
          last_ranking_check?: string | null
          last_updated?: string | null
          llm_recommendation_frequency?: number | null
          llm_recommendation_score?: number | null
          llmo_optimization_score?: number | null
          long_tail_variations?: string[] | null
          monitoring_active?: boolean | null
          monthly_traffic?: number | null
          natural_language_queries?: string[] | null
          opportunity_score?: number | null
          perplexity_ranking?: number | null
          perplexity_visibility_score?: number | null
          question_variations?: string[] | null
          ranking_trend?: string | null
          revenue_per_visitor?: number | null
          schema_markup_implemented?: boolean | null
          search_volume?: number | null
          search_volume_trend?: string | null
          searchgpt_ranking?: number | null
          searchgpt_visibility_score?: number | null
          semantic_clusters?: string[] | null
          supporting_content?: string[] | null
          target_pages?: string[] | null
          target_ranking?: number | null
          topic_authority?: number | null
          updated_at?: string | null
          voice_search_presence?: boolean | null
        }
        Relationships: []
      }
      seo_performance_daily: {
        Row: {
          ai_search_mentions: number | null
          avg_position: number | null
          cls_avg: number | null
          conversational_queries: number | null
          crawl_errors: number | null
          created_at: string | null
          date: string
          domain_authority_change: number | null
          featured_snippets_won: number | null
          fid_avg: number | null
          id: string
          keywords_declined: number | null
          keywords_improved: number | null
          keywords_ranking: number | null
          keywords_top_10: number | null
          keywords_top_3: number | null
          knowledge_panel_appearances: number | null
          lcp_avg: number | null
          llm_recommendations: number | null
          local_pack_appearances: number | null
          lost_backlinks: number | null
          new_backlinks: number | null
          organic_clicks: number | null
          organic_ctr: number | null
          organic_impressions: number | null
          pages_crawled: number | null
          pages_indexed: number | null
          performance_score: number | null
          referring_domains: number | null
          rich_snippets_count: number | null
          sitemap_submitted_urls: number | null
          voice_search_captures: number | null
        }
        Insert: {
          ai_search_mentions?: number | null
          avg_position?: number | null
          cls_avg?: number | null
          conversational_queries?: number | null
          crawl_errors?: number | null
          created_at?: string | null
          date: string
          domain_authority_change?: number | null
          featured_snippets_won?: number | null
          fid_avg?: number | null
          id?: string
          keywords_declined?: number | null
          keywords_improved?: number | null
          keywords_ranking?: number | null
          keywords_top_10?: number | null
          keywords_top_3?: number | null
          knowledge_panel_appearances?: number | null
          lcp_avg?: number | null
          llm_recommendations?: number | null
          local_pack_appearances?: number | null
          lost_backlinks?: number | null
          new_backlinks?: number | null
          organic_clicks?: number | null
          organic_ctr?: number | null
          organic_impressions?: number | null
          pages_crawled?: number | null
          pages_indexed?: number | null
          performance_score?: number | null
          referring_domains?: number | null
          rich_snippets_count?: number | null
          sitemap_submitted_urls?: number | null
          voice_search_captures?: number | null
        }
        Update: {
          ai_search_mentions?: number | null
          avg_position?: number | null
          cls_avg?: number | null
          conversational_queries?: number | null
          crawl_errors?: number | null
          created_at?: string | null
          date?: string
          domain_authority_change?: number | null
          featured_snippets_won?: number | null
          fid_avg?: number | null
          id?: string
          keywords_declined?: number | null
          keywords_improved?: number | null
          keywords_ranking?: number | null
          keywords_top_10?: number | null
          keywords_top_3?: number | null
          knowledge_panel_appearances?: number | null
          lcp_avg?: number | null
          llm_recommendations?: number | null
          local_pack_appearances?: number | null
          lost_backlinks?: number | null
          new_backlinks?: number | null
          organic_clicks?: number | null
          organic_ctr?: number | null
          organic_impressions?: number | null
          pages_crawled?: number | null
          pages_indexed?: number | null
          performance_score?: number | null
          referring_domains?: number | null
          rich_snippets_count?: number | null
          sitemap_submitted_urls?: number | null
          voice_search_captures?: number | null
        }
        Relationships: []
      }
      services: {
        Row: {
          advance_booking_days: number | null
          ai_search_optimized: boolean | null
          average_project_value: number | null
          base_price: number | null
          benefits: string[] | null
          booking_count: number | null
          cancellation_policy: string | null
          case_studies: string[] | null
          category: string
          certifications_required: string[] | null
          completion_rate: number | null
          conversational_summary: string | null
          created_at: string | null
          created_by: string | null
          custom_fields: Json | null
          customer_satisfaction: number | null
          daily_rate: number | null
          deliverables: string[] | null
          description: string | null
          display_order: number | null
          estimated_duration_hours: number | null
          excludes: string[] | null
          features: string[] | null
          frequently_bundled_with: string[] | null
          guarantee_terms: string | null
          hourly_rate: number | null
          id: string
          includes: string[] | null
          insurance_required: boolean | null
          internal_notes: string | null
          is_active: boolean | null
          is_available: boolean | null
          is_featured: boolean | null
          is_popular: boolean | null
          llmo_optimization_data: Json | null
          max_travel_distance_km: number | null
          maximum_duration_hours: number | null
          meta_description: string | null
          meta_title: string | null
          minimum_charge: number | null
          minimum_duration_hours: number | null
          name: string
          on_site_required: boolean | null
          payment_terms: string | null
          portfolio_examples: string[] | null
          prerequisites: string[] | null
          pricing_model: string | null
          quality_standards: string[] | null
          recommended_services: string[] | null
          refund_policy: string | null
          remote_delivery_available: boolean | null
          repeat_customer_rate: number | null
          required_equipment: string[] | null
          required_skills: string[] | null
          required_team_size: number | null
          requires_booking: boolean | null
          requires_consultation: boolean | null
          requires_site_visit: boolean | null
          rescheduling_policy: string | null
          search_vector: unknown | null
          seasonal_availability: Json | null
          semantic_tags: string[] | null
          seo_content: Json | null
          service_area: string[] | null
          service_code: string | null
          service_type: string | null
          short_description: string | null
          skill_level_required: string | null
          slug: string
          specialized_tools_required: string[] | null
          structured_data_markup: Json | null
          subcategory: string | null
          success_stories: string[] | null
          travel_charge_rate: number | null
          typical_project_size: string | null
          updated_at: string | null
          updated_by: string | null
          upsell_opportunities: string[] | null
          warranty_period_months: number | null
        }
        Insert: {
          advance_booking_days?: number | null
          ai_search_optimized?: boolean | null
          average_project_value?: number | null
          base_price?: number | null
          benefits?: string[] | null
          booking_count?: number | null
          cancellation_policy?: string | null
          case_studies?: string[] | null
          category: string
          certifications_required?: string[] | null
          completion_rate?: number | null
          conversational_summary?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_fields?: Json | null
          customer_satisfaction?: number | null
          daily_rate?: number | null
          deliverables?: string[] | null
          description?: string | null
          display_order?: number | null
          estimated_duration_hours?: number | null
          excludes?: string[] | null
          features?: string[] | null
          frequently_bundled_with?: string[] | null
          guarantee_terms?: string | null
          hourly_rate?: number | null
          id?: string
          includes?: string[] | null
          insurance_required?: boolean | null
          internal_notes?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean | null
          is_popular?: boolean | null
          llmo_optimization_data?: Json | null
          max_travel_distance_km?: number | null
          maximum_duration_hours?: number | null
          meta_description?: string | null
          meta_title?: string | null
          minimum_charge?: number | null
          minimum_duration_hours?: number | null
          name: string
          on_site_required?: boolean | null
          payment_terms?: string | null
          portfolio_examples?: string[] | null
          prerequisites?: string[] | null
          pricing_model?: string | null
          quality_standards?: string[] | null
          recommended_services?: string[] | null
          refund_policy?: string | null
          remote_delivery_available?: boolean | null
          repeat_customer_rate?: number | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          required_team_size?: number | null
          requires_booking?: boolean | null
          requires_consultation?: boolean | null
          requires_site_visit?: boolean | null
          rescheduling_policy?: string | null
          search_vector?: unknown | null
          seasonal_availability?: Json | null
          semantic_tags?: string[] | null
          seo_content?: Json | null
          service_area?: string[] | null
          service_code?: string | null
          service_type?: string | null
          short_description?: string | null
          skill_level_required?: string | null
          slug: string
          specialized_tools_required?: string[] | null
          structured_data_markup?: Json | null
          subcategory?: string | null
          success_stories?: string[] | null
          travel_charge_rate?: number | null
          typical_project_size?: string | null
          updated_at?: string | null
          updated_by?: string | null
          upsell_opportunities?: string[] | null
          warranty_period_months?: number | null
        }
        Update: {
          advance_booking_days?: number | null
          ai_search_optimized?: boolean | null
          average_project_value?: number | null
          base_price?: number | null
          benefits?: string[] | null
          booking_count?: number | null
          cancellation_policy?: string | null
          case_studies?: string[] | null
          category?: string
          certifications_required?: string[] | null
          completion_rate?: number | null
          conversational_summary?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_fields?: Json | null
          customer_satisfaction?: number | null
          daily_rate?: number | null
          deliverables?: string[] | null
          description?: string | null
          display_order?: number | null
          estimated_duration_hours?: number | null
          excludes?: string[] | null
          features?: string[] | null
          frequently_bundled_with?: string[] | null
          guarantee_terms?: string | null
          hourly_rate?: number | null
          id?: string
          includes?: string[] | null
          insurance_required?: boolean | null
          internal_notes?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean | null
          is_popular?: boolean | null
          llmo_optimization_data?: Json | null
          max_travel_distance_km?: number | null
          maximum_duration_hours?: number | null
          meta_description?: string | null
          meta_title?: string | null
          minimum_charge?: number | null
          minimum_duration_hours?: number | null
          name?: string
          on_site_required?: boolean | null
          payment_terms?: string | null
          portfolio_examples?: string[] | null
          prerequisites?: string[] | null
          pricing_model?: string | null
          quality_standards?: string[] | null
          recommended_services?: string[] | null
          refund_policy?: string | null
          remote_delivery_available?: boolean | null
          repeat_customer_rate?: number | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          required_team_size?: number | null
          requires_booking?: boolean | null
          requires_consultation?: boolean | null
          requires_site_visit?: boolean | null
          rescheduling_policy?: string | null
          search_vector?: unknown | null
          seasonal_availability?: Json | null
          semantic_tags?: string[] | null
          seo_content?: Json | null
          service_area?: string[] | null
          service_code?: string | null
          service_type?: string | null
          short_description?: string | null
          skill_level_required?: string | null
          slug?: string
          specialized_tools_required?: string[] | null
          structured_data_markup?: Json | null
          subcategory?: string | null
          success_stories?: string[] | null
          travel_charge_rate?: number | null
          typical_project_size?: string | null
          updated_at?: string | null
          updated_by?: string | null
          upsell_opportunities?: string[] | null
          warranty_period_months?: number | null
        }
        Relationships: []
      }
      shopping_cart: {
        Row: {
          added_from_page: string | null
          bulk_discount_applied: boolean | null
          cart_type: string | null
          created_at: string | null
          custom_options: Json | null
          customer_id: string | null
          discount_amount: number | null
          discount_percentage: number | null
          equipment_id: string | null
          guest_email: string | null
          id: string
          inventory_hold_until: string | null
          pricing_tier_applied: string | null
          quantity: number
          rental_daily_rate: number | null
          rental_duration_days: number | null
          rental_end_date: string | null
          rental_start_date: string | null
          service_id: string | null
          session_id: string | null
          special_instructions: string | null
          total_price: number
          unit_price: number
          updated_at: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          added_from_page?: string | null
          bulk_discount_applied?: boolean | null
          cart_type?: string | null
          created_at?: string | null
          custom_options?: Json | null
          customer_id?: string | null
          discount_amount?: number | null
          discount_percentage?: number | null
          equipment_id?: string | null
          guest_email?: string | null
          id?: string
          inventory_hold_until?: string | null
          pricing_tier_applied?: string | null
          quantity?: number
          rental_daily_rate?: number | null
          rental_duration_days?: number | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          service_id?: string | null
          session_id?: string | null
          special_instructions?: string | null
          total_price: number
          unit_price: number
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          added_from_page?: string | null
          bulk_discount_applied?: boolean | null
          cart_type?: string | null
          created_at?: string | null
          custom_options?: Json | null
          customer_id?: string | null
          discount_amount?: number | null
          discount_percentage?: number | null
          equipment_id?: string | null
          guest_email?: string | null
          id?: string
          inventory_hold_until?: string | null
          pricing_tier_applied?: string | null
          quantity?: number
          rental_daily_rate?: number | null
          rental_duration_days?: number | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          service_id?: string | null
          session_id?: string | null
          special_instructions?: string | null
          total_price?: number
          unit_price?: number
          updated_at?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shopping_cart_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      sms_logs: {
        Row: {
          communication_log_id: string | null
          cost_cents: number | null
          created_at: string | null
          credits_used: number | null
          customer_id: string | null
          delivered_at: string | null
          delivery_receipt: Json | null
          error_code: string | null
          error_message: string | null
          from_number: string
          id: string
          message_segments: number | null
          message_text: string
          opt_out_at: string | null
          opt_out_method: string | null
          opt_out_requested: boolean | null
          provider_message_id: string | null
          provider_name: string
          response_at: string | null
          response_received: boolean | null
          response_text: string | null
          status: string | null
          to_number: string
        }
        Insert: {
          communication_log_id?: string | null
          cost_cents?: number | null
          created_at?: string | null
          credits_used?: number | null
          customer_id?: string | null
          delivered_at?: string | null
          delivery_receipt?: Json | null
          error_code?: string | null
          error_message?: string | null
          from_number: string
          id?: string
          message_segments?: number | null
          message_text: string
          opt_out_at?: string | null
          opt_out_method?: string | null
          opt_out_requested?: boolean | null
          provider_message_id?: string | null
          provider_name: string
          response_at?: string | null
          response_received?: boolean | null
          response_text?: string | null
          status?: string | null
          to_number: string
        }
        Update: {
          communication_log_id?: string | null
          cost_cents?: number | null
          created_at?: string | null
          credits_used?: number | null
          customer_id?: string | null
          delivered_at?: string | null
          delivery_receipt?: Json | null
          error_code?: string | null
          error_message?: string | null
          from_number?: string
          id?: string
          message_segments?: number | null
          message_text?: string
          opt_out_at?: string | null
          opt_out_method?: string | null
          opt_out_requested?: boolean | null
          provider_message_id?: string | null
          provider_name?: string
          response_at?: string | null
          response_received?: boolean | null
          response_text?: string | null
          status?: string | null
          to_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "sms_logs_communication_log_id_fkey"
            columns: ["communication_log_id"]
            isOneToOne: false
            referencedRelation: "communication_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sms_logs_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      system_health_checks: {
        Row: {
          active_users_count: number | null
          ai_quota_usage_percentage: number | null
          ai_response_time_ms: number | null
          ai_service_status: string | null
          alerts_triggered: string[] | null
          api_error_rate: number | null
          api_requests_per_minute: number | null
          api_response_time_ms: number | null
          api_status: string | null
          check_time: string | null
          database_connections_active: number | null
          database_connections_max: number | null
          database_response_time_ms: number | null
          database_status: string | null
          email_service_status: string | null
          error_count_last_hour: number | null
          id: string
          orders_per_hour: number | null
          overall_health_score: number | null
          payment_gateway_status: string | null
          revenue_per_hour: number | null
          server_cpu_usage: number | null
          server_disk_usage: number | null
          server_load_average: number | null
          server_memory_usage: number | null
          sms_service_status: string | null
          status_summary: string | null
        }
        Insert: {
          active_users_count?: number | null
          ai_quota_usage_percentage?: number | null
          ai_response_time_ms?: number | null
          ai_service_status?: string | null
          alerts_triggered?: string[] | null
          api_error_rate?: number | null
          api_requests_per_minute?: number | null
          api_response_time_ms?: number | null
          api_status?: string | null
          check_time?: string | null
          database_connections_active?: number | null
          database_connections_max?: number | null
          database_response_time_ms?: number | null
          database_status?: string | null
          email_service_status?: string | null
          error_count_last_hour?: number | null
          id?: string
          orders_per_hour?: number | null
          overall_health_score?: number | null
          payment_gateway_status?: string | null
          revenue_per_hour?: number | null
          server_cpu_usage?: number | null
          server_disk_usage?: number | null
          server_load_average?: number | null
          server_memory_usage?: number | null
          sms_service_status?: string | null
          status_summary?: string | null
        }
        Update: {
          active_users_count?: number | null
          ai_quota_usage_percentage?: number | null
          ai_response_time_ms?: number | null
          ai_service_status?: string | null
          alerts_triggered?: string[] | null
          api_error_rate?: number | null
          api_requests_per_minute?: number | null
          api_response_time_ms?: number | null
          api_status?: string | null
          check_time?: string | null
          database_connections_active?: number | null
          database_connections_max?: number | null
          database_response_time_ms?: number | null
          database_status?: string | null
          email_service_status?: string | null
          error_count_last_hour?: number | null
          id?: string
          orders_per_hour?: number | null
          overall_health_score?: number | null
          payment_gateway_status?: string | null
          revenue_per_hour?: number | null
          server_cpu_usage?: number | null
          server_disk_usage?: number | null
          server_load_average?: number | null
          server_memory_usage?: number | null
          sms_service_status?: string | null
          status_summary?: string | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          ai_authenticity_check: boolean | null
          ai_business_impact_score: number | null
          ai_key_themes: string[] | null
          ai_sentiment_analysis: Json | null
          audio_testimonial_url: string | null
          authenticity_score: number | null
          business_benefits_mentioned: string[] | null
          campaign_tags: string[] | null
          client_company: string | null
          client_email: string | null
          client_industry: string | null
          client_logo_url: string | null
          client_name: string
          client_phone: string | null
          client_photo_url: string | null
          client_title: string | null
          collection_method: string | null
          communication_rating: number | null
          content: string
          conversion_impact: number | null
          created_at: string | null
          credibility_score: number | null
          emotional_impact_score: number | null
          facebook_review_id: string | null
          featured: boolean | null
          featured_until: string | null
          follow_up_date: string | null
          follow_up_method: string | null
          follow_up_scheduled: boolean | null
          gdpr_consent: boolean | null
          google_review_id: string | null
          id: string
          improvement_suggestions: string[] | null
          internal_notes: string | null
          key_quote: string | null
          keyword_mentions: string[] | null
          legal_release_signed: boolean | null
          likely_to_return: boolean | null
          marketing_approved: boolean | null
          marketing_campaign_uses: number | null
          moderated_at: string | null
          moderated_by: string | null
          moderation_notes: string | null
          order_id: string | null
          overall_rating: number | null
          permission_case_study: boolean | null
          permission_marketing: boolean | null
          permission_social_media: boolean | null
          permission_video: boolean | null
          permission_website: boolean | null
          project_id: string | null
          project_value_range: string | null
          public: boolean | null
          referral_source: string | null
          relationship_duration: string | null
          rental_id: string | null
          repeat_customer: boolean | null
          response_date: string | null
          response_provided: string | null
          response_requested: boolean | null
          retention_until: string | null
          review_platform_sync: boolean | null
          revision_notes: string | null
          sentiment_score: number | null
          seo_value: number | null
          service_category: string | null
          service_quality_rating: number | null
          short_version: string | null
          social_media_approved: boolean | null
          social_shares: number | null
          solicited: boolean | null
          specificity_score: number | null
          status: string | null
          strengths_highlighted: string[] | null
          tags: string[] | null
          timeliness_rating: number | null
          title: string | null
          updated_at: string | null
          value_rating: number | null
          verification_date: string | null
          verification_method: string | null
          verified: boolean | null
          video_testimonial_url: string | null
          website_displays: number | null
          would_recommend: boolean | null
        }
        Insert: {
          ai_authenticity_check?: boolean | null
          ai_business_impact_score?: number | null
          ai_key_themes?: string[] | null
          ai_sentiment_analysis?: Json | null
          audio_testimonial_url?: string | null
          authenticity_score?: number | null
          business_benefits_mentioned?: string[] | null
          campaign_tags?: string[] | null
          client_company?: string | null
          client_email?: string | null
          client_industry?: string | null
          client_logo_url?: string | null
          client_name: string
          client_phone?: string | null
          client_photo_url?: string | null
          client_title?: string | null
          collection_method?: string | null
          communication_rating?: number | null
          content: string
          conversion_impact?: number | null
          created_at?: string | null
          credibility_score?: number | null
          emotional_impact_score?: number | null
          facebook_review_id?: string | null
          featured?: boolean | null
          featured_until?: string | null
          follow_up_date?: string | null
          follow_up_method?: string | null
          follow_up_scheduled?: boolean | null
          gdpr_consent?: boolean | null
          google_review_id?: string | null
          id?: string
          improvement_suggestions?: string[] | null
          internal_notes?: string | null
          key_quote?: string | null
          keyword_mentions?: string[] | null
          legal_release_signed?: boolean | null
          likely_to_return?: boolean | null
          marketing_approved?: boolean | null
          marketing_campaign_uses?: number | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          order_id?: string | null
          overall_rating?: number | null
          permission_case_study?: boolean | null
          permission_marketing?: boolean | null
          permission_social_media?: boolean | null
          permission_video?: boolean | null
          permission_website?: boolean | null
          project_id?: string | null
          project_value_range?: string | null
          public?: boolean | null
          referral_source?: string | null
          relationship_duration?: string | null
          rental_id?: string | null
          repeat_customer?: boolean | null
          response_date?: string | null
          response_provided?: string | null
          response_requested?: boolean | null
          retention_until?: string | null
          review_platform_sync?: boolean | null
          revision_notes?: string | null
          sentiment_score?: number | null
          seo_value?: number | null
          service_category?: string | null
          service_quality_rating?: number | null
          short_version?: string | null
          social_media_approved?: boolean | null
          social_shares?: number | null
          solicited?: boolean | null
          specificity_score?: number | null
          status?: string | null
          strengths_highlighted?: string[] | null
          tags?: string[] | null
          timeliness_rating?: number | null
          title?: string | null
          updated_at?: string | null
          value_rating?: number | null
          verification_date?: string | null
          verification_method?: string | null
          verified?: boolean | null
          video_testimonial_url?: string | null
          website_displays?: number | null
          would_recommend?: boolean | null
        }
        Update: {
          ai_authenticity_check?: boolean | null
          ai_business_impact_score?: number | null
          ai_key_themes?: string[] | null
          ai_sentiment_analysis?: Json | null
          audio_testimonial_url?: string | null
          authenticity_score?: number | null
          business_benefits_mentioned?: string[] | null
          campaign_tags?: string[] | null
          client_company?: string | null
          client_email?: string | null
          client_industry?: string | null
          client_logo_url?: string | null
          client_name?: string
          client_phone?: string | null
          client_photo_url?: string | null
          client_title?: string | null
          collection_method?: string | null
          communication_rating?: number | null
          content?: string
          conversion_impact?: number | null
          created_at?: string | null
          credibility_score?: number | null
          emotional_impact_score?: number | null
          facebook_review_id?: string | null
          featured?: boolean | null
          featured_until?: string | null
          follow_up_date?: string | null
          follow_up_method?: string | null
          follow_up_scheduled?: boolean | null
          gdpr_consent?: boolean | null
          google_review_id?: string | null
          id?: string
          improvement_suggestions?: string[] | null
          internal_notes?: string | null
          key_quote?: string | null
          keyword_mentions?: string[] | null
          legal_release_signed?: boolean | null
          likely_to_return?: boolean | null
          marketing_approved?: boolean | null
          marketing_campaign_uses?: number | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          order_id?: string | null
          overall_rating?: number | null
          permission_case_study?: boolean | null
          permission_marketing?: boolean | null
          permission_social_media?: boolean | null
          permission_video?: boolean | null
          permission_website?: boolean | null
          project_id?: string | null
          project_value_range?: string | null
          public?: boolean | null
          referral_source?: string | null
          relationship_duration?: string | null
          rental_id?: string | null
          repeat_customer?: boolean | null
          response_date?: string | null
          response_provided?: string | null
          response_requested?: boolean | null
          retention_until?: string | null
          review_platform_sync?: boolean | null
          revision_notes?: string | null
          sentiment_score?: number | null
          seo_value?: number | null
          service_category?: string | null
          service_quality_rating?: number | null
          short_version?: string | null
          social_media_approved?: boolean | null
          social_shares?: number | null
          solicited?: boolean | null
          specificity_score?: number | null
          status?: string | null
          strengths_highlighted?: string[] | null
          tags?: string[] | null
          timeliness_rating?: number | null
          title?: string | null
          updated_at?: string | null
          value_rating?: number | null
          verification_date?: string | null
          verification_method?: string | null
          verified?: boolean | null
          video_testimonial_url?: string | null
          website_displays?: number | null
          would_recommend?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "testimonials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "portfolio_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "testimonials_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      index_usage_stats: {
        Row: {
          indexname: unknown | null
          scans: number | null
          schemaname: unknown | null
          size: string | null
          tablename: unknown | null
          tuples_fetched: number | null
          tuples_read: number | null
        }
        Relationships: []
      }
      rls_policy_status: {
        Row: {
          policy_count: number | null
          rls_enabled: boolean | null
          schemaname: unknown | null
          tablename: unknown | null
        }
        Relationships: []
      }
      schema_health_check: {
        Row: {
          component: string | null
          count: string | null
          expected: string | null
          status: string | null
        }
        Relationships: []
      }
      trigger_monitoring: {
        Row: {
          action_statement: string | null
          action_timing: string | null
          event_manipulation: string | null
          schemaname: unknown | null
          tablename: unknown | null
          trigger_name: unknown | null
        }
        Relationships: []
      }
    }
    Functions: {
      award_loyalty_points: {
        Args: {
          p_customer_id: string
          p_order_id?: string
          p_points_type?: string
          p_rental_id?: string
        }
        Returns: number
      }
      binary_quantize: {
        Args: { "": string } | { "": unknown }
        Returns: unknown
      }
      calculate_customer_ltv: {
        Args: { p_customer_id: string }
        Returns: number
      }
      calculate_customer_tier: {
        Args: { customer_id: string }
        Returns: string
      }
      calculate_equipment_utilization: {
        Args: {
          p_end_date?: string
          p_equipment_id: string
          p_start_date?: string
        }
        Returns: number
      }
      calculate_late_fees: {
        Args: { p_rental_id: string }
        Returns: number
      }
      calculate_order_total: {
        Args: { p_order_id: string }
        Returns: Json
      }
      can_access_order: {
        Args: { order_id: string }
        Returns: boolean
      }
      can_access_rental: {
        Args: { rental_id: string }
        Returns: boolean
      }
      check_equipment_availability: {
        Args: {
          p_end_date: string
          p_equipment_id: string
          p_quantity?: number
          p_start_date: string
        }
        Returns: Json
      }
      cleanup_test_data: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      equipment_visible: {
        Args: { equipment_id: string }
        Returns: boolean
      }
      generate_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_rental_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_schema_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          metric: string
          section: string
          status: string
          value: string
        }[]
      }
      get_customer_equipment_price: {
        Args: {
          p_customer_id: string
          p_equipment_id: string
          p_pricing_type?: string
          p_quantity?: number
        }
        Returns: number
      }
      halfvec_avg: {
        Args: { "": number[] }
        Returns: unknown
      }
      halfvec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      halfvec_send: {
        Args: { "": unknown }
        Returns: string
      }
      halfvec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      has_admin_role: {
        Args: { required_role: string }
        Returns: boolean
      }
      has_permission: {
        Args: { permission_name: string }
        Returns: boolean
      }
      hnsw_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_sparsevec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnswhandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      insert_sample_data: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      ivfflat_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflat_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflathandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      l2_norm: {
        Args: { "": unknown } | { "": unknown }
        Returns: number
      }
      l2_normalize: {
        Args: { "": string } | { "": unknown } | { "": unknown }
        Returns: string
      }
      queue_notification: {
        Args: {
          p_channels?: string[]
          p_message: string
          p_notification_type: string
          p_priority?: number
          p_recipient_id: string
          p_recipient_type: string
          p_scheduled_at?: string
          p_template_id?: string
          p_title: string
        }
        Returns: string
      }
      recalculate_all_customer_tiers: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      run_comprehensive_tests: {
        Args: Record<PropertyKey, never>
        Returns: {
          details: string
          status: string
          test_name: string
          test_suite: string
        }[]
      }
      search_all_content: {
        Args: { search_query: string }
        Returns: {
          entity_id: string
          entity_type: string
          rank: number
          snippet: string
          title: string
        }[]
      }
      sparsevec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      sparsevec_send: {
        Args: { "": unknown }
        Returns: string
      }
      sparsevec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      test_crud_operations: {
        Args: Record<PropertyKey, never>
        Returns: {
          error_message: string
          operation: string
          success: boolean
          table_name: string
          test_name: string
        }[]
      }
      test_index_performance: {
        Args: Record<PropertyKey, never>
        Returns: {
          execution_time_ms: number
          query_type: string
          table_name: string
          test_name: string
          uses_index: boolean
        }[]
      }
      test_rls_policies: {
        Args: Record<PropertyKey, never>
        Returns: {
          error_message: string
          policy_type: string
          success: boolean
          table_name: string
          test_name: string
        }[]
      }
      unaccent: {
        Args: { "": string }
        Returns: string
      }
      unaccent_init: {
        Args: { "": unknown }
        Returns: unknown
      }
      update_equipment_quantities: {
        Args: { p_equipment_id: string }
        Returns: undefined
      }
      update_llmo_scores: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      user_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      validate_foreign_keys: {
        Args: Record<PropertyKey, never>
        Returns: {
          column_name: string
          constraint_name: string
          foreign_column: string
          foreign_table: string
          is_valid: boolean
          table_name: string
        }[]
      }
      validate_functions_triggers: {
        Args: Record<PropertyKey, never>
        Returns: {
          event_manipulation: string
          is_valid: boolean
          object_name: string
          object_type: string
          table_name: string
        }[]
      }
      validate_indexes: {
        Args: Record<PropertyKey, never>
        Returns: {
          column_names: string
          index_name: string
          index_type: string
          is_unique: boolean
          table_name: string
        }[]
      }
      validate_schema_tables: {
        Args: Record<PropertyKey, never>
        Returns: {
          has_primary_key: boolean
          has_rls: boolean
          row_count: number
          table_exists: boolean
          table_name: string
        }[]
      }
      vector_avg: {
        Args: { "": number[] }
        Returns: string
      }
      vector_dims: {
        Args: { "": string } | { "": unknown }
        Returns: number
      }
      vector_norm: {
        Args: { "": string }
        Returns: number
      }
      vector_out: {
        Args: { "": string }
        Returns: unknown
      }
      vector_send: {
        Args: { "": string }
        Returns: string
      }
      vector_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

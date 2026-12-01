/**
 * Hand-maintained type definition matching supabase/migrations.
 * Regenerate with: supabase gen types typescript --remote > src/types/database.ts
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AdminRole = "super_admin" | "content_admin";
export type EnquiryStatus = "new" | "contacted" | "follow_up" | "closed";
export type ContentStatus = "draft" | "published";

interface DatabaseSchema {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string;
          display_name: string;
          role: AdminRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          role?: AdminRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          display_name?: string;
          role?: AdminRole;
          updated_at?: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          updated_at: string;
          updated_by: string | null;
        };
        Insert: {
          id?: string;
          key: string;
          value: Json;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          value?: Json;
          updated_at?: string;
          updated_by?: string | null;
        };
      };
      admissions_enquiries: {
        Row: {
          id: string;
          parent_name: string;
          phone: string;
          email: string | null;
          intended_level: string;
          preferred_contact_method: string | null;
          message: string | null;
          consent_to_contact: boolean;
          status: EnquiryStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          parent_name: string;
          phone: string;
          email?: string | null;
          intended_level: string;
          preferred_contact_method?: string | null;
          message?: string | null;
          consent_to_contact: boolean;
          status?: EnquiryStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          parent_name?: string;
          phone?: string;
          email?: string | null;
          intended_level?: string;
          preferred_contact_method?: string | null;
          message?: string | null;
          consent_to_contact?: boolean;
          status?: EnquiryStatus;
          updated_at?: string;
        };
      };
      news_posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          excerpt: string;
          body: string;
          cover_image_path: string | null;
          status: ContentStatus;
          published_at: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          excerpt: string;
          body: string;
          cover_image_path?: string | null;
          status?: ContentStatus;
          published_at?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          slug?: string;
          excerpt?: string;
          body?: string;
          cover_image_path?: string | null;
          status?: ContentStatus;
          published_at?: string | null;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          event_date: string | null;
          cover_image_path: string | null;
          status: ContentStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description: string;
          event_date?: string | null;
          cover_image_path?: string | null;
          status?: ContentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          slug?: string;
          description?: string;
          event_date?: string | null;
          cover_image_path?: string | null;
          status?: ContentStatus;
          updated_at?: string;
        };
      };
      gallery_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          sort_order: number;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          name?: string;
          description?: string;
          sort_order?: number;
          is_active?: boolean;
        };
      };
      gallery_images: {
        Row: {
          id: string;
          category_id: string;
          storage_path: string;
          alt_text: string;
          caption: string | null;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          category_id: string;
          storage_path: string;
          alt_text: string;
          caption?: string | null;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          alt_text?: string;
          caption?: string | null;
          sort_order?: number;
          is_published?: boolean;
        };
      };
      academic_levels: {
        Row: {
          id: string;
          slug: string;
          name: string;
          grades_label: string;
          description: string;
          objectives: Json;
          learning_approach: string;
          activities: Json;
          learning_areas: Json;
          official_reference: string;
          curriculum_review_date: string | null;
          image_path: string | null;
          sort_order: number;
          is_published: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          grades_label?: string;
          description: string;
          objectives?: Json;
          learning_approach?: string;
          activities?: Json;
          learning_areas?: Json;
          official_reference?: string;
          curriculum_review_date?: string | null;
          image_path?: string | null;
          sort_order?: number;
          is_published?: boolean;
          updated_at?: string;
        };
        Update: {
          name?: string;
          grades_label?: string;
          description?: string;
          objectives?: Json;
          learning_approach?: string;
          activities?: Json;
          learning_areas?: Json;
          official_reference?: string;
          curriculum_review_date?: string | null;
          image_path?: string | null;
          sort_order?: number;
          is_published?: boolean;
          updated_at?: string;
        };
      };
      academic_programmes: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string;
          objectives: Json;
          approach: string;
          activities: Json;
          official_status: string;
          image_path: string | null;
          is_published: boolean;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description: string;
          objectives?: Json;
          approach?: string;
          activities?: Json;
          official_status?: string;
          image_path?: string | null;
          is_published?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string;
          objectives?: Json;
          approach?: string;
          activities?: Json;
          official_status?: string;
          image_path?: string | null;
          is_published?: boolean;
          sort_order?: number;
          updated_at?: string;
        };
      };
      facilities: {
        Row: {
          id: string;
          title: string;
          description: string;
          icon_key: string;
          image_path: string | null;
          sort_order: number;
          is_published: boolean;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          icon_key: string;
          image_path?: string | null;
          sort_order?: number;
          is_published?: boolean;
        };
        Update: {
          title?: string;
          description?: string;
          icon_key?: string;
          image_path?: string | null;
          sort_order?: number;
          is_published?: boolean;
        };
      };
    };
    Functions: Record<string, never>;
    Enums: {
      admin_role: AdminRole;
      enquiry_status: EnquiryStatus;
      content_status: ContentStatus;
    };
  };
}

/** supabase-js expects Relationships/Views/CompositeTypes on typed databases. */
export type Database = {
  public: {
    Tables: {
      [K in keyof DatabaseSchema["public"]["Tables"]]: DatabaseSchema["public"]["Tables"][K] & {
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: DatabaseSchema["public"]["Enums"];
    CompositeTypes: Record<string, never>;
  };
};

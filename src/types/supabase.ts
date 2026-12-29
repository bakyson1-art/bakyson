type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

declare module "@supabase/supabase-js" {
  interface Database {
    public: {
      Tables: {
        profiles: {
          Row: {
            id: string;
            email: string;
            role: string;
            created_at: string;
          };
          Insert: {
            id: string;
            email: string;
            role?: string;
            created_at?: string;
          };
          Update: {
            id?: string;
            email?: string;
            role?: string;
            created_at?: string;
          };
        };
        projects: {
          Row: {
            id: number;
            user_id: string;
            name: string;
            status: string | null;
            progress: number | null;
            location: string | null;
            start_date: string | null;
            end_date: string | null;
            manager: string | null;
            created_at: string;
          };
          Insert: {
            id?: number;
            user_id: string;
            name: string;
            status?: string | null;
            progress?: number | null;
            location?: string | null;
            start_date?: string | null;
            end_date?: string | null;
            manager?: string | null;
            created_at?: string;
          };
          Update: {
            id?: number;
            user_id?: string;
            name?: string;
            status?: string | null;
            progress?: number | null;
            location?: string | null;
            start_date?: string | null;
            end_date?: string | null;
            manager?: string | null;
            created_at?: string;
          };
        };
        tickets: {
          Row: {
            id: number;
            user_id: string;
            project_id: number | null;
            subject: string;
            description: string | null;
            priority: string | null;
            status: string | null;
            created_at: string;
          };
          Insert: {
            id?: number;
            user_id: string;
            project_id?: number | null;
            subject: string;
            description?: string | null;
            priority?: string | null;
            status?: string | null;
            created_at?: string;
          };
          Update: {
            id?: number;
            user_id?: string;
            project_id?: number | null;
            subject?: string;
            description?: string | null;
            priority?: string | null;
            status?: string | null;
            created_at?: string;
          };
        };
        submissions: {
          Row: {
            id: number;
            name: string;
            email: string;
            phone: string | null;
            company: string | null;
            service: string | null;
            message: string;
            created_at: string;
          };
          Insert: {
            id?: number;
            name: string;
            email: string;
            phone?: string | null;
            company?: string | null;
            service?: string | null;
            message: string;
            created_at?: string;
          };
          Update: {
            id?: number;
            name?: string;
            email?: string;
            phone?: string | null;
            company?: string | null;
            service?: string | null;
            message?: string;
            created_at?: string;
          };
        };
        job_applications: {
          Row: {
            id: number;
            name: string;
            email: string;
            phone: string | null;
            position: string;
            resume_url: string | null;
            cover_letter: string | null;
            created_at: string;
          };
          Insert: {
            id?: number;
            name: string;
            email: string;
            phone?: string | null;
            position: string;
            resume_url?: string | null;
            cover_letter?: string | null;
            created_at?: string;
          };
          Update: {
            id?: number;
            name?: string;
            email?: string;
            phone?: string | null;
            position?: string;
            resume_url?: string | null;
            cover_letter?: string | null;
            created_at?: string;
          };
        };
        newsletter_subscriptions: {
          Row: {
            id: number;
            email: string;
            status: string | null;
            created_at: string;
          };
          Insert: {
            id?: number;
            email: string;
            status?: string | null;
            created_at?: string;
          };
          Update: {
            id?: number;
            email?: string;
            status?: string | null;
            created_at?: string;
          };
        };
        activity_logs: {
          Row: {
            id: number;
            user_id: string | null;
            action: string;
            target_type: string | null;
            target_id: number | null;
            metadata: Json | null;
            created_at: string;
          };
          Insert: {
            id?: number;
            user_id?: string | null;
            action: string;
            target_type?: string | null;
            target_id?: number | null;
            metadata?: Json | null;
            created_at?: string;
          };
          Update: {
            id?: number;
            user_id?: string | null;
            action?: string;
            target_type?: string | null;
            target_id?: number | null;
            metadata?: Json | null;
            created_at?: string;
          };
        };
      };
      Views: {
        [_ in never]: never;
      };
      Functions: {
        [_ in never]: never;
      };
      Enums: {
        [_ in never]: never;
      };
      CompositeTypes: {
        [_ in never]: never;
      };
    };
  }
}

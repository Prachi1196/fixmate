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
  public: {
    Tables: {
      bookings: {
        Row: {
          address: Json
          created_at: string | null
          description: string | null
          estimated_price: number | null
          final_price: number | null
          id: string
          notes: string | null
          payment_status: string | null
          scheduled_date: string
          scheduled_time: string
          service_type: string
          status: string | null
          technician_id: string | null
          technician_rate: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          address: Json
          created_at?: string | null
          description?: string | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          scheduled_date: string
          scheduled_time: string
          service_type: string
          status?: string | null
          technician_id?: string | null
          technician_rate?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: Json
          created_at?: string | null
          description?: string | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          scheduled_date?: string
          scheduled_time?: string
          service_type?: string
          status?: string | null
          technician_id?: string | null
          technician_rate?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians_public"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          images: string[] | null
          project_date: string | null
          service_type: string
          technician_id: string
          title: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          project_date?: string | null
          service_type: string
          technician_id: string
          title: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          project_date?: string | null
          service_type?: string
          technician_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "portfolio_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portfolio_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians_public"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          booking_id: string
          created_at: string | null
          helpful_count: number | null
          id: string
          rating: number
          response_from_technician: string | null
          review_text: string | null
          technician_id: string
          user_id: string
        }
        Insert: {
          booking_id: string
          created_at?: string | null
          helpful_count?: number | null
          id?: string
          rating: number
          response_from_technician?: string | null
          review_text?: string | null
          technician_id: string
          user_id: string
        }
        Update: {
          booking_id?: string
          created_at?: string | null
          helpful_count?: number | null
          id?: string
          rating?: number
          response_from_technician?: string | null
          review_text?: string | null
          technician_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians_public"
            referencedColumns: ["id"]
          },
        ]
      }
      technicians: {
        Row: {
          availability_schedule: Json | null
          background_check_status: string | null
          bio: string | null
          business_name: string | null
          certifications: string[] | null
          completed_jobs: number | null
          created_at: string | null
          experience_years: number | null
          full_name: string | null
          hourly_rate: number
          id: string
          insurance_verified: boolean | null
          is_active: boolean | null
          is_verified: boolean | null
          location: string | null
          mobile_number: string | null
          profile_picture: string | null
          rating_average: number | null
          response_time_avg: number | null
          sample_work_images: string[] | null
          service_area_cities: string[] | null
          service_area_radius_km: number | null
          services: string[]
          total_jobs: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          availability_schedule?: Json | null
          background_check_status?: string | null
          bio?: string | null
          business_name?: string | null
          certifications?: string[] | null
          completed_jobs?: number | null
          created_at?: string | null
          experience_years?: number | null
          full_name?: string | null
          hourly_rate: number
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_verified?: boolean | null
          location?: string | null
          mobile_number?: string | null
          profile_picture?: string | null
          rating_average?: number | null
          response_time_avg?: number | null
          sample_work_images?: string[] | null
          service_area_cities?: string[] | null
          service_area_radius_km?: number | null
          services: string[]
          total_jobs?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          availability_schedule?: Json | null
          background_check_status?: string | null
          bio?: string | null
          business_name?: string | null
          certifications?: string[] | null
          completed_jobs?: number | null
          created_at?: string | null
          experience_years?: number | null
          full_name?: string | null
          hourly_rate?: number
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_verified?: boolean | null
          location?: string | null
          mobile_number?: string | null
          profile_picture?: string | null
          rating_average?: number | null
          response_time_avg?: number | null
          sample_work_images?: string[] | null
          service_area_cities?: string[] | null
          service_area_radius_km?: number | null
          services?: string[]
          total_jobs?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      reviews_public: {
        Row: {
          created_at: string | null
          helpful_count: number | null
          id: string | null
          rating: number | null
          response_from_technician: string | null
          review_text: string | null
          technician_id: string | null
        }
        Insert: {
          created_at?: string | null
          helpful_count?: number | null
          id?: string | null
          rating?: number | null
          response_from_technician?: string | null
          review_text?: string | null
          technician_id?: string | null
        }
        Update: {
          created_at?: string | null
          helpful_count?: number | null
          id?: string | null
          rating?: number | null
          response_from_technician?: string | null
          review_text?: string | null
          technician_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians_public"
            referencedColumns: ["id"]
          },
        ]
      }
      technicians_public: {
        Row: {
          background_check_status: string | null
          bio: string | null
          business_name: string | null
          certifications: string[] | null
          completed_jobs: number | null
          created_at: string | null
          experience_years: number | null
          hourly_rate: number | null
          id: string | null
          insurance_verified: boolean | null
          is_active: boolean | null
          is_verified: boolean | null
          profile_picture: string | null
          rating_average: number | null
          response_time_avg: number | null
          sample_work_images: string[] | null
          service_area_cities: string[] | null
          service_area_radius_km: number | null
          services: string[] | null
          total_jobs: number | null
        }
        Insert: {
          background_check_status?: string | null
          bio?: string | null
          business_name?: string | null
          certifications?: string[] | null
          completed_jobs?: number | null
          created_at?: string | null
          experience_years?: number | null
          hourly_rate?: number | null
          id?: string | null
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_verified?: boolean | null
          profile_picture?: string | null
          rating_average?: number | null
          response_time_avg?: number | null
          sample_work_images?: string[] | null
          service_area_cities?: string[] | null
          service_area_radius_km?: number | null
          services?: string[] | null
          total_jobs?: number | null
        }
        Update: {
          background_check_status?: string | null
          bio?: string | null
          business_name?: string | null
          certifications?: string[] | null
          completed_jobs?: number | null
          created_at?: string | null
          experience_years?: number | null
          hourly_rate?: number | null
          id?: string | null
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_verified?: boolean | null
          profile_picture?: string | null
          rating_average?: number | null
          response_time_avg?: number | null
          sample_work_images?: string[] | null
          service_area_cities?: string[] | null
          service_area_radius_km?: number | null
          services?: string[] | null
          total_jobs?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "technician"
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
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "technician"],
    },
  },
} as const

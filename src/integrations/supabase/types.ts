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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      app_feature_flags: {
        Row: { key: string; enabled: boolean; updated_by: string | null; updated_at: string }
        Insert: { key: string; enabled?: boolean; updated_by?: string | null; updated_at?: string }
        Update: { key?: string; enabled?: boolean; updated_by?: string | null; updated_at?: string }
        Relationships: []
      }
      activity_overrides: {
        Row: { activity_id: string; title: string; summary: string; people: string; duration: string; objective: string; materials: string; free: string; steps: string[]; tip: string; updated_by: string; updated_at: string }
        Insert: { activity_id: string; title: string; summary: string; people: string; duration: string; objective: string; materials: string; free: string; steps: string[]; tip: string; updated_by: string; updated_at?: string }
        Update: { activity_id?: string; title?: string; summary?: string; people?: string; duration?: string; objective?: string; materials?: string; free?: string; steps?: string[]; tip?: string; updated_by?: string; updated_at?: string }
        Relationships: []
      }
      daily_challenge_overrides: {
        Row: { challenge_id: number; title: string; theme: string; verse: string; reflection: string; action: string; prayer: string; updated_by: string; updated_at: string }
        Insert: { challenge_id: number; title: string; theme: string; verse: string; reflection: string; action: string; prayer: string; updated_by: string; updated_at?: string }
        Update: { challenge_id?: number; title?: string; theme?: string; verse?: string; reflection?: string; action?: string; prayer?: string; updated_by?: string; updated_at?: string }
        Relationships: []
      }
      faith_tip_overrides: {
        Row: { tip_id: number; title: string; summary: string; reflection: string; action: string; reference: string | null; updated_by: string; updated_at: string }
        Insert: { tip_id: number; title: string; summary: string; reflection: string; action: string; reference?: string | null; updated_by: string; updated_at?: string }
        Update: { tip_id?: number; title?: string; summary?: string; reflection?: string; action?: string; reference?: string | null; updated_by?: string; updated_at?: string }
        Relationships: []
      }
      admin_quiz_questions: {
        Row: { id: string; question: string; options: string[]; answer: number; category: "Conhecimentos gerais" | "Bíblia" | "Pegadinhas"; difficulty: "Fácil" | "Médio" | "Difícil"; reference: string | null; explanation: string; reflection: string | null; active: boolean; created_by: string; created_at: string; updated_at: string }
        Insert: { id?: string; question: string; options: string[]; answer: number; category: "Conhecimentos gerais" | "Bíblia" | "Pegadinhas"; difficulty: "Fácil" | "Médio" | "Difícil"; reference?: string | null; explanation: string; reflection?: string | null; active?: boolean; created_by: string; created_at?: string; updated_at?: string }
        Update: { id?: string; question?: string; options?: string[]; answer?: number; category?: "Conhecimentos gerais" | "Bíblia" | "Pegadinhas"; difficulty?: "Fácil" | "Médio" | "Difícil"; reference?: string | null; explanation?: string; reflection?: string | null; active?: boolean; created_by?: string; created_at?: string; updated_at?: string }
        Relationships: []
      }
      announcements: {
        Row: { id: string; title: string; body: string; published: boolean; created_by: string; created_at: string }
        Insert: { id?: string; title: string; body: string; published?: boolean; created_by: string; created_at?: string }
        Update: { id?: string; title?: string; body?: string; published?: boolean; created_by?: string; created_at?: string }
        Relationships: []
      }
      admin_change_logs: {
        Row: { id: number; actor_id: string; action: "insert" | "update" | "delete"; entity_type: string; entity_id: string; label: string; created_at: string }
        Insert: { id?: number; actor_id: string; action: "insert" | "update" | "delete"; entity_type: string; entity_id: string; label: string; created_at?: string }
        Update: { id?: number; actor_id?: string; action?: "insert" | "update" | "delete"; entity_type?: string; entity_id?: string; label?: string; created_at?: string }
        Relationships: []
      }
      member_journey_goals: {
        Row: { id: string; user_id: string; title: string; area: "espiritualidade" | "aprendizado" | "servico" | "desenvolvimento"; target: string; completed: boolean; created_at: string; updated_at: string }
        Insert: { id?: string; user_id: string; title: string; area: "espiritualidade" | "aprendizado" | "servico" | "desenvolvimento"; target?: string; completed?: boolean; created_at?: string; updated_at?: string }
        Update: { id?: string; user_id?: string; title?: string; area?: "espiritualidade" | "aprendizado" | "servico" | "desenvolvimento"; target?: string; completed?: boolean; created_at?: string; updated_at?: string }
        Relationships: []
      }
      member_activity_events: {
        Row: { id: number; user_id: string; event_type: string; reference_id: string; created_at: string }
        Insert: { id?: number; user_id: string; event_type: string; reference_id?: string; created_at?: string }
        Update: { id?: number; user_id?: string; event_type?: string; reference_id?: string; created_at?: string }
        Relationships: []
      }
      material_access: {
        Row: {
          material_id: string
          scope: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          material_id: string
          scope: string
          user_id: string
        }
        Update: {
          material_id?: string
          scope?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_access_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id: string
          name?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      replace_material_access: {
        Args: { activity_ids: string[]; target_user: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "user"],
    },
  },
} as const

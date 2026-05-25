export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export default interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          first_name: string
          last_name: string
          role: 'landlord' | 'tenant'
          phone: string | null
          whatsapp: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          first_name: string
          last_name: string
          role: 'landlord' | 'tenant'
          phone?: string | null
          whatsapp?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string
          last_name?: string
          role?: 'landlord' | 'tenant'
          phone?: string | null
          whatsapp?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      properties: {
        Row: {
          id: string
          title: string
          description: string
          price: number
          location: string
          landlord_id: string
          bedrooms: number | null
          bathrooms: number | null
          area: number | null
          images: string[] | null
          amenities: string[] | null
          available: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          price: number
          location: string
          landlord_id: string
          bedrooms?: number | null
          bathrooms?: number | null
          area?: number | null
          images?: string[] | null
          amenities?: string[] | null
          available?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          price?: number
          location?: string
          landlord_id?: string
          bedrooms?: number | null
          bathrooms?: number | null
          area?: number | null
          images?: string[] | null
          amenities?: string[] | null
          available?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string
          amount: number
          plan: 'landlord_one_time' | 'tenant_monthly'
          status: 'pending' | 'completed' | 'failed'
          reference: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          amount: number
          plan: 'landlord_one_time' | 'tenant_monthly'
          status?: 'pending' | 'completed' | 'failed'
          reference: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          amount?: number
          plan?: 'landlord_one_time' | 'tenant_monthly'
          status?: 'pending' | 'completed' | 'failed'
          reference?: string
          created_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          property_id: string
          user_id: string
          rating: number
          comment: string
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          user_id: string
          rating: number
          comment: string
          created_at?: string
        }
        Update: {
          id?: string
          property_id?: string
          user_id?: string
          rating?: number
          comment?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'landlord' | 'tenant'
      payment_status: 'pending' | 'completed' | 'failed'
      payment_plan: 'landlord_one_time' | 'tenant_monthly'
    }
  }
}
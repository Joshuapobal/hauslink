// @/lib/api/ApiClient.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import { User, Session, SupabaseClient } from '@supabase/supabase-js'
import { supabaseClient } from '@/lib/supabase/client'
import { supabaseServer } from '@/lib/supabase/server'
import supabaseAdmin from '@/lib/supabase/admins'

export type ClientType = 'browser' | 'server' | 'admin'

// ============= TYPES MATCHING YOUR SCHEMA =============

export interface UserProfile {
  id: string
  email: string
  full_name: string
  first_name?: string
  last_name?: string
  role: 'tenant' | 'landlord' | 'admin' | 'property_manager'
  phone_number?: string
  whatsapp_number?: string
  phone_country?: 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD'
  avatar_url?: string
  kyc_verified?: boolean
  is_active?: boolean
  created_at?: string
  updated_at?: string
}

export interface Property {
  id: string
  name: string
  description?: string
  property_type: 'apartment' | 'house' | 'commercial' | 'land' | 'villa' | 'townhouse' | 'studio'
  country: 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD'
  city: string
  district?: string
  address?: string
  landlord_id: string
  total_units?: number
  amenities?: any
  images?: string[]
  is_published?: boolean
  is_featured?: boolean
  rating_avg?: number
  created_at?: string
  updated_at?: string
}

export interface Unit {
  id: string
  property_id: string
  unit_number: string
  bedrooms: number
  bathrooms: number
  rent_amount: number
  deposit_amount?: number
  currency?: string
  is_available: boolean
  is_occupied: boolean
  images?: string[]
  features?: string[]
  property?: Property
}

export interface PropertyFilters {
  country?: string
  city?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  property_type?: string
  landlord_id?: string
  limit?: number
  offset?: number
}

export class ApiClient {
  private static instances: Map<ClientType, ApiClient> = new Map()
  private clientType: ClientType

  private constructor(clientType: ClientType) {
    this.clientType = clientType
  }

  static getInstance(clientType: ClientType = 'browser'): ApiClient {
    if (!ApiClient.instances.has(clientType)) {
      ApiClient.instances.set(clientType, new ApiClient(clientType))
    }
    return ApiClient.instances.get(clientType)!
  }

  private async getSupabaseClient(): Promise<SupabaseClient> {
    switch (this.clientType) {
      case 'admin':
        return supabaseAdmin()
      case 'server':
        return await supabaseServer()
      default:
        return supabaseClient()
    }
  }

  async getSupabase(): Promise<SupabaseClient> {
    return await this.getSupabaseClient()
  }

  // ============= AUTHENTICATION METHODS =============

  async signUp(email: string, password: string, userData?: Record<string, any>) {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: userData }
    })
    if (error) throw error
    return data
  }

  async signIn(email: string, password: string) {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  }

  async signOut(): Promise<void> {
    const supabase = await this.getSupabaseClient()
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async getCurrentUser(): Promise<User | null> {
    const supabase = await this.getSupabaseClient()
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  }

  async getSession(): Promise<Session | null> {
    const supabase = await this.getSupabaseClient()
    const { data: { session }, error } = await supabase.auth.getSession()
    if (error) throw error
    return session
  }

  // ============= PROFILE METHODS =============

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) throw error
    return data
  }

  async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  // ============= PROPERTY METHODS =============

  async getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
    const supabase = await this.getSupabaseClient()
    let query = supabase
      .from('properties')
      .select(`
        *,
        landlord:profiles!properties_landlord_id_fkey (
          id,
          full_name,
          email,
          phone_number,
          avatar_url
        )
      `)
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (filters.country) {
      query = query.eq('country', filters.country)
    }
    if (filters.city) {
      query = query.ilike('city', `%${filters.city}%`)
    }
    if (filters.property_type) {
      query = query.eq('property_type', filters.property_type)
    }
    if (filters.landlord_id) {
      query = query.eq('landlord_id', filters.landlord_id)
    }
    if (filters.limit) {
      query = query.limit(filters.limit)
    }
    if (filters.offset && filters.limit) {
      query = query.range(filters.offset, filters.offset + filters.limit - 1)
    }

    const { data, error } = await query
    if (error) throw error
    return data || []
  }

  async getProperty(id: string): Promise<Property | null> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('properties')
      .select(`
        *,
        landlord:profiles!properties_landlord_id_fkey (
          id,
          full_name,
          email,
          phone_number,
          avatar_url,
          role
        ),
        units:units (
          id,
          unit_number,
          bedrooms,
          bathrooms,
          rent_amount,
          is_available
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  }

  async createProperty(propertyData: Omit<Property, 'id' | 'created_at' | 'updated_at'>): Promise<Property> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('properties')
      .insert([{
        ...propertyData,
        is_published: propertyData.is_published ?? true
      }])
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  async updateProperty(id: string, updates: Partial<Property>): Promise<Property> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('properties')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  async deleteProperty(id: string): Promise<boolean> {
    const supabase = await this.getSupabaseClient()
    const { error } = await supabase.from('properties').delete().eq('id', id)
    if (error) throw error
    return true
  }

  // ============= UNIT METHODS =============

  async getUnits(propertyId?: string, filters?: { minRent?: number; maxRent?: number; bedrooms?: number }): Promise<Unit[]> {
    const supabase = await this.getSupabaseClient()
    let query = supabase
      .from('units')
      .select(`
        *,
        property:properties (
          id,
          name,
          city,
          country
        )
      `)
      .eq('is_available', true)
      .order('rent_amount', { ascending: true })

    if (propertyId) {
      query = query.eq('property_id', propertyId)
    }
    if (filters?.minRent) {
      query = query.gte('rent_amount', filters.minRent)
    }
    if (filters?.maxRent) {
      query = query.lte('rent_amount', filters.maxRent)
    }
    if (filters?.bedrooms) {
      query = query.eq('bedrooms', filters.bedrooms)
    }

    const { data, error } = await query
    if (error) throw error
    return data || []
  }

  async getUnit(id: string): Promise<Unit | null> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('units')
      .select(`
        *,
        property:properties (*)
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  }

  async createUnit(unitData: Omit<Unit, 'id' | 'created_at' | 'updated_at' | 'property'>): Promise<Unit> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('units')
      .insert([unitData])
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  async updateUnit(id: string, updates: Partial<Unit>): Promise<Unit> {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('units')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  async deleteUnit(id: string): Promise<boolean> {
    const supabase = await this.getSupabaseClient()
    const { error } = await supabase.from('units').delete().eq('id', id)
    if (error) throw error
    return true
  }

  // ============= APPLICATION METHODS =============

  async createApplication(applicationData: {
    unit_id: string
    tenant_id: string
    cover_letter?: string
    monthly_income?: number
    employment_status?: string
    employer_name?: string
    job_title?: string
    move_in_date?: string
  }) {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('applications')
      .insert([applicationData])
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  async getApplications(userId: string, role: 'tenant' | 'landlord') {
    const supabase = await this.getSupabaseClient()
    let query = supabase
      .from('applications')
      .select(`
        *,
        unit:units (
          *,
          property:properties (*)
        )
      `)

    if (role === 'tenant') {
      query = query.eq('tenant_id', userId)
    } else if (role === 'landlord') {
      query = query.eq('unit.property.landlord_id', userId)
    }

    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) throw error
    return data
  }

  async updateApplicationStatus(applicationId: string, status: string, reviewNotes?: string) {
    const supabase = await this.getSupabaseClient()
    const { data, error } = await supabase
      .from('applications')
      .update({ 
        status, 
        reviewed_at: new Date().toISOString(),
        approval_notes: reviewNotes 
      })
      .eq('id', applicationId)
      .select()
      .single()
    
    if (error) throw error
    return data
  }

  // ============= HELPER METHODS =============

  async isAuthenticated(): Promise<boolean> {
    const session = await this.getSession()
    return !!session
  }

  async getUserRole(): Promise<string | null> {
    const user = await this.getCurrentUser()
    if (!user) return null
    
    const profile = await this.getUserProfile(user.id)
    return profile?.role || null
  }

  async isLandlord(): Promise<boolean> {
    const role = await this.getUserRole()
    return role === 'landlord'
  }

  async isTenant(): Promise<boolean> {
    const role = await this.getUserRole()
    return role === 'tenant'
  }

  async isAdmin(): Promise<boolean> {
    const role = await this.getUserRole()
    return role === 'admin'
  }
}

// Export convenience instances
export const apiClient = ApiClient.getInstance('browser')
export const apiServerClient = ApiClient.getInstance('server')
export const apiAdminClient = ApiClient.getInstance('admin')
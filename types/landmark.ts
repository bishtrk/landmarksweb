export interface Landmark {
  title: string
  type: "natural" | "manmade"
  description: string
  about: string
  category: string
  unesco_world_heritage: boolean
  nearest_transport: string
  official_website: string
  accessibility: {
    wheelchair_accessible: boolean
    braille_signage: boolean
  }
  best_time_to_visit: string
  tags: string[]
  popularity_score: number
  parking_info: string
  style_or_period: string
  location: {
    address: {
      street: string
      city: string
      region: string
      postal_code: string
      country: string
    }
    coordinates: {
      latitude: number
      longitude: number
    }
  }
  opening_hours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
    free_entry_day?: string
  }
  ticket_price: {
    adult: number
    child: number
    currency: string
  }
  affiliate_links: Array<{
    title: string
    link: string
  }>
  visitor_tips: string[]
  history: string
  why_visit: string
  my_experience: string
  duration_of_visit: string
  visitor_reviews: Array<{
    title: string
    description: string
  }>
}

export interface LandmarkData {
  landmarks: Landmark[]
}

export interface Location {
  name: string
  type: "continent" | "country" | "state" | "city"
  landmarks: string[]
  subLocations?: string[]
  description?: string
}

export interface BreadcrumbItem {
  label: string
  href: string
  isActive?: boolean
}

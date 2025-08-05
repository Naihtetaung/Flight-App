
import { create } from 'zustand'
import axios from 'axios'

export interface CityResult {
    __typename: 'SearchLocation'
    id: number
    name: string
    city: string
    cityCode: string
    iataCode: string
    country: string
    countryCode: string
    continent: string
    continentCode: string
    state: string
    type: 'CITY' | 'AIRPORT'
    multipleAirports: boolean
  }
  type SearchType = 'search-oneway' | 'search-return'
  type FlightSearchParams = {
    search: SearchType
    fromId: string
    toId: string
    departDate: string
    returnDate?: string // optional for oneway
    cabinClass: string
    numberOfStops: string
  }

interface FlightSearchStore {
  selected: string
  departCity: string
  arrivalCity: string
  results: CityResult[]
  flightData: any
  isLoading: boolean
  error: string | null
  setSelected: (value: string) => void
  setDepartCity: (value: string) => void
  setArrivalCity: (value: string) => void
  fetchCityResults: (query: string) => Promise<void>
  clearResults: () => void,
  searchFlights: (params: FlightSearchParams) => Promise<void>
}

export const useFlightSearchStore = create<FlightSearchStore>((set) => ({
  selected: 'oneway',
  departCity: '',
  arrivalCity: '',
  results: [],
  flightData: [],
  isLoading: false,
  error: '',

  setSelected: (value) => set({ selected: value }),
  setDepartCity: (value) => set({ departCity: value }),
  setArrivalCity: (value) => set({ arrivalCity: value }),
  clearResults: () => set({ results: [] }),

  fetchCityResults: async (query) => {
    if (!query) return set({ results: [] })

    set({ isLoading: true })

    try {
      const res = await fetch(
        `https://booking-com18.p.rapidapi.com/flights/auto-complete?query=${encodeURIComponent(query)}`,
        {
          headers: {
            'x-rapidapi-host': 'booking-com18.p.rapidapi.com',
            'x-rapidapi-key': '820f46e9b2mshd4f5c45ca0c4989p19edc1jsna517c97909e2',
          },
        }
      )

      const data = await res.json()
      set({ results: data.data || [] })
    } catch (error) {
      console.error('API error:', error)
      set({ results: [] })
    } finally {
      set({ isLoading: false })
    }
  },
  searchFlights: async ({
    search,
    fromId,
    toId,
    departDate,
    returnDate,
    cabinClass,
    numberOfStops,
  }) => {
    set({ isLoading: true, error: null })

    const endpoint =
      search === 'search-oneway'
        ? 'https://booking-com18.p.rapidapi.com/flights/search-oneway'
        : 'https://booking-com18.p.rapidapi.com/flights/search-return'

    const params =
      search === 'search-oneway'
        ? { fromId, toId, departureDate: departDate, cabinClass, numberOfStops }
        : {
            fromId,
            toId,
            departureDate: departDate,
            returnDate,
            cabinClass,
            numberOfStops,
          }

    try {
      console.log('Submitted Search Data:', {
        search,
        fromId,
        toId,
        departDate,
        returnDate,
        cabinClass,
        numberOfStops,
      })

      const response = await axios.get(endpoint, {
        params,
        headers: {
          'x-rapidapi-host': 'booking-com18.p.rapidapi.com',
          'x-rapidapi-key': '820f46e9b2mshd4f5c45ca0c4989p19edc1jsna517c97909e2',
        },
      })
      set({ flightData: response.data?.data?.flights, isLoading: false})
    } catch (err: any) {
      set({
        error: err.response?.data?.message || 'Flight search failed',
        isLoading: false,
      })
      console.error('Flight search error:', err)
    }
  }
}))

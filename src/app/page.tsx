'use client'

import { Input } from './components/ui/Input'
import { Button } from './components/ui/Button'
import React, { useEffect, useRef, useState } from 'react'
import { Datepicker } from './components/ui/Datepicker'
import { Label } from './components/ui/Label'
import { useFlightSearchStore } from '@/stores/useSearchStore'
import FlightCard from './components/ui/FlightCard'

export default function FlightSearchForm() {
  const {
    selected,
    departCity,
    arrivalCity,
    results,
    isLoading,
    setSelected,
    setDepartCity,
    setArrivalCity,
    fetchCityResults,
    clearResults,
    searchFlights,
    flightData
  } = useFlightSearchStore()
  const [departDate, setDepartDate] = useState<Date | undefined>(new Date())
  const [returnDate, setReturnDate] = useState<Date | undefined>(new Date())
  const [seatCount, setSeatCount] = useState('1')
  const [activeField, setActiveField] = useState<'depart' | 'arrival' | null>(null)
  const isSelectingRef = useRef(false)
  const handleCitySelect = (cityName: string) => {
    isSelectingRef.current = true
    setDepartCity(cityName)
    clearResults()
    setActiveField(null)
  }
  
  const handleArrivalCitySelect = (cityName: string) => {
    isSelectingRef.current = true
    setArrivalCity(cityName)
    clearResults()
    setActiveField(null)
  }
  
const formatDate = (date: Date | undefined) => {
  if (!date) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const handleSearch = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    const results = await searchFlights({
      search: selected === 'oneway' ? 'search-oneway' : 'search-return',
      fromId: departCity,
      toId: arrivalCity,
      departDate: formatDate(departDate),
      returnDate: selected === 'roundtrip' ? formatDate(returnDate) : undefined,
      cabinClass: 'ECONOMY',
      numberOfStops: 'nonstop_flights',
    })
  } catch (error) {
    console.error('Search failed', error)
  }
}

useEffect(() => {
  const timeout = setTimeout(() => {
    if (isSelectingRef.current) {
      isSelectingRef.current = false
      return
    }

    if (activeField === 'depart' && departCity) {
      fetchCityResults(departCity)
    } else if (activeField === 'arrival' && arrivalCity) {
      fetchCityResults(arrivalCity)
    }
  }, 400)

  return () => clearTimeout(timeout)
}, [departCity, arrivalCity, activeField, fetchCityResults])

  return (
    <section id="home" className='w-full'>
      <form
        onSubmit={handleSearch}
        className="bg-white mt-20 w-full rounded-sm border text-gray border-b-2"
      >
        <div className="bg-gray-100 p-4 gap-4">
      <label
        className={`px-4 py-2 rounded cursor-pointer ${
          selected === "oneway" ? "bg-white shadow" : "bg-gray-100"
        }`}
      >
        <input
          type="radio"
          name="trip"
          value="oneway"
          checked={selected === "oneway"}
          onChange={() => setSelected("oneway")}
          className="hidden"
        />
        Oneway
      </label>

      <label
        className={`px-4 py-2 rounded cursor-pointer ${
          selected === "roundtrip" ? "bg-white shadow" : "bg-gray-100"
        }`}
      >
        <input
          type="radio"
          name="trip"
          value="roundtrip"
          checked={selected === "roundtrip"}
          onChange={() => setSelected("roundtrip")}
          className="hidden"
        />
        Roundtrip
      </label>
    </div>
        <div className="flex flex-col lg:grid grid-cols-18 gap-4 p-4 items-end">
          {/* Departure City */}
          <div className="w-full relative col-span-3 flex flex-col">
            <Label>Departure</Label>
            <Input
              placeholder="City or Airport"
              className="h-10 mt-2"
              value={departCity}
              onFocus={() => setActiveField('depart')}
              onChange={(e) => setDepartCity(e.target.value)}
            />
            {departCity && activeField === 'depart' && (
            <ul className="absolute top-12 z-10 w-full bg-white border mt-4 rounded shadow max-h-60 overflow-auto">
              {results.map((item, index) => (
                <li
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {handleCitySelect(item.iataCode)}}
                >
                  <span className="font-medium">{item.name}</span>{' '}
                  <span className="text-gray-500 text-sm">({item.iataCode})</span>
                </li>
              ))}
            </ul>
            )}
          </div>

          {/* Arrival City */}
          <div className="w-full relative col-span-3 flex flex-col">
          <Label>Arrival</Label>
            <Input
              placeholder="City or Airport"
              className="h-10 mt-2"
              value={arrivalCity}
              onFocus={() => setActiveField('arrival')}
              onChange={(e) => setArrivalCity(e.target.value)}
            />
            {arrivalCity && activeField === 'arrival' && (
              <ul className="absolute top-12 z-10 w-full bg-white border mt-4 rounded shadow max-h-60 overflow-auto">
                {results.map((item, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {handleArrivalCitySelect(item.iataCode)}}
                  >
                    <span className="font-medium">{item.name}</span>{' '}
                    <span className="text-gray-500 text-sm">({item.iataCode})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Depart Date */}
          <div className="w-full col-span-3 flex flex-col">
            <Datepicker
              label='Depart Date'
              date={departDate}
              onChange={setDepartDate}
            />
          </div>
          <div className="w-full col-span-3 flex flex-col">  
            <Datepicker
              label='Arrival Date'
              date={returnDate}
              onChange={setReturnDate}
            />
          </div>
          <div className="w-full col-span-3 flex flex-col">
            <Label>Seat</Label>
            <Input
              placeholder="Number of passengers"
              className="h-10 mt-2"
              value={seatCount}
              onChange={(e) => setSeatCount(e.target.value)}
            />
          </div>
          <div className="w-full col-span-3 flex items-end">
            <Button type="submit" className="w-full h-10 bg-blue-500">Search</Button>
          </div>
        </div>
        </form>
        <FlightCard/>
    </section>
  )
}

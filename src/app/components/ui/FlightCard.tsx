import React from 'react'
import { Button } from './Button'
import { useFlightSearchStore } from '@/stores/useSearchStore'
import { formatDuration } from '@/lib/formatDuration'
import { formatUSD } from '@/lib/formatUsd'

const FlightCard = () => {
  const { flightData, isLoading } = useFlightSearchStore()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <p className="text-lg font-medium text-gray-500">Loading flights...</p>
      </div>
    )
  }

  if (!flightData.length) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <p className="text-lg font-medium text-gray-500">No flights found.</p>
      </div>
    )
  }

  return (
    <section id="flights">
    {flightData.map((item: any, index: any) => (
      <div
        key={index}
        className='items-center flex flex-row justify-between lg:grid bg-white rounded-sm shadow-md p-4 mx-auto lg:mx-12 mt-4 grid-cols-13 gap-4'
      >
        <div className='col-span-2 flex flex-col items-center font-semibold text-xl'>
          {item.bounds[0].segments[0].operatingCarrier.name}
        </div>
        <div className='col-span-3 flex flex-col items-end'>
          <span className='flex flex-row gap-1'>
            <p className='text-lg text-gray-900'>{item.bounds[0].segments[0].origin.airportCode}</p>
            <p className='text-lg font-semibold'>{item.bounds[0].segments[0].departuredAt}</p>
          </span>
          <p className='text-base font-semibold'>{item.bounds[0].segments[0].origin.cityName}</p>
          <p className='text-base font-normal'>{item.bounds[0].segments[0].origin.airportName}</p>
        </div>
        <div className='col-span-3 flex flex-col items-center'>
          <p className='text-sm font-normal'>{formatDuration(item.bounds[0].segments[0].duration)}</p>
          <div className='text-gray-900 border border-b-2 w-full'></div>
          <p className='text-green-900 textbound-sm'>{item.type}</p>
        </div>          
        <div className='col-span-3 flex flex-col items-start'>
          <span className='flex flex-row gap-1'>
            <p className='text-lg font-semibold'>{item.bounds[0].segments[0].arrivedAt}</p>
            <p className='text-lg text-gray-900'>{item.bounds[0].segments[0].destination.airportCode}</p>
          </span>
          <p className='text-base font-semibold'>{item.bounds[0].segments[0].destination.cityName}</p>
          <p className='text-base font-normal'>{item.bounds[0].segments[0].destination.airportName}</p>
        </div>
        <div className='col-span-2 flex flex-col items-start font-semibold text-xl'>
          {formatUSD(item.travelerPrices[0].price.price.value)}
          <p className='text-red-500 text-base'>{item.bounds[0].segments[0].segmentDetails[0].numberOfSeatsLeft} seat left</p>
          <Button variant="default" size="default" className='w-full bg-blue-500'>Select</Button>
        </div>
      </div>
    ))
    }
    </section>
  )
}

export default FlightCard
import React from 'react'
import { Input } from './ui/Input'
import { Button } from './ui/Button'

const ContactCard = () => {
  return (
    <div className='flex flex-row items-center justify-end w-full h-12 mt-8 bg-white p-4'>
        <div className='flex flex-row gap-4'>
            <Input placeholder='Write a message...' className='w-auto bg-white'/><Button>Contact</Button>
        </div>
    </div>
  )
}

export default ContactCard
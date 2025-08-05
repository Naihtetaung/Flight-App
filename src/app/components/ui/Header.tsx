'use client'

import React, { useState } from 'react'
import { GiCommercialAirplane } from 'react-icons/gi';
import { IoReorderThreeSharp } from 'react-icons/io5';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from './DropdownMenu';

const Header: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('dashboard')

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setActivePage(id)
    }
  }

  const getNavItemStyles = (id: string) => {
    return {
      buttonClass: "flex flex-col items-center",
      labelClass: `text-sm font-medium ${
        activePage === id ? 'text-blue-500 underline' : 'text-gray'
      }`
    }
  }

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Flights', id: 'flights' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-300 bg-white shadow-gray-200">
      <div className='flex flex-row items-center justify-between px-4 h-16'>
        <span className='flex flex-row items-center gap-1 text-blue-500'>
          <GiCommercialAirplane />
          <h2 className='font-bold'>Flight</h2>
        </span>
        <div className="hidden md:flex items-center justify-between gap-4">
          {navItems.map(({ label, id }) => {
            const styles = getNavItemStyles(id)
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={styles.buttonClass}
              >
                <span className={styles.labelClass}>{label}</span>
              </button>
            )
          })}
        </div>

        {/* Dropdown Menu for small screens */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className='w-6 h-6 lg:hidden md:hidden sm:block'>
              <IoReorderThreeSharp />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mt-4 px-2" align="start">
            <DropdownMenuGroup>
              {navItems.map(({ label, id }) => (
                <DropdownMenuItem key={id} onClick={() => scrollToSection(id)}>
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}

export default Header

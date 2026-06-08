import React from 'react'
import { Navbar, SearchBar, TopBar } from './Header'

function MainHeader() {
  return (
    <div className='sticky top-0  z-50'>
        <TopBar/>
        <Navbar/>
        <SearchBar/>
    </div>
  )
}

export default MainHeader
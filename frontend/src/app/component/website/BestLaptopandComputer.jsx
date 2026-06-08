import React from 'react'
import TopSellPhone from './TopSellPhone'
import macbook from '../../../../public/frontendImages/macbook.png'
import mac from '../../../../public/frontendImages/mac.png'
import macPc from '../../../../public/frontendImages/macPc.png'


function BestLaptopandComputer() {
  return (
    <div className=''>
        <TopSellPhone key={macbook} redmi={macbook} iphone={mac} cardimg={macPc}/>
    </div>
  )
}

export default BestLaptopandComputer
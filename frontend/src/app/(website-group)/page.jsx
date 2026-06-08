import React from 'react'
import CategoryPopup from '../component/website/categoryPopup'
import { CategoryBrand } from '../component/website/categoryBrand'
import Deals from '../component/website/deals'
import PreOrderPopup from '../component/website/preOrderPopup'
import BestSeller from '../component/website/BestSeller'
import TopSellPhone from '../component/website/Topsell'
import BestLaptopandComputer from '../component/website/BestLaptopandComputer'
import Topsell from '../component/website/Topsell'
import AudioGaming from '../component/website/AudioGaming'
import Recentlyview from '../component/website/Recentlyview'

import OnlineMArket from '../component/website/OnlineMArket'

function page() {
  return (
    <div>
      <CategoryPopup/>
      
        <CategoryBrand/>
        <Deals/>
        <PreOrderPopup/>

        <BestSeller/>
        <Topsell/>
        <BestLaptopandComputer/>
        <AudioGaming/>
        <Recentlyview w="1300px"/>
        <OnlineMArket/>
      
    </div>
  )
}

export default page
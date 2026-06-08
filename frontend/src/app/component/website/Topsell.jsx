import React from 'react'
import TopSellPhone from './TopSellPhone'
import redmiNote from '../../../../public/frontendImages/redmiNote.png'
import iphone from '../../../../public/frontendImages/iphone.png'
import tablate from '../../../../public/frontendImages/tablate.png'

function Topsell() {
  return (
    <div>
        <TopSellPhone key={redmiNote} redmi={redmiNote} iphone={iphone} cardimg={tablate}/>
    </div>
  )
}

export default Topsell
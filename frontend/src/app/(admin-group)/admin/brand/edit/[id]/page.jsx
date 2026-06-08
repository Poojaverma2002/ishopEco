
import React from 'react'
import BrandAdd from '../../add/page'

async function page({params}) {
    // console.log(params)
    const {id} = await params
    console.log(id)
    
  return (
    <BrandAdd id = {id}/>
  )
}

export default page
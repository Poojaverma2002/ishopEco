
import React from 'react'
import ColorAdd from '../../add/page'

async function page({params}) {
    // console.log(params)
    const {id} = await params
    console.log(id)
    
  return (
    <ColorAdd id = {id}/>
  )
}

export default page
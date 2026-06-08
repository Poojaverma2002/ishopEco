import AddUserForm from '@/app/component/admin/form'
import React from 'react'

async function page({params}) {
    // console.log(params)
    const {id} = await params
    console.log(id)
    
  return (
    <AddUserForm id = {id}/>
  )
}

export default page
import LoginPage from '@/app/component/website/com/LoginRegister'
import Register from '@/app/component/website/com/Register'
import React from 'react'

function page() {
  return (
    <div>
        <LoginPage login={<Register/>}/>
    </div>
  )
}

export default page
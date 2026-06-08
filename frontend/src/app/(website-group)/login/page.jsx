import Login from '@/app/component/website/com/Login'
import LoginPage from '@/app/component/website/com/LoginRegister'
import React from 'react'


function page() {
  return (
    <div>
        <LoginPage login={<Login/>}/>
        
    </div>
  )
}

export default page
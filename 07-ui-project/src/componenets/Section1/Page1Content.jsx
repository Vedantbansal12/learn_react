import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = () => {
  return (
    <div className='py-3 h-[90vh] items-center flex justify-between px-18 gap-10'>
      <LeftContent/>
      <RightContent/>
    </div>
  )
}

export default Page1Content

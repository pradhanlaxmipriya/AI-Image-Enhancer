import React from 'react'

function Loading() {
  return (
    <div className='flex justify-center items-center py-6 h-full '>
       <div className='border-blue-500 border-4 w-10 h-10 rounded-full animate-spin border-t-transparent'></div>
    </div>
  )
}

export default Loading

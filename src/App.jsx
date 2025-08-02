

import React from 'react'
import Home from './components/Home'

const App = () => {
  return (
    <div className='flex justify-center items-center flex-col min-h-screen py-8 px-4'>
     <div className='text-center mb-8 '>
      <h1 className='text-5xl font-bold text-gray-600 mb-3'>AI Image Enhancer</h1>
      <p>Upload your image and let AI enhance it in seconds.</p>
     </div>
      <Home/>
      <div className='text-lg text-gray-400'>
         powered By @AI
      </div>
    </div>
  )
}

export default App


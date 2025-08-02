import React from 'react'
import Loading from './Loading'

const ImagePreview = (props) => {
  return (
   <div className=' grid grid-cols-1 md:grid-cols-2 gap-4 mt-3'>
        {/* Its Orginal Image */}
      <div className='bg-white shadow-lg w-96 h-80 rounded-xl overflow-hidden'>
        <h2 className='text-xl font-semibold text-center text-white bg-gray-600 py-1'>Original Image </h2>

          {props.uploadImage ? <img src={props.uploadImage} alt="" className='w-full h-full overflow-hidden object-cover' /> :
                         <div className='flex items-center justify-center h-80 bg-gray-200'>No Image Selected</div> 
          }
           
         
      </div>
      {/* Its for Enhanced Image */}

        <div className='bg-white shadow-lg w-96 h-80 rounded-xl overflow-hidden'>
        <h2 className='text-xl font-semibold text-center text-white bg-blue-600 py-1'>Enhanced Image </h2>
           
            {!props.loading && props.enhancedImage &&( <img src={props.enhancedImage} alt="" className='w-full h-full object-cover' />) }
            
             {props.loading ? <Loading/>
               : <div className='flex items-center justify-center h-80 bg-gray-200'>No Enhanced Image </div>}            
            
         
         
      </div>

    </div>
  )
}

export default ImagePreview

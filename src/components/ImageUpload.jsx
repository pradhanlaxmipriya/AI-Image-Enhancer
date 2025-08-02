import React from 'react'


 const ImageUpload=(props)=>{
    
   const ShowImage=(e)=>{
      const file= e.target.files[0]
      if(file){
         props.UploadImageHandler(file)
      }
   }
        

  return (
    <div className='bg-white shadow-lg rounded-2xl p-6 w-full '>
     <label htmlFor="fileInput" className='cursor-pointer w-full block border-2 p-5  border-dashed border-gray-500 rounded-lg hover:border-blue-500 transition-all'>
      
        <input type="file"
         id='fileInput' 
         className='hidden'
          onChange={ShowImage} />

        <span className='text-gray-400 font-medium '>Click and drag to upload your image</span>
     </label>
    </div>
  )
}

export default ImageUpload

import React, { useState } from 'react'
import ImagePreview from './ImagePreview'
import ImageUpload from './ImageUpload'
import { enhancedImageApi } from '../../service/enhanceImageApi'

function Home() {
  const [uploadImage, setUploadImage]= useState(null)
  const [enhancedImage, setEnhancedImage]= useState(null)
  const [loading, setLoading]= useState(null)

  const UploadImageHandler= async (file)=>{
     setUploadImage(URL.createObjectURL(file));
     setLoading(true);
     //call api to enhance image
     try {
        const enHancedURL= await enhancedImageApi(file);
           setEnhancedImage(enHancedURL);
          setLoading(false)
        
     } catch (error) {
        console.log(error)
        alert("plesse try later")
     }
  }

  return (
        <div>
        <ImageUpload UploadImageHandler={UploadImageHandler}/>

      <ImagePreview
        loading={loading}
        enhancedImage={enhancedImage?.image}
        uploadImage={uploadImage}
      />

    </div>
  )
}

export default Home

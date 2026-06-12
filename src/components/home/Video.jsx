import React from 'react'

const Video = () => {
  const videoURL = "https://res.cloudinary.com/dcrpamvii/video/upload/v1781232057/video_lt79vc.mp4";
  return (
    <div className='h-full w-full'>
        <video className='h-full w-full object-cover' autoPlay loop muted playsInline src={videoURL}></video>
    </div>
  )
}

export default Video

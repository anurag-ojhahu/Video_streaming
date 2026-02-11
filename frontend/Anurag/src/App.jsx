import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import videoPlayer, { VideoJS } from './videoPlayer'
import { useRef } from 'react'
import { Type } from 'lucide-react'

function App() {
  const playerRef = useRef(null)
const videoLink = "http://localhost:8000/uploads/courses/ec6f02e3-4e9b-4581-ac98-118a73b29536/index.m3u8"

const videoplayerOptions = {
  controls:true,
  responsive:true,
  fluid:true,
  sources:[
    {
      src:videoLink,
      type:"application/x-mpegURL"
  
    }
    
  ]
}
  return (
    <>

   <div>
    <h1>Video Player</h1>

   </div>
   <VideoJS
   options ={videoplayerOptions}
   onReady = {handlePlayerReady}
   />

    </>
  )
}

export default App

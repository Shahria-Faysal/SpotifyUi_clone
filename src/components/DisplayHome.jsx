import React from 'react'
import Navbar from './Navbar'
import AlbumItem from './AlbumItem'
import { albumsData } from '../assets/assets'
import { songsData } from '../assets/assets'
import SongItem from './SongItem'

const DisplayHome = () => {
  return (
    <>
      <Navbar />
      <div>
        <div className='mb-4 ml-6'>
          <h1 className='my-5 font-bold text-2xl'>Featured Charrts</h1>
          <div className='flex overflow-auto'>
          {albumsData.map((item,index)=>(<AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}       
          </div>
        </div>
        <div className='mb-4 ml-6'>
          <h1 className='my-5 font-bold text-2xl'>Today's Best Hits</h1>
          <div className='flex overflow-auto'>
          {songsData.map((item,index)=>(<SongItem key={index} name={item.name} desc={item.desc} image={item.image} id={item.id} />))}      
          </div>
        </div>
      </div>
    </>
  )
}

export default DisplayHome

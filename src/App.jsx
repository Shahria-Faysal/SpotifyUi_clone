import Sidebar from './components/sidebar'
import Player from './components/Player'
import Display from './components/Display'
import { useContext } from 'react'
import {PlayerContext} from './Context/PlayerContext'


function App() {

  const {audioRef,track} = useContext(PlayerContext)

  return (
      <div className='h-screen bg-black'>
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
        <div className='h-[90%] flex'>
          <Sidebar />
          <Display />
        </div>
        <Player />
      </div>
  )
}

export default App

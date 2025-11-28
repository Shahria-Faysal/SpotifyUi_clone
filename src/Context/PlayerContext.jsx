import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {

    const audioRef = useRef()
    const seekBg = useRef()
    const seekBar = useRef()

    const [track,setTrack] = useState(songsData[0])
    const [playStatus, setPlayStatus] = useState(false)
    const [time, setTime] = useState({
        currentTime:{
            second:0,
            minute:0
        },
        totalTime:{
            second:0,
            minute:0
        }
    })

    const play = ()=> {
        audioRef.current.play();
        setPlayStatus(true)
    }

    const pause = ()=> {
        audioRef.current.pause();
        setPlayStatus(false)
    }


    const playWithId = (id) => {
        setTrack(songsData[id]);  // change track

        // wait for audio to load new track
        setTimeout(() => {
            audioRef.current.load();
            audioRef.current.play();
            setPlayStatus(true);
        }, 0);
    };


    const previous = async ()=> {
        if(track.id>0){
            await setTrack(songsData[track.id-1])
            await audioRef.current.play()
            setPlayStatus(true)
        }
    }


    const next = async ()=> {
        if(track.id < songsData.length-1){
            await setTrack(songsData[track.id+1])
            await audioRef.current.play()
            setPlayStatus(true)
        }
    }


    useEffect(() => {
    
    if (!audioRef.current) return;

    audioRef.current.ontimeupdate = () => {
        const audio = audioRef.current;

        // Update seekbar width
        const progress = (audio.currentTime / audio.duration) * 100;
        seekBar.current.style.width = Math.floor(progress) + "%";

        // Update time states
        setTime({
            currentTime: {
                second: Math.floor(audio.currentTime % 60),
                minute: Math.floor(audio.currentTime / 60),
            },
            totalTime: {
                second: Math.floor(audio.duration % 60),
                minute: Math.floor(audio.duration / 60),
            },
        });
    };
}, []);

    const contextValue = {
        audioRef,
        seekBg,
        seekBar,
        setTrack,track,
        playStatus,setPlayStatus,
        time,setTime,
        play,pause,
        playWithId,
        previous,next
    }


    return (
        <PlayerContext.Provider value={contextValue}>
            {props.children}
        </PlayerContext.Provider>
    )
}

export default PlayerContextProvider
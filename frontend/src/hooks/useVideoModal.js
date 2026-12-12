import { createContext, useContext } from 'react'

export const VideoContext = createContext({ openVideo: () => {} })
export const useVideoModal = () => useContext(VideoContext)

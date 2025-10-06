import React, {
  createContext,
  PropsWithChildren,
  useRef,
  useState,
} from 'react';

// Define a type for the context value
interface AudioContextType {
  audioRef: React.RefObject<HTMLAudioElement>;
  track: false | string; // You can replace 'any' with a more specific type if needed
  setTrack: React.Dispatch<React.SetStateAction<false | string>>;
  playStatus: boolean;
  setPlayStatus: React.Dispatch<React.SetStateAction<boolean>>;
  time: {
    currentTime: {
      second: number;
      minute: number;
    };
    totalTime: {
      second: number;
      minute: number;
    };
  };
  setTime: React.Dispatch<
    React.SetStateAction<{
      currentTime: {
        second: number;
        minute: number;
      };
      totalTime: {
        second: number;
        minute: number;
      };
    }>
  >;
  play: () => void;
  pause: () => void;
}

// Provide a default value for the context
const defaultContextValue: AudioContextType = {
  audioRef: { current: null },
  track: false,
  setTrack: () => {},
  playStatus: false,
  setPlayStatus: () => {},
  time: {
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  },
  setTime: () => {},
  play: () => {},
  pause: () => {},
};

export const AudioContext =
  createContext<AudioContextType>(defaultContextValue);

export const AudioContextProvider: React.FC<PropsWithChildren> = props => {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [track, setTrack] = useState<false | string>(false);
  const [playStatus, setPlayStatus] = useState<boolean>(false);
  const [time, setTime] = useState<{
    currentTime: { second: number; minute: number };
    totalTime: { second: number; minute: number };
  }>({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  const play = () => {
    audioRef.current?.play();
    setPlayStatus(true);
  };
  const pause = () => {
    audioRef.current?.pause();
    setPlayStatus(false);
  };

  const contextValue = {
    audioRef,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    play,
    pause,
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {props.children}
    </AudioContext.Provider>
  );
};

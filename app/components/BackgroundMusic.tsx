"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

interface BackgroundMusicProps {
  /** Audio file URL or stream URL */
  src?: string;
  /** Initial volume (0-1) */
  initialVolume?: number;
  /** Whether to auto-start playing */
  autoPlay?: boolean;
  /** Whether to loop the audio */
  loop?: boolean;
  /** Custom styling classes */
  className?: string;
  /** Show/hide controls */
  showControls?: boolean;
}

export default function BackgroundMusic({
  src = "https://hedera-nft-gld.s3.us-east-1.amazonaws.com/radio.mp3",
  initialVolume = 0.3,
  autoPlay = false,
  loop = true,
  className = "",
  showControls = true,
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(initialVolume);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume;
    audio.loop = loop;

    if (autoPlay && !isPlaying) {
      // Auto-play might be blocked by browser, so we handle it gracefully
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Auto-play prevented by browser:", error);
          });
      }
    }
  }, [autoPlay, isMuted, volume, loop, isPlaying]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setIsLoading(true);

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Audio playback error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (isMuted && newVolume > 0) {
      setIsMuted(false);
    }
  };

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (!loop) {
        setIsPlaying(false);
      }
    };

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleError = (e: any) => {
      console.error("Audio error:", e);
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("error", handleError);
    };
  }, [loop]);

  if (!showControls) {
    return (
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        className="hidden"
      />
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 bg-black/80 backdrop-blur-lg p-3 rounded-xl border border-amber-500/30 ${className}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        className="hidden"
      />
      
      <div className="flex items-center gap-3 text-white">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          disabled={isLoading}
          className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 transition-colors disabled:opacity-50"
          title={isPlaying ? "Pause Music" : "Play Music"}
        >
          <Music 
            className={`w-5 h-5 ${isLoading ? 'animate-pulse' : ''} ${isPlaying ? 'text-amber-400' : ''}`}
          />
        </button>

        {/* Volume Control */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="p-1 rounded hover:bg-amber-500/20 transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-gray-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-400" />
            )}
          </button>
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={isMuted ? 0 : volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-20 h-1 bg-amber-500/30 rounded-full appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${(isMuted ? 0 : volume) * 100}%, #374151 ${(isMuted ? 0 : volume) * 100}%, #374151 100%)`
            }}
          />
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
          <span className="text-xs text-gray-300">
            {isLoading ? 'Loading...' : isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: #f59e0b;
          border-radius: 50%;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: #f59e0b;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}

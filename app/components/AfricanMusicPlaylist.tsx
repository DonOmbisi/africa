"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Music, Volume2, VolumeX, SkipBack, SkipForward, Play, Pause } from "lucide-react";

// African music playlist - you can expand this with more tracks
const AFRICAN_MUSIC_TRACKS = [
  {
    id: 1,
    title: "Safari Radio",
    artist: "SafariVerse",
    url: "https://hedera-nft-gld.s3.us-east-1.amazonaws.com/radio.mp3",
    duration: "Live Stream",
    genre: "African Contemporary"
  },
  {
    id: 2,
    title: "African Dreams",
    artist: "SafariVerse", 
    url: "https://hedera-nft-gld.s3.us-east-1.amazonaws.com/radio.mp3",
    duration: "Live Stream",
    genre: "Ambient African"
  },
  {
    id: 3,
    title: "Savannah Sunset",
    artist: "SafariVerse",
    url: "https://hedera-nft-gld.s3.us-east-1.amazonaws.com/radio.mp3",
    duration: "Live Stream",
    genre: "World Fusion"
  }
];

interface AfricanMusicPlaylistProps {
  /** Initial volume (0-1) */
  initialVolume?: number;
  /** Whether to auto-start playing */
  autoPlay?: boolean;
  /** Custom styling classes */
  className?: string;
  /** Show/hide track info */
  showTrackInfo?: boolean;
  /** Playlist to use */
  playlist?: typeof AFRICAN_MUSIC_TRACKS;
}

export default function AfricanMusicPlaylist({
  initialVolume = 0.3,
  autoPlay = false,
  className = "",
  showTrackInfo = true,
  playlist = AFRICAN_MUSIC_TRACKS,
}: AfricanMusicPlaylistProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(initialVolume);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const currentTrack = playlist[currentTrackIndex];

  const playTrack = useCallback(async (trackIndex: number) => {
    const audio = audioRef.current;
    if (!audio || trackIndex < 0 || trackIndex >= playlist.length) return;

    setIsLoading(true);
    setError(null);
    
    try {
      audio.src = playlist[trackIndex].url;
      setCurrentTrackIndex(trackIndex);
      
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Track playback error:", error);
      setError("Failed to play track");
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }, [playlist]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        if (!audio.src || audio.src !== currentTrack.url) {
          await playTrack(currentTrackIndex);
        } else {
          await audio.play();
          setIsPlaying(true);
        }
      }
    } catch (error) {
      console.error("Playback error:", error);
      setError("Playback failed");
    }
  };

  const playNext = () => {
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    playTrack(nextIndex);
  };

  const playPrevious = () => {
    const prevIndex = currentTrackIndex === 0 ? playlist.length - 1 : currentTrackIndex - 1;
    playTrack(prevIndex);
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

  // Handle audio element setup and events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume;

    const handleEnded = () => {
      // Auto-play next track
      playNext();
    };

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleError = (e: any) => {
      console.error("Audio error:", e);
      setError("Audio loading failed");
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
  }, [isMuted, volume, playNext]);

  // Auto-play on mount
  useEffect(() => {
    if (autoPlay && !isPlaying) {
      togglePlay();
    }
  }, [autoPlay]);

  return (
    <div className={`fixed bottom-4 right-4 z-50 bg-black/90 backdrop-blur-lg p-4 rounded-xl border border-amber-500/30 max-w-sm ${className}`}>
      <audio
        ref={audioRef}
        preload="metadata"
        className="hidden"
      />
      
      {/* Track Info */}
      {showTrackInfo && (
        <div className="mb-3 text-white">
          <div className="font-medium text-amber-400 truncate">
            {currentTrack.title}
          </div>
          <div className="text-xs text-gray-400">
            {currentTrack.artist} • {currentTrack.genre}
          </div>
        </div>
      )}

      {/* Playback Controls */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={playPrevious}
          className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 transition-colors"
          title="Previous Track"
        >
          <SkipBack className="w-4 h-4 text-amber-400" />
        </button>

        <button
          onClick={togglePlay}
          disabled={isLoading}
          className="p-3 rounded-lg bg-amber-500 hover:bg-amber-600 transition-colors disabled:opacity-50"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white" />
          )}
        </button>

        <button
          onClick={playNext}
          className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 transition-colors"
          title="Next Track"
        >
          <SkipForward className="w-4 h-4 text-amber-400" />
        </button>
      </div>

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
          className="flex-1 h-1 bg-amber-500/30 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${(isMuted ? 0 : volume) * 100}%, #374151 ${(isMuted ? 0 : volume) * 100}%, #374151 100%)`
          }}
        />
      </div>

      {/* Error Display */}
      {error && (
        <div className="mt-2 text-xs text-red-400">
          {error}
        </div>
      )}

      {/* Status Indicator */}
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
          <span className="text-xs text-gray-300">
            {isLoading ? 'Loading...' : isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
        <span className="text-xs text-gray-400">
          {currentTrackIndex + 1} / {playlist.length}
        </span>
      </div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: #f59e0b;
          border-radius: 50%;
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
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

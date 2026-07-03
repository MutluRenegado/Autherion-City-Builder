import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, VolumeX, Shuffle, Repeat, ChevronLeft, ChevronRight } from 'lucide-react';
import { soundManager } from '../services/soundManager';
import { MUSIC_CATALOG } from '../engine/subsystems/AudioEngine';

export const MusicPlayerWidget: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [showTrackList, setShowTrackList] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [, forceUpdate] = useState({});

  // Subscribe to soundManager state changes
  useEffect(() => {
    const unsubscribe = soundManager.subscribe(() => {
      forceUpdate({});
    });
    return unsubscribe;
  }, []);

  // Update progress bar
  useEffect(() => {
    const timer = setInterval(() => {
      if (soundManager.isPlaying()) {
        setCurrentTime(soundManager.getCurrentTime());
      }
    }, 250);
    return () => clearInterval(timer);
  }, []);

  const currentTrack = soundManager.getCurrentTrack();
  const isPlaying = soundManager.isPlaying();
  const duration = soundManager.getDuration();
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handlePlayPause = () => {
    if (isPlaying) {
      soundManager.pauseMusic();
    } else {
      soundManager.resumeMusic();
    }
  };

  const handleNext = () => {
    soundManager.playNextTrack();
    setCurrentTime(0);
  };

  const handlePrev = () => {
    soundManager.playPreviousTrack();
    setCurrentTime(0);
  };

  const handleModeToggle = () => {
    const modes: ('sequential' | 'shuffle' | 'loop')[] = ['sequential', 'shuffle', 'loop'];
    const currentMode = soundManager.getPlaybackMode();
    const nextIndex = (modes.indexOf(currentMode) + 1) % modes.length;
    soundManager.setPlaybackMode(modes[nextIndex]);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * duration;
    soundManager.setCurrentTime(newTime);
    setCurrentTime(newTime);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentMode = soundManager.getPlaybackMode();

  return (
    <div className="fixed bottom-16 left-4 z-50 pointer-events-auto select-none">
      {isCollapsed ? (
        /* Collapsed Minimal Disc Widget */
        <button
          onClick={() => setIsCollapsed(false)}
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 shadow-lg shadow-black/50 transition-all hover:scale-105 hover:border-cyan-400/80 active:scale-95"
          title={currentTrack ? `Now Playing: ${currentTrack.title}` : 'Soundtrack Player'}
        >
          {/* Progress Spinner Border */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90 scale-95 pointer-events-none">
            <circle
              cx="24"
              cy="24"
              r="22"
              stroke="rgba(30, 41, 59, 0.5)"
              strokeWidth="2.5"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="22"
              stroke="rgb(34, 211, 238)"
              strokeWidth="2.5"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 22}
              strokeDashoffset={2 * Math.PI * 22 * (1 - progressPercent / 100)}
              className="transition-all duration-300"
            />
          </svg>

          {/* Rotating Icon */}
          <div className={`p-2 rounded-full ${isPlaying ? 'animate-spin-slow text-cyan-400' : 'text-slate-400'}`}>
            <Music className="w-5 h-5" />
          </div>

          {/* Now Playing Hover Badge */}
          <div className="absolute left-14 ml-1 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center px-3 py-1.5 bg-slate-950/90 border border-slate-800 text-white rounded-xl text-[10px] font-bold whitespace-nowrap shadow-xl animate-in fade-in slide-in-from-left-2 duration-150">
            <div className="flex flex-col">
              <span className="text-[8px] text-cyan-400 font-extrabold uppercase tracking-widest">Now Playing</span>
              <span className="font-semibold">{currentTrack?.title || 'No track selected'}</span>
            </div>
          </div>
        </button>
      ) : (
        /* Expanded Premium Audio Interface */
        <div className="relative w-72 bg-slate-950/90 border border-slate-700/60 rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 text-white flex flex-col gap-3">
          
          {/* Header Controls */}
          <div className="flex justify-between items-center pb-1.5 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5">
              <Music className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-extrabold tracking-wider text-cyan-400 uppercase">OFFICIAL SOUNDTRACK</span>
            </div>
            <button
              onClick={() => { setIsCollapsed(true); setShowTrackList(false); }}
              className="p-1 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-colors"
              title="Minimize Player"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Track Display */}
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 ${isPlaying ? 'shadow-[0_0_15px_rgba(34,211,238,0.2)]' : ''}`}>
              <div className={`absolute inset-1 rounded-full border border-slate-700 flex items-center justify-center bg-slate-950 ${isPlaying ? 'animate-spin-slow' : ''}`}>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700"></div>
              </div>
            </div>
            <div className="overflow-hidden flex-1 flex flex-col justify-center select-text">
              <h4 className="font-extrabold text-xs text-white truncate pr-1" title={currentTrack?.title}>
                {currentTrack?.title || 'AtherionHQ Theme'}
              </h4>
              <p className="text-[9px] text-slate-400 font-medium truncate mt-0.5">
                {currentTrack?.artist || 'ANM Digital Labs'}
              </p>
            </div>
          </div>

          {/* Timeline Progress */}
          <div className="flex flex-col gap-1">
            <div 
              onClick={handleProgressClick}
              className="h-1.5 w-full bg-slate-800 hover:bg-slate-700/80 rounded-full cursor-pointer relative overflow-hidden transition-colors"
            >
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Bar */}
          <div className="flex justify-between items-center pt-0.5">
            {/* Mode Toggle Button */}
            <button
              onClick={handleModeToggle}
              className={`p-1.5 rounded-lg transition-colors ${
                currentMode === 'shuffle' 
                  ? 'text-cyan-400 hover:bg-slate-800/40' 
                  : currentMode === 'loop' 
                    ? 'text-indigo-400 hover:bg-slate-800/40' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
              title={`Mode: ${currentMode.toUpperCase()}`}
            >
              {currentMode === 'shuffle' ? (
                <Shuffle className="w-3.5 h-3.5" />
              ) : (
                <Repeat className={`w-3.5 h-3.5 ${currentMode === 'loop' ? '' : 'opacity-60'}`} />
              )}
            </button>

            {/* Previous Track */}
            <button
              onClick={handlePrev}
              className="p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg transition-all active:scale-95"
              title="Previous Track"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            {/* Play/Pause Main */}
            <button
              onClick={handlePlayPause}
              className="p-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-white rounded-full shadow-lg shadow-cyan-950/20 transform transition-all hover:scale-105 active:scale-95"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
            </button>

            {/* Next Track */}
            <button
              onClick={handleNext}
              className="p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg transition-all active:scale-95"
              title="Next Track"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Playlist Browser Toggle */}
            <button
              onClick={() => setShowTrackList(!showTrackList)}
              className={`text-[9px] font-bold px-2 py-1.5 rounded-lg border transition-colors ${
                showTrackList 
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-inner' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
              title="Browse Soundtrack List"
            >
              Tracks
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 pt-1 border-t border-slate-900">
            <button
              onClick={() => soundManager.setMusicMuted(!soundManager.getMusicMuted())}
              className="text-slate-400 hover:text-white transition-colors"
              title={soundManager.getMusicMuted() ? 'Unmute' : 'Mute'}
            >
              {soundManager.getMusicMuted() ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Music className="w-3.5 h-3.5 text-cyan-400" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={soundManager.getMusicMuted() ? 0 : soundManager.getMusicVolume()}
              onChange={(e) => {
                soundManager.setMusicVolume(parseFloat(e.target.value));
                if (soundManager.getMusicMuted()) {
                  soundManager.setMusicMuted(false);
                }
              }}
              className="h-1 flex-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              title="Adjust Music Volume"
            />
            <span className="text-[9px] font-mono text-slate-400 w-6 text-right">
              {Math.round((soundManager.getMusicMuted() ? 0 : soundManager.getMusicVolume()) * 100)}%
            </span>
          </div>

          {/* Collapsible Track List Popout */}
          {showTrackList && (
            <div className="absolute bottom-full left-0 mb-2 w-full max-h-48 overflow-y-auto bg-slate-950/95 border border-slate-800 rounded-xl p-2 shadow-2xl animate-in slide-in-from-bottom-2 duration-150 scrollbar-thin select-none">
              <div className="text-[8px] font-extrabold text-cyan-400 pb-1.5 px-1 border-b border-slate-900 tracking-wider">SELECT A TRACK ({MUSIC_CATALOG.length})</div>
              <div className="space-y-0.5 mt-1 select-none">
                {MUSIC_CATALOG.map((track) => {
                  const isCurrent = currentTrack?.id === track.id;
                  return (
                    <button
                      key={track.id}
                      onClick={() => {
                        soundManager.crossfadeMusic(track.id);
                        setShowTrackList(false);
                      }}
                      className={`w-full text-left p-1.5 rounded-lg text-[9px] font-medium flex items-center justify-between transition-colors ${
                        isCurrent 
                          ? 'bg-cyan-500/10 text-cyan-300 font-extrabold border border-cyan-500/30' 
                          : 'hover:bg-slate-900 hover:text-white text-slate-400 border border-transparent'
                      }`}
                    >
                      <span className="truncate pr-1">{track.title}</span>
                      {isCurrent && isPlaying && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default MusicPlayerWidget;

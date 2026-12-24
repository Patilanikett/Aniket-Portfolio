
import { useState, useEffect, useRef, useCallback } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

type XPPhase = 'boot' | 'welcome';

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing portfolio...');
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [audioReady, setAudioReady] = useState(false);
  const [xpPhase, setXpPhase] = useState<XPPhase>('boot');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasPlayedRef = useRef(false);
  const audioUnlockedRef = useRef(false);
  const isMobile = useIsMobile();

  const unlockAudio = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio || audioUnlockedRef.current) return;

    try {
      audio.muted = true;
      await audio.play();
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;

      audioUnlockedRef.current = true;
      setAudioReady(true);
    } catch {
      audio.muted = false;
    }
  }, []);

  useEffect(() => {
    const events = ['click', 'touchstart', 'keydown'];

    events.forEach((event) => {
      document.addEventListener(event, unlockAudio, { once: true });
    });

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, unlockAudio);
      });
    };
  }, [unlockAudio]);

  const playStartupSound = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || hasPlayedRef.current || !audioUnlockedRef.current) {
      return;
    }

    hasPlayedRef.current = true;
    audio.currentTime = 0;

    audio.play().catch((error) => {
      console.warn('Startup sound playback failed:', error);
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isMobile && progress >= 70 && xpPhase === 'boot') {
      setXpPhase('welcome');
    }
  }, [progress, isMobile, xpPhase]);

  useEffect(() => {
    const statusMessages = [
      'Initializing portfolio...',
      'Loading project data...',
      'Fetching experience timeline...',
      'Compiling skills matrix...',
      'Rendering UI components...',
      'Almost there...',
    ];

    let completionTimer: number | undefined;

    const progressInterval = window.setInterval(() => {
      setProgress((prev) => {
        const newProgress = Math.min(prev + Math.random() * 15, 100);

        const statusIndex = Math.min(
          Math.floor(newProgress / 20),
          statusMessages.length - 1
        );

        setStatusText(statusMessages[statusIndex]);

        if (newProgress >= 100) {
          window.clearInterval(progressInterval);

          playStartupSound();

          completionTimer = window.setTimeout(onComplete, 500);

          return 100;
        }

        return newProgress;
      });
    }, 400);

    return () => {
      window.clearInterval(progressInterval);

      if (completionTimer !== undefined) {
        window.clearTimeout(completionTimer);
      }
    };
  }, [onComplete, playStartupSound]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isMobile && xpPhase === 'boot') {
    return (
      <div className="xp-boot-screen">
        <audio
          ref={audioRef}
          src="/sounds/windows-xp-startup.mp3"
          preload="auto"
        />

        <div className="absolute top-4 right-4 text-white/30 text-sm">
          {audioReady ? '🔊' : '🔇'}
        </div>

        <div
          className="flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-900 text-white shadow-2xl"
          style={{
            width: 180,
            height: 120,
            fontSize: 42,
            fontWeight: 700,
          }}
        >
          AP
        </div>

        <div className="xp-loading-bar mt-10">
          <div className="xp-loading-segments">
            <div className="xp-loading-segment" />
            <div className="xp-loading-segment" />
            <div className="xp-loading-segment" />
          </div>
        </div>

        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end text-white/60 text-xs">
          <span>© Aniket Patil</span>

          <span
            className="text-white/80 text-sm font-semibold"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            Aniket Patil
          </span>
        </div>
      </div>
    );
  }

  if (!isMobile && xpPhase === 'welcome') {
    return (
      <div className="xp-welcome-screen">
        <audio
          ref={audioRef}
          src="/sounds/windows-xp-startup.mp3"
          preload="auto"
        />

        <div className="absolute top-4 right-4 text-white/30 text-sm z-10">
          {audioReady ? '🔊' : '🔇'}
        </div>

        <div className="xp-welcome-glow" />

        <h1 className="xp-welcome-text">Welcome</h1>

        <div className="xp-welcome-bar" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-center bg-[hsl(var(--bsod-bg))] px-8 md:px-16 lg:px-24">
      <audio
        ref={audioRef}
        src="/sounds/windows-xp-startup.mp3"
        preload="auto"
      />

      <div className="absolute top-4 right-4 flex items-center gap-2 text-[hsl(var(--bsod-text))/0.5] text-sm">
        <span>{audioReady ? '🔊' : '🔇'}</span>
      </div>

      <div className="mb-8 text-[80px] md:text-[120px] font-light text-[hsl(var(--bsod-text))] leading-none">
        :(
      </div>

      <h1 className="mb-6 text-2xl md:text-4xl lg:text-5xl font-light text-[hsl(var(--bsod-text))] leading-tight max-w-4xl">
        This portfolio ran into a problem and needs to restart. We're just collecting some metadata, and then we'll restart for you.
      </h1>

      <p className="mb-6 text-lg md:text-xl text-[hsl(var(--bsod-text))/0.8]">
        {statusText}
      </p>

      <div className="mb-4 w-full max-w-md">
        <div className="h-1 w-full overflow-hidden rounded-full bg-[hsl(var(--bsod-text))/0.3]">
          <div
            className="h-full bg-[hsl(var(--bsod-text))] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="mb-8 text-lg text-[hsl(var(--bsod-text))]">
        {Math.round(progress)}% complete
      </p>

      <p className="text-base text-[hsl(var(--bsod-text))/0.7]">
        Time Elapsed: {formatTime(timeElapsed)}
      </p>
    </div>
  );
};

export default Preloader;

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

// =============================================================
//  TRÌNH PHÁT VIDEO BÀI GIẢNG
//  - Link YouTube (kể cả video "Không công khai"): dùng YouTube IFrame API
//    để biết đang xem tới giây nào, tua tới ghi chú, tự chuyển bài khi hết.
//  - Link file .mp4/.webm: thẻ <video> của trình duyệt.
//  ref: { getTime(), seek(sec), pause() }
// =============================================================

export function youtubeId(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

let ytReady;
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytReady) {
    ytReady = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT);
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return ytReady;
}

const VideoPlayer = forwardRef(function VideoPlayer({ src, start = 0, onProgress, onEnded, title }, ref) {
  const box = useRef(null);
  const yt = useRef(null);
  const video = useRef(null);
  const cb = useRef({ onProgress, onEnded });
  cb.current = { onProgress, onEnded };
  const ytId = youtubeId(src);

  useImperativeHandle(ref, () => ({
    getTime: () => (yt.current?.getCurrentTime ? yt.current.getCurrentTime() : video.current?.currentTime || 0),
    seek: (t) => {
      if (yt.current?.seekTo) {
        yt.current.seekTo(t, true);
        yt.current.playVideo?.();
      } else if (video.current) {
        video.current.currentTime = t;
        video.current.play().catch(() => {});
      }
    },
    pause: () => (yt.current?.pauseVideo ? yt.current.pauseVideo() : video.current?.pause()),
  }));

  // YouTube
  useEffect(() => {
    if (!ytId) return undefined;
    let alive = true;
    let timer;
    loadYouTubeApi().then((YT) => {
      if (!alive || !box.current) return;
      const host = document.createElement('div');
      box.current.innerHTML = '';
      box.current.appendChild(host);
      yt.current = new YT.Player(host, {
        videoId: ytId,
        width: '100%',
        height: '100%',
        playerVars: { start: Math.floor(start) || 0, rel: 0, modestbranding: 1, playsinline: 1 },
        events: {
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) cb.current.onEnded?.();
          },
        },
      });
      timer = window.setInterval(() => {
        const p = yt.current;
        if (p?.getPlayerState?.() === YT.PlayerState.PLAYING) cb.current.onProgress?.(p.getCurrentTime(), p.getDuration());
      }, 5000);
    });
    return () => {
      alive = false;
      window.clearInterval(timer);
      try {
        yt.current?.destroy?.();
      } catch {
        /* đã bị gỡ */
      }
      yt.current = null;
    };
  }, [ytId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (ytId) return <div ref={box} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" title={title} />;

  return (
    <video
      ref={video}
      key={src}
      src={src}
      controls
      playsInline
      className="h-full w-full bg-black"
      onLoadedMetadata={(e) => {
        if (start) e.currentTarget.currentTime = start;
      }}
      onTimeUpdate={(e) => {
        const v = e.currentTarget;
        if (Math.floor(v.currentTime) % 5 === 0) cb.current.onProgress?.(v.currentTime, v.duration);
      }}
      onEnded={() => cb.current.onEnded?.()}
    />
  );
});

export default VideoPlayer;

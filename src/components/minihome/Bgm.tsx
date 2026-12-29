import { useEffect, useRef, useState } from 'react';

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  unMute(): void;
  setVolume(volume: number): void;
  setLoop(loop: boolean): void;
  loadPlaylist(options: { playlist: string[] }): void;
  cuePlaylist(options: { playlist: string[] }): void;
  destroy(): void;
};
type YTApi = { Player: new (el: HTMLElement, options: object) => YTPlayer };

declare global {
  interface Window {
    YT?: Partial<YTApi>;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// 앞의 영상을 재생할 수 없으면 다음 영상으로 넘어갑니다.
const VIDEO_IDS = ['kQDw88hEr2c', 'VGWiEnNZBoo', '52-XXCux-6Q'];
const API_SRC = 'https://www.youtube.com/iframe_api';

let apiPromise: Promise<YTApi> | null = null;
const loadApi = () => {
  apiPromise ??= new Promise<YTApi>((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT as YTApi);
    const script = document.createElement('script');
    script.src = API_SRC;
    script.onerror = () => {
      apiPromise = null;
      reject(new Error('YouTube API를 불러오지 못했어요'));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
};

export function Bgm() {
  const host = useRef<HTMLDivElement>(null);
  const toggle = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let player: YTPlayer | null = null;
    let ready = false;
    let isPlaying = false;
    let wanted = false; // 재생을 원하는 상태인지 (플레이어가 준비되기 전에 눌러도 기억)
    let disposed = false;
    let videoIndex = 0;

    // YouTube가 이 div를 iframe으로 바꾸므로 React가 모르는 노드를 따로 만듭니다.
    const mount = document.createElement('div');
    host.current?.replaceChildren(mount);

    const play = () => {
      wanted = true;
      if (!ready || !player) return;
      player.unMute();
      player.setVolume(50);
      player.playVideo();
    };

    toggle.current = () => {
      if (isPlaying) {
        wanted = false;
        player?.pauseVideo();
      } else {
        play();
      }
    };

    loadApi()
      .then((YT) => {
        if (disposed) return;
        player = new YT.Player(mount, {
          width: 1,
          height: 1,
          videoId: VIDEO_IDS[0],
          playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO_IDS[0], playsinline: 1, rel: 0 },
          events: {
            onReady: () => {
              ready = true;
              if (wanted) play();
            },
            onStateChange: (e: { data: number }) => {
              isPlaying = e.data === 1;
              setPlaying(isPlaying);
            },
            onError: () => {
              videoIndex += 1;
              if (videoIndex >= VIDEO_IDS.length) {
                setFailed(true);
                return;
              }
              const next = { playlist: [VIDEO_IDS[videoIndex]] };
              if (wanted) player?.loadPlaylist(next);
              else player?.cuePlaylist(next);
              player?.setLoop(true);
            },
          },
        });
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      });

    // 브라우저는 첫 터치 전까지 소리를 막으므로 첫 상호작용에 재생을 시작합니다.
    const removeKick = () => {
      window.removeEventListener('pointerdown', kick, true);
      window.removeEventListener('keydown', kick, true);
    };
    const kick = () => {
      removeKick();
      play();
    };
    window.addEventListener('pointerdown', kick, true);
    window.addEventListener('keydown', kick, true);

    return () => {
      disposed = true;
      removeKick();
      if (ready) player?.destroy();
    };
  }, []);

  return (
    <>
      <span className="bgm">
        <button
          type="button"
          aria-label={playing ? '배경음악 멈춤' : '배경음악 재생'}
          disabled={failed}
          onClick={() => toggle.current()}
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <i>{failed ? '♬ 재생할 수 없어요' : '♬ Love Is an Open Door'}</i>
      </span>
      <div
        ref={host}
        aria-hidden="true"
        style={{ position: 'fixed', left: -9999, top: 0, width: 1, height: 1, overflow: 'hidden' }}
      />
    </>
  );
}

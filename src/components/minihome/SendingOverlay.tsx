import { useEffect, useRef } from 'react';
import animationData from './sending.lottie.json';

/** 처음 쓸 때만 내려받습니다. 미리 불러 두면 애니메이션이 바로 뜹니다. */
export const loadLottie = () => import('lottie-web/build/player/lottie_light');

/** 방명록을 저장하는 동안 입력창을 덮는 로티 애니메이션 */
export function SendingOverlay() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    let stop = () => {};
    loadLottie()
      .then(({ default: lottie }) => {
        if (!active || !box.current) return;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const animation = lottie.loadAnimation({
          container: box.current,
          renderer: 'svg',
          loop: true,
          autoplay: !reduced,
          animationData: structuredClone(animationData),
        });
        stop = () => animation.destroy();
      })
      .catch(() => {}); // 내려받지 못해도 아래 문구는 보입니다.
    return () => {
      active = false;
      stop();
    };
  }, []);

  return (
    <div className="sending" role="status">
      <div className="ani" ref={box} aria-hidden="true" />
      축하를 전하는 중…
    </div>
  );
}

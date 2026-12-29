import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useToast } from '@/components/shared/Toast';
import { useScores, type Side } from '@/lib/records';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { createDiveGame, GAME_HEIGHT, GAME_SECONDS, GAME_WIDTH, MAX_LIFE, type Hud } from './diveGame';
import { Ranking } from './Ranking';

type Result = { score: number; dead: boolean; message: string };

export function GamePane() {
  const { toast } = useToast();
  const { scores, save, status } = useScores();
  const [savedNick, setSavedNick] = useLocalStorage('cy-nick', '');
  const [typedNick, setTypedNick] = useState<string | null>(null);
  const nick = typedNick ?? savedNick;
  const [side, setSide] = useState<Side>('g');
  const [playing, setPlaying] = useState(false);
  const [hud, setHud] = useState<Hud>({ score: 0, life: MAX_LIFE, time: GAME_SECONDS });
  const [result, setResult] = useState<Result | null>(null);

  const canvas = useRef<HTMLCanvasElement>(null);
  const nickInput = useRef<HTMLInputElement>(null);
  const game = useRef<ReturnType<typeof createDiveGame>>(null);

  const finish = useEffectEvent(async ({ score, life }: Hud) => {
    const base = { score, dead: life <= 0 };
    setPlaying(false);
    setResult({ ...base, message: '기록을 저장하는 중…' });
    try {
      const isBest = await save({ nick: nick.trim(), side, best: score });
      const message = isBest ? '🎉 최고 기록 경신! 명예의 전당에 올랐어요' : '최고 기록은 그대로예요. 한 번 더?';
      setResult({ ...base, message });
    } catch {
      setResult({ ...base, message: '기록을 저장하지 못했어요' });
    }
  });

  useEffect(() => {
    if (!canvas.current) return;
    const created = createDiveGame(canvas.current, { onHud: setHud, onEnd: (hud) => finish(hud) });
    game.current = created;
    return () => created.destroy();
  }, []);

  const start = () => {
    if (!nick.trim()) {
      toast('닉네임을 적어주세요');
      nickInput.current?.focus();
      return;
    }
    setSavedNick(() => nick.trim());
    setPlaying(true);
    game.current?.start();
  };

  return (
    <>
      <div className="sec">
        <h2>🎮 버디 다이브 · 하객 미니게임</h2>
        <p style={{ margin: '0 0 4px', fontSize: 11.5 }}>
          좌우로 움직여 진주와 하트를 모으고 해파리를 피하세요! 해파리에 세 번 닿거나 45초가 지나면 끝나요. 기록은
          랭킹에 남아요.
        </p>
        <ul className="legend">
          <li>
            <span>🫧</span>진주<b>+10점</b>
          </li>
          <li>
            <span>💗</span>하트<b>+30점</b>
          </li>
          <li>
            <span>🪼</span>해파리<b>목숨 -1</b>
          </li>
        </ul>
      </div>

      <div
        className="gamebox"
        onPointerDown={(e) => {
          if (!playing) return;
          game.current?.moveTo(e.clientX);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.buttons || e.pointerType === 'touch') game.current?.moveTo(e.clientX);
        }}
      >
        <canvas ref={canvas} width={GAME_WIDTH} height={GAME_HEIGHT} aria-label="버디 다이브 게임 화면" />
        <div className="hud">
          <span>{hud.score}점</span>
          <span>{'❤'.repeat(hud.life) + '♡'.repeat(MAX_LIFE - hud.life)}</span>
          <span>{hud.time}s</span>
        </div>
        <div className="over" hidden={playing}>
          {result ? (
            <>
              <h3>{result.dead ? '🪼 앗, 해파리!' : '⏱ 다이빙 종료!'}</h3>
              <p>
                <b style={{ fontSize: 20, color: '#ffd36a' }}>{result.score}점</b>
                <br />
                {result.message}
              </p>
            </>
          ) : (
            <>
              <h3>🤿 버디 다이브</h3>
              <p>
                ← → 키, 또는 화면을 좌우로 끌어서 움직여요
                <br />
                🫧 진주 +10
                <br />
                💗 하트 +30
                <br />
                🪼 해파리 -1목숨
              </p>
            </>
          )}
          <label className="field" style={{ color: '#cfe3ef', textAlign: 'left' }}>
            닉네임
            <input
              ref={nickInput}
              maxLength={12}
              placeholder="예: 신랑 친구 김버디"
              autoComplete="nickname"
              value={nick}
              onChange={(e) => setTypedNick(e.target.value)}
            />
          </label>
          <div className="seg">
            <input type="radio" name="side" id="sg" checked={side === 'g'} onChange={() => setSide('g')} />
            <label htmlFor="sg">신랑측</label>
            <input type="radio" name="side" id="sb" checked={side === 'b'} onChange={() => setSide('b')} />
            <label htmlFor="sb">신부측</label>
          </div>
          <button type="button" className="btn on big" onClick={start}>
            {result ? '다시 입수하기 🌊' : '입수하기 🌊'}
          </button>
        </div>
      </div>

      <Ranking scores={scores} status={status} />
    </>
  );
}

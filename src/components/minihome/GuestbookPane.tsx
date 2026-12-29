import { useRef, useState } from 'react';
import { useToast } from '@/components/shared/Toast';
import { formatYmd } from '@/lib/date';
import { useGuestbook } from '@/lib/records';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { loadLottie, SendingOverlay } from './SendingOverlay';

const AVATARS = [
  { icon: '🐠', name: '흰동가리' },
  { icon: '🐢', name: '바다거북' },
  { icon: '🐬', name: '돌고래' },
  { icon: '🦈', name: '상어' },
  { icon: '🐙', name: '문어' },
  { icon: '🐳', name: '고래' },
  { icon: '🦀', name: '꽃게' },
  { icon: '🐡', name: '복어' },
];

const STATUS_TEXT = {
  local: '미리보기라 남긴 글은 이 기기에만 저장돼요.',
  loading: '방명록을 불러오는 중…',
  ready: '남긴 글은 이 미니홈피에 오는 모든 하객에게 보여요.',
  error: '방명록을 불러오지 못했어요. 잠시 뒤 다시 열어주세요.',
};

// 저장이 빨리 끝나도 애니메이션이 깜빡이지 않도록 최소한 보여줄 시간
const MIN_SENDING_MS = 1200;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function GuestbookPane() {
  const { toast } = useToast();
  const { entries, add, status } = useGuestbook();
  const [storedAvatar, setAvatar] = useLocalStorage('cy-av', 0);
  const avatar = AVATARS[storedAvatar] ? storedAvatar : 0;
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);
  // 화면이 다시 그려지기 전에 연달아 눌러도 막도록 state와 따로 둡니다.
  const locked = useRef(false);

  const submit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (locked.current || !name.trim() || !msg.trim()) return;
    locked.current = true;
    setSending(true);
    try {
      await Promise.all([add({ name: name.trim(), msg: msg.trim(), av: avatar }), wait(MIN_SENDING_MS)]);
      setMsg('');
      toast('방명록을 남겼어요!');
    } catch {
      toast('글을 남기지 못했어요. 잠시 뒤 다시 시도해주세요');
    } finally {
      locked.current = false;
      setSending(false);
    }
  };

  return (
    <>
      <form className="gbf" onSubmit={submit} onFocus={() => void loadLottie().catch(() => {})} aria-busy={sending}>
        {sending && <SendingOverlay />}
        <div className="avpick" role="radiogroup" aria-label="캐릭터 선택">
          {AVATARS.map((a, i) => (
            <button
              key={a.name}
              type="button"
              role="radio"
              aria-checked={i === avatar}
              aria-label={a.name}
              onClick={() => setAvatar(() => i)}
            >
              {a.icon}
            </button>
          ))}
        </div>
        <p className="avname">내 캐릭터: {AVATARS[avatar].name}</p>
        <textarea
          required
          maxLength={300}
          aria-label="축하 메시지"
          placeholder="두 사람에게 축하 한마디를 남겨주세요"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <div className="r">
          <input
            required
            maxLength={12}
            aria-label="이름"
            placeholder="이름"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn on" type="submit" disabled={sending}>
            확인
          </button>
        </div>
      </form>
      <p className="status">{STATUS_TEXT[status]}</p>
      {entries.length === 0 && (status === 'ready' || status === 'local') && (
        <p className="empty">
          아직 방명록이 비어 있어요.
          <br />첫 번째 축하를 남겨주세요! 🫧
        </p>
      )}
      {entries.map((entry, i) => (
        <article className="gb" key={entry.at}>
          <header>
            <b>
              No.{entries.length - i} {entry.name}
            </b>
            <span>{formatYmd(entry.at)}</span>
          </header>
          <div className="bd">
            <div className="av">{(AVATARS[entry.av] ?? AVATARS[0]).icon}</div>
            <p>{entry.msg}</p>
          </div>
        </article>
      ))}
    </>
  );
}

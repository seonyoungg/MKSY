import Image from 'next/image';
import { useState } from 'react';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { GROOM_TAGS, BRIDE_TAGS } from './profiles';

const MOODS = ['💗 설렘', '🤿 입수준비', '🥹 감동', '😆 신남', '😳 떨림'];

const PROFILES = {
  us: { img: '/img/cover.jpg', name: '민규 ♥ 선영', tags: ['#2027.05.29.', '#평생버디', '#함께라면어디든'] },
  g: { img: '/img/groom.jpg', name: '신랑 서민규', tags: GROOM_TAGS },
  b: { img: '/img/bride.jpg', name: '신부 박선영', tags: BRIDE_TAGS },
};
type ProfileId = keyof typeof PROFILES;

export function ProfileCard() {
  const [mood, setMood] = useLocalStorage('cy-mood', MOODS[0]);
  const [selected, setSelected] = useState('surf');
  const id: ProfileId = selected === 'g' || selected === 'b' ? selected : 'us';
  const profile = PROFILES[id];

  return (
    <aside className="panel left">
      <div className="today">
        TODAY IS..{' '}
        <select aria-label="오늘의 기분" value={mood} onChange={(e) => setMood(() => e.target.value)}>
          {MOODS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>
      <div className="photo">
        <Image src={profile.img} alt={profile.name} width={933} height={1400} sizes="200px" preload={id === 'us'} />
      </div>
      <div className="intro">
        {id === 'us' && (
          <>
            민규 ♥ 선영, Wedding Day
            <br />
          </>
        )}
        {profile.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="who">
        <b>{profile.name}</b>
      </div>
      <div className="surf">
        <select aria-label="파도타기" value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="surf">🌊 파도타기</option>
          <option value="us">민규 ♥ 선영</option>
          <option value="g">신랑 서민규</option>
          <option value="b">신부 박선영</option>
        </select>
      </div>
      <div className="hist">since 2023.01.01</div>
    </aside>
  );
}

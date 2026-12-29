# 민규 ♥ 선영 청첩장 (Next.js)

```powershell
npm.cmd install
npm.cmd run dev
```

- `/` 미니홈피 버전: `src/components/minihome`
- `/classic` 클래식 버전: `src/components/classic`
- 예식 장소, 연락처, 계좌: `src/lib/wedding.ts`
- 사진 순서와 크기: `src/lib/photos.ts` (파일은 `public/img`, 썸네일은 `public/img/t`)
- 방명록과 게임 기록 저장: `src/lib/records.ts`
- 스타일은 두 버전이 섞이지 않도록 `.mini`, `.classic` 아래로 묶여 있습니다.

## 방명록·랭킹 DB 연결 (Supabase)

1. Supabase 프로젝트의 SQL Editor에서 `supabase/schema.sql`과 `supabase/visits.sql`을 차례로 한 번씩 실행합니다.
2. `.env.example`을 `.env.local`로 복사하고 Project URL과 Publishable key를 채웁니다. Secret key는 넣지 마세요.
3. 개발 서버를 다시 켭니다. 배포할 때는 같은 값 두 개를 Netlify 환경 변수에도 넣고 다시 배포합니다.

값이 없으면 글과 기록은 방문한 기기의 localStorage에만 저장됩니다. 지울 글은 Supabase의 Table Editor에서 삭제합니다.

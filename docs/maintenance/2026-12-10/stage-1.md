# 2026-12-10 점검 1

기준 커밋 `86cb042af28d52b71de02c801e4da57a25f5c107`

검증 대상 · 빈 요청 횟수가 NaN 성공률을 만드는 오류

오류 수정 1건. 회귀 조건 실패를 재현하고 수정 후 동일 조건과 전체 검사를 통과했습니다.

GitHub에서 열린 이슈의 오류 관련 제목·라벨과 main 푸시의 최근 완료 CI 최대 100건을 조회했습니다. 이 범위의 미해결 신호는 0건입니다.

- `npm ci --offline --no-audit --no-fund` · 종료 0 · 1.3초
- `npm test -- tests/portfolio_boundary.test.ts` · 종료 1 · 0.8초 · 1 failed, 1 failed, 1 failed
- `npm test -- tests/portfolio_boundary.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test` · 종료 0 · 1.0초 · 4 passed, 6 passed
- `npm run build` · 종료 0 · 1.6초

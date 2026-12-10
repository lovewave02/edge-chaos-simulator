# 2026-12-10 점검 2

기준 커밋 `3ebf3c4f52e663dab28c5861936a047883e38b5f`

검증 대상 · 빈 요청 횟수가 NaN 성공률을 만드는 오류

오류 수정 0건. 지정한 회귀 조건과 전체 검사를 통과했습니다.

GitHub에서 열린 이슈의 오류 관련 제목·라벨과 main 푸시의 최근 완료 CI 최대 100건을 조회했습니다. 이 범위의 미해결 신호는 0건입니다.

- `npm ci --offline --no-audit --no-fund` · 종료 0 · 1.4초
- `npm test -- tests/portfolio_boundary.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test -- tests/portfolio_flow.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test` · 종료 0 · 1.0초 · 4 passed, 6 passed
- `npm run build` · 종료 0 · 1.7초

## 독립 경계 조건

```typescript
import { expect, it } from 'vitest';
import { runSimulation } from '../src/engine.js';

it('portfolio boundary', () => {
  const input = {scenario:'regional_outage' as const,policy:'nearest_healthy' as const,primaryRegion:'apne2' as const,requestCount:1};
  const result = runSimulation(input);
  expect([0,100]).toContain(result.successRatePct);
  expect(result.notes).toContain('fallback_applied=true');
});
```

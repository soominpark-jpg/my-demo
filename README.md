# 🔒 SecureFlow - Secure Deployment Platform

Next.js + TypeScript + Tailwind로 구축한 **배포 보안 플랫폼 프로토타입**

## 📋 프로젝트 구조

```
secureflow/
├── app/
│   ├── page.tsx                 # 홈페이지
│   ├── layout.tsx               # 레이아웃
│   ├── globals.css              # 전역 스타일
│   ├── dashboard/
│   │   └── page.tsx             # 개발자 대시보드
│   ├── deployments/
│   │   ├── page.tsx             # 배포 목록
│   │   └── [id]/page.tsx        # 배포 상세
│   └── security/
│       └── queue/page.tsx       # 보안팀 리뷰 큐
├── components/
│   ├── Header.tsx               # 헤더
│   ├── Footer.tsx               # 푸터
│   ├── DeploymentCard.tsx       # 배포 카드
│   ├── ConfidenceGauge.tsx      # AI 신뢰도 게이지
│   ├── ProgressBar.tsx          # 진행률 바
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── Tabs.tsx
├── lib/
│   ├── types.ts                 # TypeScript 타입
│   ├── data.ts                  # 더미 데이터
│   └── utils.ts                 # 유틸리티 함수
└── public/                      # 정적 파일
```

## 🚀 빠른 시작

### 1. 프로젝트 초기화

```bash
# 프로젝트 디렉토리로 이동
cd secureflow-next

# 의존성 설치
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 열기

### 3. 빌드 (배포)

```bash
npm run build
npm start
```

## 📖 주요 기능

### ✅ 구현된 기능 (MVP)

1. **Developer Dashboard** (`/dashboard`)
   - 배포 목록 조회
   - 상태별 필터링
   - 실시간 진행 상태 표시

2. **Deployment Details** (`/deployments/[id]`)
   - 배포 상세 정보
   - 보안 검사 결과 (SAST, DAST, Container)
   - AI 거짓양성 필터링 결과
   - Tabs로 정보 구조화

3. **Security Review Queue** (`/security/queue`)
   - 리뷰 필요한 배포 목록
   - **AI 신뢰도 시각화** (게이지 바) ⭐
   - 우선순위별 그룹화
   - 예상 리뷰 시간 계산

### 📊 더미 데이터

5개의 배포 시나리오:
- `deploy-1`: 검사 진행 중 (Checking)
- `deploy-2`: 리뷰 대기 (Review Pending) - HIGH RISK
- `deploy-3`: 리뷰 대기 (Review Pending) - CRITICAL
- `deploy-4`: 배포 완료 (Deployed)
- `deploy-5`: 배포 완료 (Deployed)

## 🎨 디자인 시스템

### 색상 팔레트

- **Primary**: `#2563eb` (신뢰, 전문성)
- **Success**: `#10b981` (배포 완료)
- **Warning**: `#f59e0b` (대기/검토 필요)
- **Danger**: `#ef4444` (위험/거부)

### 컴포넌트

#### UI 컴포넌트
- `Button`: primary, secondary, danger, ghost 4가지 variant
- `Badge`: default, primary, danger, warning, success
- `Tabs`: 탭 기반 정보 표시

#### 비즈니스 컴포넌트
- `DeploymentCard`: 배포 카드 (Compact, Full 모드)
- `ConfidenceGauge`: AI 신뢰도 시각화
- `ProgressBar`: 진행률 표시

## 📱 반응형 디자인

모든 페이지는 모바일/태블릿/데스크톱에 최적화:
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` 패턴 사용
- Tailwind의 반응형 클래스 활용

## 🔄 상태 관리

현재 프로토타입은 **클라이언트 사이드 상태 관리**:
- React의 `useState` 사용
- 필터링, 탭 전환 등 UI 상태만 관리

향후 확장 시:
- API 연동 (Next.js API Routes)
- 데이터베이스 (PostgreSQL)
- 실시간 업데이트 (WebSocket)

## 🧪 테스트 시나리오

### 시나리오 1: 개발자 배포 흐름
1. `/dashboard` 방문
2. "api-backend v2.1.0" 배포 상태 확인
3. "web-frontend v1.5.2" 상세 보기 클릭
4. 리뷰 대기 중 상태와 AI 필터링 결과 확인

### 시나리오 2: 보안팀 리뷰 흐름
1. `/security/queue` 방문
2. CRITICAL 배포 "payment-service" 확인 (AI: 85%)
3. HIGH 배포들 확인 (AI: 45%, 60%)
4. 각 배포의 "Start Review" 클릭하여 상세 정보 확인

### 시나리오 3: 필터링 확인
1. `/dashboard` 필터 버튼 클릭
2. "Checking", "Pending Review", "Deployed" 각각 확인
3. 필터 제거 후 전체 목록 복구

## 🔍 핵심 구현: AI 신뢰도 게이지

```tsx
<ConfidenceGauge confidence={75} label="AI Risk Assessment" />
```

결과:
```
████████░░░░░░░░░░░░░░░░░░░░░░ 75% (Likely Real Risk)
```

색상 자동 변경:
- **70% 이상**: 🔴 Red (높은 위험)
- **50~70%**: 🟡 Amber (중간)
- **50% 이하**: 🔵 Blue (낮은 우선순위)

## 📦 의존성

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0",
    "date-fns": "^2.30.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "typescript": "^5.2.2",
    "tailwindcss": "^3.3.0",
    "postcss": "^8.4.30",
    "autoprefixer": "^10.4.15"
  }
}
```

## 🎯 다음 단계 (향후 개선)

### Phase 1: API 연동
- [ ] Next.js API Routes 작성
- [ ] PostgreSQL 연결
- [ ] 실제 배포 데이터 저장

### Phase 2: 보안 기능
- [ ] 사용자 인증 (OAuth2)
- [ ] 역할 기반 접근 제어 (RBAC)
- [ ] 감사 로그 기록

### Phase 3: 고급 기능
- [ ] 실시간 알림 (WebSocket)
- [ ] 배포 자동화 (GitHub Actions 연동)
- [ ] AI 모델 고도화 (ML pipeline)

### Phase 4: 운영
- [ ] Vercel/AWS 배포
- [ ] 모니터링 (Sentry)
- [ ] 성능 최적화

## 📝 주요 파일 설명

### `lib/data.ts`
더미 데이터 제공 - 5개 배포 시나리오 포함

### `lib/utils.ts`
- 색상 매핑: `getRiskColor()`, `getStatusColor()`
- 포맷팅: `formatTimeAgo()`, `calculateFalsePositiveRate()`
- AI 신뢰도: `getConfidenceColor()`, `getConfidenceLabel()`

### `components/ConfidenceGauge.tsx`
AI 신뢰도를 시각적 게이지로 표시 (핵심 컴포넌트) ⭐

## 🤝 기여

프로토타입 개선 아이디어:
- UI/UX 개선
- 추가 시나리오 데이터
- 새로운 대시보드 차트
- 성능 최적화

## 📄 라이선스

MIT

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

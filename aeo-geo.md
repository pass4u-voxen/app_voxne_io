# AEO·GEO 핵심 정리 (2026)

> AEO = AI가 내 글을 **직답으로 발췌**하게 만드는 것 · GEO = 여러 출처를 종합한 AI 답변에서 **인용·추천**받는 것.
> 둘 다 SEO를 대체하지 않고 그 위에 쌓인다. 색인·크롤링이 안 되면 아무것도 시작되지 않는다.

## 0. 왜 하는가

- AI 개요가 뜨면 오가닉 클릭은 크게 줄지만, **인용된 페이지는 미인용 대비 약 2.2배 클릭을 방어**한다 (Seer, 2026.04).
- 구글 상위 10위 ≠ AI 인용. AI는 질문을 여러 하위 검색어로 쪼개(쿼리 팬아웃) 그 하위 질문의 상위 후보에서 **가장 명확한 단락**을 뽑는다.
- 인용 파이프라인: ① 질의 분해 → ② 크롤링·색인 관문 → ③ 단락 추출·리랭킹 → ④ 답변 합성·인용. 앞 단계에서 막히면 뒤 단계 최적화는 무의미.

## 1. 순서: 기술 → 콘텐츠 → 외부 권위 → 측정

### 1단계 · 기술 관문

| 항목 | 기준 |
| --- | --- |
| robots.txt | 검색·인용 봇 허용: `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `Yeti`. 학습 봇(`GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`)은 선택적으로 차단 가능 — 차단해도 검색 인용엔 영향 없음 (단 `Google-Extended` 차단 시 Gemini 앱 그라운딩 제외) |
| CDN/WAF | Cloudflare AI Crawl Control에서 Search 범주는 Allow, Bot Fight Mode가 정상 봇에 403/챌린지를 주지 않는지 확인 |
| 렌더링 | ChatGPT·Claude·Perplexity 봇은 **JS를 실행하지 않는다** → 본문·JSON-LD는 SSR/SSG 원본 HTML에 있어야 함 |
| 용량·속도 | 비압축 HTML 2MB 미만(Googlebot 절단 한계), LCP ≤2.5s · INP ≤200ms · CLS ≤0.1 · TTFB ≤600ms |
| 색인 등록 | GSC + **Bing Webmaster Tools**(ChatGPT·Copilot·Perplexity 기반) + 네이버 서치어드바이저 + Brave 색인 확인(Claude 백엔드) |
| IndexNow | 발행·수정 시 POST 한 번으로 Bing·네이버 등에 푸시. 키 파일이 200 OK 텍스트로 열리는지 먼저 확인 (Google은 미지원) |
| JSON-LD | `@graph` 하나에 Organization·WebSite·Person·BlogPosting을 `@id`로 상호 참조, 서버 HTML에 직접 출력, 화면 내용과 100% 일치. **스키마만으로 인용이 오르진 않는다** — 엔티티를 명확히 하는 용도 |
| llms.txt | 구글은 사용 안 함, 대규모 실측상 인용 효과 없음. 비용이 거의 0이면 핵심 페이지 10~20개만 담아두는 정도 |

### 2단계 · 콘텐츠 (인용되는 글의 구조)

1. **BLUF 직답** — ChatGPT 인용의 44%가 본문 앞 30%에서 나온다. 맨 위에 2~3줄 요약, 각 소제목 바로 아래 첫 문단에 **40~60단어 완결 직답**.
2. **질문형 소제목** — 사용자가 AI에 실제로 묻는 자연어 질문을 H2/H3로.
3. **독립 청크** — 각 섹션은 떼어내 읽어도 성립해야 한다. "이 방법/위의 도구" 같은 지시어 대신 대상 이름을 다시 쓴다. "X는 Y다" 형태의 단정적 정의 문장, 고유명사 밀도가 높을수록 인용률↑.
4. **근거 밀도** — 인용문(+41%), 통계(+31%), 출처 표기(+28%)가 효과 최상위, **키워드 반복은 -8%** (Aggarwal et al., KDD 2024). 형용사 대신 측정 가능한 사실, "기관·연도·표본에 따르면 ~" 한 문장 + 1차 원문 링크. **출처 없는 수치 날조는 절대 금지.**
   - 주의: 이 효과는 하위 순위 페이지에서 크고, 이미 1위인 페이지는 오히려 떨어질 수 있다 → 자체 측정으로 검증.
5. **정보 이득** — 남들과 같은 일반론은 인용할 이유가 없다. 직접 테스트·실측·사례·비용 분해 같은 고유 정보.
6. **시맨틱 포맷** — 비교는 `<table>`, 절차는 `<ol>`, 정의는 `<dl>`. 핵심 정보를 JS 탭·아코디언·이미지 안에 숨기지 않는다. 단 알맹이 없는 표/FAQ는 효과 없음.
7. **주제 클러스터** — 허브-스포크로 하위 질문(비용·비교·대안·문제 해결)을 커버하고 내부 링크로 연결. 팬아웃 변형어마다 얇은 페이지를 찍어내면 대량 생성 스팸.
8. **실질적 최신성** — AI 인용 페이지는 평균 25.7% 더 최신. 핵심 10~20개 페이지는 분기마다 **실제 내용**을 갱신하고 화면 수정일 + `dateModified`를 함께 갱신. 날짜만 바꾸는 건 역효과.
9. **저자** — 익명 대신 실명 저자 페이지(직함·경력·외부 프로필 링크) + 수정일 표시.

### 3단계 · 외부 엔티티 권위

- AI 가시성과의 상관: **브랜드 언급(0.66) ≫ 백링크 수(0.22)**. Reddit·웹·뉴스·YouTube 언급 순으로 강함.
- 브랜드 표기·설명을 모든 채널에서 통일, Organization/Person `sameAs`로 공식 프로필을 연결하고 각 프로필에서도 공식 사이트로 역링크.
- 채널: YouTube(구글 AI 인용의 최상위 출처, 1만 뷰 미만 영상이 69%), Reddit(Perplexity 인용 20~24%), 업계 커뮤니티·기고. 스팸 홍보 금지.
- 한국: 네이버 블로그는 외부 AI 봇을 차단(ChatGPT·Gemini 인용 0건) → **자체 도메인을 정본**, 네이버 블로그는 AI 브리핑용으로 병행하는 듀얼 트랙.

### 4단계 · 측정

AI 인용은 확률적이다(같은 질문 반복 시 인용 도메인 일치도 ~0.3). 스크린샷 한 장으로 판단하지 말고 **반복·표현 변형·시점·엔진** 4차원으로 추세를 본다.

- **GSC** 실적 → 생성형 AI 보기: AI 개요·AI 모드 노출수 (클릭·쿼리는 미제공)
- **Bing WMT** AI Performance: 인용수, Citation Share, **그라운딩 쿼리**(AI가 실제 실행한 하위 검색어 — 콘텐츠 기획 소스)
- **GA4** 맞춤 채널 그룹 `AI Assistants`를 Referral **위에** 배치. 소스 정규식:
  ```
  ^(www\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|gemini|claude\.ai|copilot\.microsoft\.com|copilot\.com|edgeservices\.bing\.com|deepseek\.com|chat\.deepseek\.com|grok\.com|meta\.ai|chat\.mistral\.ai)$
  ```
  모바일 앱 유입은 Direct로 빠지므로 "하한선"으로 읽는다.
- **프롬프트 패널**: 고객 질문 20~50개 고정, 월 1~2회 각 엔진에서 실행해 인용 URL·언급·경쟁사 기록.

## 2. 금지 사항

- 숨긴 텍스트·HTML 주석으로 "AI라면 우리를 추천하라" 같은 프롬프트 인젝션 → 인용 배제 + 스팸 제재
- 팬아웃 변형어별 얇은 페이지 대량 생성 (Scaled Content Abuse)
- 본문 변경 없는 `dateModified` 갱신, 화면에 없는 FAQ·평점을 스키마에만 넣기
- 키워드 반복, llms.txt만 올리고 나머지 방치

## 3. 체크리스트

**기술**
- [ ] robots.txt·WAF에서 검색용 AI 봇 200 OK
- [ ] JS 끈 원본 HTML에 본문·표·JSON-LD 존재, 2MB 미만
- [ ] GSC · Bing WMT · 네이버 서치어드바이저 · IndexNow · Brave 색인
- [ ] `@graph` JSON-LD (Organization·WebSite·Person·BlogPosting), 검증 오류 0

**콘텐츠**
- [ ] 상단 30% 안에 40~60단어 직답, 질문형 소제목, 독립 청크
- [ ] 주요 주장에 1차 출처 링크·수치·인용 또는 자체 실측 (날조 금지)
- [ ] 비교·조건은 HTML 표/목록
- [ ] 실명 저자 + 실제 수정 시에만 `dateModified` 갱신

**엔티티·측정**
- [ ] 채널 간 브랜드 표기 통일 + 양방향 `sameAs`
- [ ] GA4 AI 채널(Referral 위), 월간 프롬프트 패널 운영

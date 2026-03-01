import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '웹사이트 관리자 가이드 - 경기금속.철거',
  description: '웹사이트 관리 및 콘텐츠 수정 가이드',
}

export default function AdminGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="border-b pb-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
            웹사이트 관리자 가이드
          </h1>
          <p className="text-gray-600">경기금속.철거 - Next.js 15.4 웹 애플리케이션</p>
          <p className="text-sm text-gray-500 mt-2">웹사이트: https://www.철거119.kr</p>
        </div>

        {/* Download Button */}
        <div className="mb-8 p-6 bg-orange-50 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-3">📥 문서 다운로드</h2>
          <p className="text-gray-600 mb-4">
            이 가이드를 PDF로 다운로드하려면 브라우저의 인쇄 기능을 사용하세요.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => window.print()}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
            >
              PDF로 저장 (Ctrl + P)
            </button>
            <Link
              href="/"
              className="bg-gray-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-900 transition-colors"
            >
              메인 페이지로
            </Link>
          </div>
        </div>

        {/* Table of Contents */}
        <nav className="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">목차</h2>
          <ol className="space-y-2 text-sm">
            <li><a href="#structure" className="text-orange-600 hover:underline">1. 프로젝트 구조</a></li>
            <li><a href="#setup" className="text-orange-600 hover:underline">2. 개발 환경 설정</a></li>
            <li><a href="#content" className="text-orange-600 hover:underline">3. 콘텐츠 수정 방법</a></li>
            <li><a href="#services" className="text-orange-600 hover:underline">4. 서비스 관리</a></li>
            <li><a href="#portfolio" className="text-orange-600 hover:underline">5. 포트폴리오 관리</a></li>
            <li><a href="#company" className="text-orange-600 hover:underline">6. 회사 정보 수정</a></li>
            <li><a href="#images" className="text-orange-600 hover:underline">7. 이미지 관리</a></li>
            <li><a href="#deploy" className="text-orange-600 hover:underline">8. 배포 방법</a></li>
            <li><a href="#troubleshooting" className="text-orange-600 hover:underline">9. 트러블슈팅</a></li>
            <li><a href="#maintenance" className="text-orange-600 hover:underline">10. 유지보수 가이드</a></li>
          </ol>
        </nav>

        {/* Content Sections */}

        {/* 1. 프로젝트 구조 */}
        <section id="structure" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            1. 프로젝트 구조
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">1-1. 디렉토리 구조</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs">
{`my-app/
├── src/
│   ├── app/                    # Next.js App Router (라우팅)
│   │   ├── layout.tsx          # 전역 레이아웃
│   │   ├── page.tsx            # 메인 페이지
│   │   └── naver-ad-guide/     # 네이버 광고 가이드 페이지
│   ├── page/                   # 페이지 컴포넌트 (UI)
│   │   └── home/
│   │       ├── hero-section.tsx
│   │       ├── services-section.tsx
│   │       ├── portfolio-section.tsx
│   │       ├── process-section.tsx
│   │       └── reasons-section.tsx
│   ├── api/                    # API 및 데이터
│   │   └── _mock/
│   │       └── company.ts      # ⭐ 회사 정보, 서비스, 포트폴리오 데이터
│   └── state/                  # 상태 관리
├── public/                     # 정적 파일 (이미지, 비디오)
│   ├── services/               # 서비스 이미지
│   ├── portfolio/              # 포트폴리오 이미지
│   └── hero-background.mp4     # 배경 동영상
└── package.json`}
            </pre>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold">파일 경로</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">역할</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">수정 빈도</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm font-mono">src/api/_mock/company.ts</td>
                  <td className="px-4 py-3 text-sm">데이터 중앙 관리</td>
                  <td className="px-4 py-3 text-sm">높음 ⭐⭐⭐</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">src/page/home/services-section.tsx</td>
                  <td className="px-4 py-3 text-sm">서비스 섹션 UI</td>
                  <td className="px-4 py-3 text-sm">중간 ⭐⭐</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm font-mono">public/ 폴더</td>
                  <td className="px-4 py-3 text-sm">이미지, 비디오</td>
                  <td className="px-4 py-3 text-sm">높음 ⭐⭐⭐</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. 개발 환경 설정 */}
        <section id="setup" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            2. 개발 환경 설정
          </h2>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">필수 소프트웨어</h3>
              <ul className="list-disc ml-6 space-y-2 text-gray-700">
                <li><strong>Node.js</strong>: v18 이상 (권장: v20)</li>
                <li><strong>pnpm</strong>: 패키지 매니저</li>
                <li><strong>Git</strong>: 버전 관리</li>
                <li><strong>VSCode</strong>: 코드 에디터 (권장)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">개발 서버 실행</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm">
{`# 개발 서버 시작
pnpm run dev

# 브라우저에서 확인
http://localhost:3000

# 타입 체크 + 린트 검사
pnpm run validate

# 빌드 (배포 전 확인)
pnpm run build`}
              </pre>
            </div>
          </div>
        </section>

        {/* 3. 콘텐츠 수정 방법 */}
        <section id="content" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            3. 콘텐츠 수정 방법
          </h2>

          <div className="bg-orange-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">📁 데이터 파일 위치</h3>
            <p className="text-gray-700 mb-3">
              모든 콘텐츠 데이터는 <strong>한 곳</strong>에서 관리됩니다:
            </p>
            <code className="bg-white px-3 py-1 rounded text-orange-600 font-mono text-sm">
              src/api/_mock/company.ts
            </code>
          </div>

          <div className="space-y-4">
            <p className="text-gray-700">이 파일에서 다음을 수정할 수 있습니다:</p>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li>회사 정보 (상호명, 전화번호, 주소)</li>
              <li>통계 정보 (시공 건수, 업력, 만족도)</li>
              <li>서비스 목록</li>
              <li>포트폴리오 목록</li>
              <li>시공절차</li>
              <li>선택이유</li>
            </ul>
          </div>

          <div className="mt-6 bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-3">수정 절차</h3>
            <ol className="list-decimal ml-6 space-y-2 text-gray-700">
              <li>VSCode에서 <code className="bg-white px-2 py-1 rounded text-sm">src/api/_mock/company.ts</code> 열기</li>
              <li>내용 수정</li>
              <li><kbd className="bg-white px-2 py-1 rounded border border-gray-300 text-sm">Ctrl + S</kbd> 저장</li>
              <li>브라우저에서 자동 새로고침 확인</li>
            </ol>
          </div>
        </section>

        {/* 4. 서비스 관리 */}
        <section id="services" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            4. 서비스 관리
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">서비스 데이터 구조</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`export const services = [
  {
    id: 1,                          // 고유 ID (변경 금지)
    title: '금속 해체 철거',         // 서비스 제목
    description: '노후 건물...',     // 서비스 설명
    icon: 'building',               // 아이콘 종류
    image: '/services/building-demolition.jpg',  // 이미지 경로
    features: [                     // 주요 특징 (3개)
      '건물 구조 안전 분석',
      '폐기물 처리 일괄 진행',
      '인허가 서류 대행'
    ],
  },
]`}
            </pre>
          </div>

          <div className="space-y-6">
            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <h4 className="font-bold text-green-900 mb-2">✅ 서비스 추가하기</h4>
              <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
{`{
  id: 7,  // 다음 번호
  title: '건물 해체',
  description: '안전하게 건물을 해체합니다.',
  icon: 'building',
  image: '/services/new-service.jpg',
  features: ['안전 관리', '신속한 작업', '합리적인 가격'],
}`}
              </pre>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <h4 className="font-bold text-yellow-900 mb-2">⚠️ 주의사항</h4>
              <ul className="list-disc ml-6 text-sm text-yellow-900">
                <li><code>id</code>는 고유해야 함 (중복 금지)</li>
                <li><code>image</code> 경로의 파일이 <code>public/services/</code>에 있어야 함</li>
                <li><code>features</code>는 배열 형태로 3개 권장</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. 포트폴리오 관리 */}
        <section id="portfolio" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            5. 포트폴리오 관리
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">포트폴리오 데이터 구조</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`export const portfolios = [
  {
    id: 101,                        // 고유 ID
    title: '인천 금속 해체 철거',   // 프로젝트명
    category: '금속 해체 철거',     // 카테고리
    area: '850㎡',                  // 시공 면적
    duration: '7일',                // 작업 기간
    image: '/portfolio/metal-demolition-1.jpg',
  },
]`}
            </pre>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-3">현재 사용 가능한 카테고리</h3>
            <ul className="list-disc ml-6 space-y-1 text-gray-700">
              <li><code className="bg-white px-2 py-1 rounded">&apos;금속 해체 철거&apos;</code></li>
              <li><code className="bg-white px-2 py-1 rounded">&apos;금속·스크랩 처리&apos;</code></li>
              <li><code className="bg-white px-2 py-1 rounded">&apos;폐기물 처리&apos;</code></li>
            </ul>
            <p className="mt-3 text-sm text-blue-900">
              ⚠️ 카테고리명을 정확히 입력해야 필터링이 작동합니다.
            </p>
          </div>
        </section>

        {/* 6. 회사 정보 수정 */}
        <section id="company" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            6. 회사 정보 수정
          </h2>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">회사 기본 정보</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`export const companyInfo = {
  name: '경기금속.철거',
  ceo: '서민철',
  phone: '010-9820-1587',        // ⭐ 전화번호
  address: '인천광역시 미추홀구 참외전로 305-1 1층',  // ⭐ 주소
  email: 'contact@ggmetaldemo.co.kr',  // ⭐ 이메일
  businessHours: '평일 08:00 ~ 18:00',
  slogan: '안전하고 신속한 철거, 경기금속.철거가 함께합니다',
}`}
            </pre>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">통계 정보 수정</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`export const stats = [
  { label: '누적 시공 건수', value: 3800, suffix: '건+' },
  { label: '업력', value: 20, suffix: '년+' },
  { label: '고객 만족도', value: 98, suffix: '%' },
  { label: '전문 인력', value: 45, suffix: '명' },
]`}
            </pre>
          </div>
        </section>

        {/* 7. 이미지 관리 */}
        <section id="images" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            7. 이미지 관리
          </h2>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">이미지 폴더 구조</h3>
              <pre className="bg-white p-4 rounded text-sm">
{`public/
├── services/          # 서비스 이미지
├── portfolio/         # 포트폴리오 이미지
└── hero-background.mp4  # 배경 동영상`}
              </pre>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">권장 이미지 사양</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>서비스 이미지:</strong> 800×600px, &lt; 200KB</li>
                <li><strong>포트폴리오:</strong> 1200×800px, &lt; 500KB</li>
                <li><strong>형식:</strong> JPG, PNG, WebP</li>
                <li><strong>파일명:</strong> 영문 소문자, 하이픈 사용 (예: new-service.jpg)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">이미지 추가 절차</h3>
              <ol className="list-decimal ml-6 space-y-2 text-gray-700">
                <li>이미지 파일 준비 (사양 확인)</li>
                <li>VSCode에서 <code>public/services/</code> 또는 <code>public/portfolio/</code> 폴더에 드래그 앤 드롭</li>
                <li>코드에서 경로 참조: <code>image: &apos;/services/new-service.jpg&apos;</code></li>
              </ol>
            </div>
          </div>
        </section>

        {/* 8. 배포 방법 */}
        <section id="deploy" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            8. 배포 방법
          </h2>

          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Git 커밋 및 배포</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm">
{`# 변경된 파일 확인
git status

# 모든 변경사항 추가
git add .

# 커밋 (메시지 작성)
git commit -m "포트폴리오 3건 추가"

# 원격 저장소에 푸시 (자동 배포)
git push`}
              </pre>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-blue-900 mb-3">자동 배포 프로세스</h3>
              <ol className="list-decimal ml-6 space-y-2 text-blue-900">
                <li><code>git push</code> 실행</li>
                <li>MVPStar가 변경사항 감지</li>
                <li>자동으로 빌드 및 배포</li>
                <li>약 2~5분 후 https://www.철거119.kr 에 반영</li>
              </ol>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-yellow-900 mb-3">배포 전 체크리스트</h3>
              <ul className="space-y-2 text-yellow-900">
                <li>✅ <code>pnpm run dev</code> - 로컬에서 정상 동작 확인</li>
                <li>✅ <code>pnpm run validate</code> - 타입 체크 및 린트 검사</li>
                <li>✅ <code>pnpm run build</code> - 빌드 테스트</li>
                <li>✅ 모든 이미지 정상 표시 확인</li>
                <li>✅ 전화번호, 이메일 등 연락처 정확성 확인</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 9. 트러블슈팅 */}
        <section id="troubleshooting" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            9. 트러블슈팅
          </h2>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">❌ 개발 서버가 시작되지 않음</h3>
              <p className="text-gray-700 mb-3"><strong>증상:</strong> <code>Error: Cannot find module...</code></p>
              <p className="text-gray-700 mb-3"><strong>해결:</strong></p>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded text-sm">
{`rm -rf node_modules
pnpm install
pnpm run dev`}
              </pre>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">❌ 이미지가 표시되지 않음</h3>
              <p className="text-gray-700 mb-3"><strong>원인:</strong></p>
              <ul className="list-disc ml-6 space-y-1 text-gray-700">
                <li>파일 경로 오류 - <code>/services/image.jpg</code> 형식 확인</li>
                <li>파일명 대소문자 확인</li>
                <li><code>public/</code> 폴더에 파일 존재 확인</li>
              </ul>
              <p className="text-gray-700 mt-3"><strong>해결:</strong> 브라우저 하드 새로고침 (Ctrl + Shift + R)</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">❌ 데이터 변경이 반영되지 않음</h3>
              <p className="text-gray-700 mb-3"><strong>해결:</strong></p>
              <ol className="list-decimal ml-6 space-y-2 text-gray-700">
                <li>파일 저장 확인 (Ctrl + S)</li>
                <li>개발 서버 재시작 (Ctrl + C 후 <code>pnpm run dev</code>)</li>
                <li>브라우저 하드 새로고침</li>
              </ol>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">❌ TypeScript 오류</h3>
              <p className="text-gray-700 mb-3"><strong>증상:</strong> <code>Type &apos;string&apos; is not assignable to type &apos;number&apos;</code></p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div className="bg-red-50 p-4 rounded">
                  <p className="text-sm font-bold text-red-900 mb-2">❌ 잘못된 예</p>
                  <code className="text-sm">{`{ value: '100', suffix: '%' }`}</code>
                </div>
                <div className="bg-green-50 p-4 rounded">
                  <p className="text-sm font-bold text-green-900 mb-2">✅ 올바른 예</p>
                  <code className="text-sm">{`{ value: 100, suffix: '%' }`}</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. 유지보수 가이드 */}
        <section id="maintenance" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            10. 유지보수 가이드
          </h2>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">정기 점검 항목</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-orange-600 mb-2">월 1회</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>□ 포트폴리오 업데이트</li>
                    <li>□ 서비스 내용 검토</li>
                    <li>□ 회사 정보 최신화</li>
                    <li>□ 통계 정보 업데이트</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-orange-600 mb-2">분기 1회</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>□ 이미지 최적화</li>
                    <li>□ 포트폴리오 아카이빙</li>
                    <li>□ 피드백 반영</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-orange-600 mb-2">연 1회</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>□ 패키지 업데이트</li>
                    <li>□ 보안 취약점 점검</li>
                    <li>□ 도메인 갱신 확인</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h3 className="text-lg font-bold text-red-900 mb-3">⚠️ 보안 주의사항</h3>
              <div className="space-y-2 text-red-900">
                <p><strong>절대 노출 금지:</strong></p>
                <ul className="list-disc ml-6 text-sm">
                  <li>데이터베이스 비밀번호</li>
                  <li>API 키</li>
                  <li>관리자 계정 정보</li>
                </ul>
                <p className="mt-3"><strong>공개 가능 정보:</strong></p>
                <ul className="list-disc ml-6 text-sm">
                  <li>회사 전화번호, 이메일, 주소</li>
                  <li>서비스 내용 및 포트폴리오</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <section className="border-t pt-8">
          <h2 className="text-xl font-black text-gray-900 mb-4">기술 지원</h2>
          <div className="bg-gray-50 p-6 rounded-lg space-y-2">
            <p><strong>전화:</strong> <a href="tel:010-9820-1587" className="text-orange-600 hover:underline">010-9820-1587</a></p>
            <p><strong>이메일:</strong> <a href="mailto:contact@ggmetaldemo.co.kr" className="text-orange-600 hover:underline">contact@ggmetaldemo.co.kr</a></p>
            <p><strong>주소:</strong> 인천광역시 미추홀구 참외전로 305-1 1층</p>
          </div>

          <div className="mt-6 text-center space-y-4">
            <button
              onClick={() => window.print()}
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors mr-4"
            >
              PDF로 저장
            </button>
            <Link
              href="/"
              className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-900 transition-colors"
            >
              메인 페이지로
            </Link>
          </div>
        </section>

        {/* Document Info */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
          <p>작성 일자: 2026년 2월 28일 | 문서 버전: v1.0 | 작성자: 경기금속.철거 개발팀</p>
        </div>
      </div>
    </div>
  )
}

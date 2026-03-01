import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '네이버 검색광고 가이드 - 경기금속.철거',
  description: '네이버 검색광고 운영 가이드 - 키워드 전략, 광고 문구, 예산 관리',
}

export default function NaverAdGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="border-b pb-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
            네이버 검색광고 가이드
          </h1>
          <p className="text-gray-600">경기금속.철거</p>
        </div>

        {/* 목차 */}
        <nav className="bg-orange-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">목차</h2>
          <ol className="space-y-2 text-sm">
            <li><a href="#start" className="text-orange-600 hover:underline">1. 네이버 검색광고 시작하기</a></li>
            <li><a href="#campaign" className="text-orange-600 hover:underline">2. 캠페인 생성</a></li>
            <li><a href="#keywords" className="text-orange-600 hover:underline">3. 키워드 전략</a></li>
            <li><a href="#ad-copy" className="text-orange-600 hover:underline">4. 광고 문구 작성</a></li>
            <li><a href="#budget" className="text-orange-600 hover:underline">5. 예산 및 입찰 전략</a></li>
            <li><a href="#metrics" className="text-orange-600 hover:underline">6. 성과 측정 지표</a></li>
            <li><a href="#optimization" className="text-orange-600 hover:underline">7. 최적화 팁</a></li>
          </ol>
        </nav>

        {/* 1. 네이버 검색광고 시작하기 */}
        <section id="start" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            1. 네이버 검색광고 시작하기
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">1-1. 계정 개설</h3>
              <ol className="space-y-3 ml-6">
                <li className="flex gap-2">
                  <span className="font-bold text-orange-500">1.</span>
                  <div>
                    <strong>네이버 검색광고 사이트 접속</strong>
                    <ul className="list-disc ml-6 mt-1 text-gray-600">
                      <li><a href="https://searchad.naver.com" target="_blank" rel="noopener" className="text-orange-600 hover:underline">https://searchad.naver.com</a> 접속</li>
                      <li>네이버 아이디로 로그인</li>
                    </ul>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-orange-500">2.</span>
                  <div>
                    <strong>사업자 등록</strong>
                    <ul className="list-disc ml-6 mt-1 text-gray-600">
                      <li>사업자등록증 준비</li>
                      <li>사업자번호, 상호명, 대표자명 입력</li>
                      <li>사업자 인증 완료</li>
                    </ul>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-orange-500">3.</span>
                  <div>
                    <strong>광고 계정 생성</strong>
                    <ul className="list-disc ml-6 mt-1 text-gray-600">
                      <li>광고주 정보 입력</li>
                      <li>연락처, 이메일 등록</li>
                      <li>결제 수단 등록 (신용카드 or 계좌이체)</li>
                    </ul>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 2. 캠페인 생성 */}
        <section id="campaign" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            2. 캠페인 생성
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg space-y-4">
            <div>
              <strong className="text-gray-900">캠페인명:</strong>
              <span className="ml-2 text-gray-600">경기금속철거_검색광고_2026</span>
            </div>
            <div>
              <strong className="text-gray-900">일 예산:</strong>
              <span className="ml-2 text-gray-600">20,000원 ~ 50,000원 (월 60만원~150만원)</span>
            </div>
            <div>
              <strong className="text-gray-900">노출 지역:</strong>
              <span className="ml-2 text-gray-600">인천, 경기, 서울</span>
            </div>
            <div>
              <strong className="text-gray-900">노출 시간:</strong>
              <span className="ml-2 text-gray-600">평일 08:00~18:00 집중 노출</span>
            </div>
          </div>
        </section>

        {/* 3. 키워드 전략 */}
        <section id="keywords" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            3. 키워드 전략
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">3-1. 핵심 키워드 (높은 우선순위)</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                  <thead className="bg-orange-500 text-white">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-bold">키워드</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">월 검색량</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">권장 입찰가</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">광고 순위 목표</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">철거업체</td>
                      <td className="px-4 py-3 text-sm text-gray-600">높음</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,500원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 text-sm">인천철거업체</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,200원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">경기철거업체</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,200원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 text-sm">금속철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,000원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">금속해체</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,000원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">3-2. 전문 키워드 (중간 우선순위)</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                  <thead className="bg-gray-800 text-white">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-bold">키워드</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">월 검색량</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">권장 입찰가</th>
                      <th className="px-4 py-3 text-left text-sm font-bold">광고 순위 목표</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">기계식주차기철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,500원</td>
                      <td className="px-4 py-3 text-sm">1~2위</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 text-sm">주차타워철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">낮음</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,200원</td>
                      <td className="px-4 py-3 text-sm">1~2위</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">공장철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">중간</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,000원</td>
                      <td className="px-4 py-3 text-sm">1~3위</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 text-sm">호이스트철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">낮음</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,000원</td>
                      <td className="px-4 py-3 text-sm">1~2위</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="px-4 py-3 text-sm">승강기철거</td>
                      <td className="px-4 py-3 text-sm text-gray-600">낮음</td>
                      <td className="px-4 py-3 text-sm font-bold text-orange-600">1,000원</td>
                      <td className="px-4 py-3 text-sm">1~2위</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 광고 문구 작성 */}
        <section id="ad-copy" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            4. 광고 문구 작성
          </h2>

          <div className="space-y-6">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">조합 1 - 지역 타겟</h3>
              <div className="space-y-2">
                <p><strong className="text-gray-700">제목:</strong> <span className="text-gray-900">인천 금속철거 전문업체</span></p>
                <p><strong className="text-gray-700">설명:</strong> <span className="text-gray-900">금속해체부터 폐기물처리까지 원스톱. 전문인력 45명 보유. 지금 무료 견적 받으세요.</span></p>
                <p><strong className="text-gray-700">URL:</strong> <a href="https://www.철거119.kr" className="text-orange-600 hover:underline">https://www.철거119.kr</a></p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">조합 2 - 전문성 강조</h3>
              <div className="space-y-2">
                <p><strong className="text-gray-700">제목:</strong> <span className="text-gray-900">기계식주차기 철거 전문</span></p>
                <p><strong className="text-gray-700">설명:</strong> <span className="text-gray-900">20년 이상 시공 경험 3,800건+. 스크랩 현금 정산 가능. 합리적인 가격 보장.</span></p>
                <p><strong className="text-gray-700">URL:</strong> <a href="https://www.철거119.kr" className="text-orange-600 hover:underline">https://www.철거119.kr</a></p>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">조합 3 - 긴급 대응</h3>
              <div className="space-y-2">
                <p><strong className="text-gray-700">제목:</strong> <span className="text-gray-900">무료 견적 당일 방문</span></p>
                <p><strong className="text-gray-700">설명:</strong> <span className="text-gray-900">기계식주차기·주차타워·공장철거 전문. 안전관리 철저. 신속한 현장 대응. 010-9820-1587</span></p>
                <p><strong className="text-gray-700">URL:</strong> <a href="https://www.철거119.kr" className="text-orange-600 hover:underline">https://www.철거119.kr</a></p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 예산 및 입찰 전략 */}
        <section id="budget" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            5. 예산 및 입찰 전략
          </h2>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold">예산 규모</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">일 예산</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">예상 클릭 수</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">예상 상담 수</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">예상 계약 수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm">소규모</td>
                  <td className="px-4 py-3 text-sm font-bold">20,000원</td>
                  <td className="px-4 py-3 text-sm">15~20클릭</td>
                  <td className="px-4 py-3 text-sm">3~5건</td>
                  <td className="px-4 py-3 text-sm">1~2건</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 text-sm">중규모</td>
                  <td className="px-4 py-3 text-sm font-bold">35,000원</td>
                  <td className="px-4 py-3 text-sm">25~35클릭</td>
                  <td className="px-4 py-3 text-sm">5~8건</td>
                  <td className="px-4 py-3 text-sm">2~3건</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm">대규모</td>
                  <td className="px-4 py-3 text-sm font-bold">50,000원</td>
                  <td className="px-4 py-3 text-sm">35~50클릭</td>
                  <td className="px-4 py-3 text-sm">8~12건</td>
                  <td className="px-4 py-3 text-sm">3~5건</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">입찰 전략</h3>
            <ol className="space-y-3">
              <li>
                <strong className="text-orange-600">초기 2주:</strong> 높은 입찰가로 시작 (1,500~2,000원)
                <ul className="list-disc ml-6 mt-1 text-gray-600">
                  <li>데이터 수집 목적</li>
                  <li>클릭률(CTR), 전환율 파악</li>
                </ul>
              </li>
              <li>
                <strong className="text-orange-600">2~4주차:</strong> 키워드별 성과 분석
                <ul className="list-disc ml-6 mt-1 text-gray-600">
                  <li>전환율 높은 키워드 → 입찰가 유지 or 상향</li>
                  <li>전환율 낮은 키워드 → 입찰가 하향 or 삭제</li>
                </ul>
              </li>
              <li>
                <strong className="text-orange-600">4주 이후:</strong> 최적화 운영
                <ul className="list-disc ml-6 mt-1 text-gray-600">
                  <li>ROI 기준 키워드 관리</li>
                  <li>신규 키워드 지속 테스트</li>
                </ul>
              </li>
            </ol>
          </div>
        </section>

        {/* 6. 성과 측정 지표 */}
        <section id="metrics" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            6. 성과 측정 지표
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold">지표명</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">목표 수치</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">측정 방법</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm">클릭률(CTR)</td>
                  <td className="px-4 py-3 text-sm font-bold text-orange-600">3% 이상</td>
                  <td className="px-4 py-3 text-sm text-gray-600">(클릭 수 / 노출 수) × 100</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 text-sm">전환율</td>
                  <td className="px-4 py-3 text-sm font-bold text-orange-600">20% 이상</td>
                  <td className="px-4 py-3 text-sm text-gray-600">(상담 수 / 클릭 수) × 100</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm">클릭당 비용(CPC)</td>
                  <td className="px-4 py-3 text-sm font-bold text-orange-600">1,200원 이하</td>
                  <td className="px-4 py-3 text-sm text-gray-600">총 광고비 / 총 클릭 수</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 text-sm">상담당 비용(CPL)</td>
                  <td className="px-4 py-3 text-sm font-bold text-orange-600">6,000원 이하</td>
                  <td className="px-4 py-3 text-sm text-gray-600">총 광고비 / 총 상담 수</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 text-sm">광고 투자 수익률(ROAS)</td>
                  <td className="px-4 py-3 text-sm font-bold text-orange-600">500% 이상</td>
                  <td className="px-4 py-3 text-sm text-gray-600">(매출 / 광고비) × 100</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. 최적화 팁 */}
        <section id="optimization" className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 border-l-4 border-orange-500 pl-4">
            7. 최적화 팁
          </h2>

          <div className="space-y-6">
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">제외 키워드 설정</h3>
              <p className="text-gray-600 mb-2">수익성 낮은 검색어 제외:</p>
              <ul className="list-disc ml-6 text-gray-600">
                <li>&quot;무료&quot;, &quot;공짜&quot;, &quot;DIY&quot;, &quot;셀프&quot; → 수익성 낮음</li>
                <li>&quot;학원&quot;, &quot;교육&quot;, &quot;자격증&quot; → 업종 무관</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">A/B 테스트</h3>
              <ul className="list-disc ml-6 text-gray-600">
                <li>동일 키워드에 2~3개 광고 문구 동시 운영</li>
                <li>2주 후 성과 비교하여 저성과 문구 교체</li>
              </ul>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-3">랜딩 페이지 최적화</h3>
              <ul className="list-disc ml-6 text-gray-600">
                <li><strong>URL:</strong> <a href="https://www.철거119.kr" className="text-orange-600 hover:underline">https://www.철거119.kr</a></li>
                <li><strong>전화번호:</strong> 010-9820-1587 크게 노출</li>
                <li><strong>상담 버튼:</strong> &quot;무료 견적 받기&quot; 버튼을 상단에 배치</li>
                <li><strong>신뢰 요소:</strong> &quot;20년 경력&quot;, &quot;시공 3,800건&quot; 등 실적 강조</li>
                <li><strong>모바일 최적화:</strong> 클릭-to-call 버튼 (전화 바로 걸기)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer - Contact */}
        <section className="border-t pt-8">
          <h2 className="text-xl font-black text-gray-900 mb-4">문의 및 상담</h2>
          <div className="bg-gray-50 p-6 rounded-lg space-y-2">
            <p><strong className="text-gray-700">전화:</strong> <a href="tel:010-9820-1587" className="text-orange-600 hover:underline">010-9820-1587</a></p>
            <p><strong className="text-gray-700">이메일:</strong> <a href="mailto:contact@ggmetaldemo.co.kr" className="text-orange-600 hover:underline">contact@ggmetaldemo.co.kr</a></p>
            <p><strong className="text-gray-700">주소:</strong> 인천광역시 미추홀구 참외전로 305-1 1층</p>
            <p><strong className="text-gray-700">영업시간:</strong> 평일 08:00~18:00</p>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
            >
              메인 페이지로 돌아가기
            </Link>
          </div>
        </section>

        {/* Document Info */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
          <p>작성 일자: 2026년 2월 28일 | 문서 버전: v1.0</p>
        </div>
      </div>
    </div>
  )
}

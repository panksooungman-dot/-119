export const companyInfo = {
  name: '경기금속.철거',
  nameEn: 'Gyeonggi Metal Demolition',
  ceo: '서민철',
  phone: '010-9820-1587',
  address: '인천광역시 미추홀구 참외전로 305-1 1층',
  email: 'contact@ggmetaldemo.co.kr',
  businessHours: '평일 08:00 ~ 18:00',
  slogan: '안전하고 신속한 철거, 경기금속.철거가 함께합니다',
  subSlogan: '20년 이상의 경험으로 쌓아온 신뢰, 전문 기술로 완성하는 완벽한 철거',
}

export const stats = [
  { label: '누적 시공 건수', value: 3800, suffix: '건+', duration: 2 },
  { label: '업력', value: 20, suffix: '년+', duration: 1.5 },
  { label: '고객 만족도', value: 98, suffix: '%', duration: 2 },
  { label: '전문 인력', value: 45, suffix: '명', duration: 1.5 },
]

export const services = [
  {
    id: 1,
    title: '건물 완전 철거',
    description: '노후 건물, 공장, 창고 등 모든 규모의 건물 완전 철거. 안전 관리 철저히 준수하며 신속하게 진행합니다.',
    icon: 'building',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80',
    features: ['건물 구조 안전 분석', '폐기물 처리 일괄 진행', '인허가 서류 대행'],
  },
  {
    id: 2,
    title: '인테리어 철거',
    description: '사무실, 상가, 주택 내부 인테리어 철거. 재개발·리모델링 전 단계를 빠르고 깔끔하게 처리합니다.',
    icon: 'hammer',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    features: ['최소 분진·소음 작업', '당일 폐기물 반출', '청소 마무리 서비스'],
  },
  {
    id: 3,
    title: '부분 철거',
    description: '특정 구역만 선택적으로 철거. 구조물 훼손 없이 원하는 부분만 정밀하게 해체합니다.',
    icon: 'wrench',
    image: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?w=600&q=80',
    features: ['정밀 선택 철거', '인접 구조물 보호', '최소 공기 진행'],
  },
  {
    id: 4,
    title: '금속·스크랩 처리',
    description: '철거 시 발생하는 금속 스크랩을 전문적으로 분리 수거·처리합니다. 재활용 가능 금속은 정산해드립니다.',
    icon: 'recycle',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    features: ['금속 자원 재활용', '스크랩 정산 서비스', '친환경 처리'],
  },
  {
    id: 5,
    title: '원상복구',
    description: '임대 만료, 폐업 시 원상복구 공사. 세입자 원상복구부터 대규모 상업시설까지 경험이 풍부합니다.',
    icon: 'refresh',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80',
    features: ['임대차 원상복구 전문', '폐업 지원 일괄 처리', '사진 기록 제공'],
  },
  {
    id: 6,
    title: '폐기물 처리',
    description: '건설 폐기물, 대형 폐기물 전문 처리. 법규에 맞는 적법한 폐기물 처리로 고객 부담을 덜어드립니다.',
    icon: 'trash',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80',
    features: ['건설폐기물 처리 허가', '적법 처리 증빙 제공', '대용량 처리 가능'],
  },
]

export const process = [
  {
    step: 1,
    title: '무료 상담',
    description: '전화 또는 카카오톡으로 상담 문의. 현장 규모와 작업 내용을 파악합니다.',
    icon: 'phone',
  },
  {
    step: 2,
    title: '현장 방문 견적',
    description: '전문 담당자가 직접 현장을 방문하여 정확한 견적을 산출합니다.',
    icon: 'map-pin',
  },
  {
    step: 3,
    title: '계약 및 일정 확정',
    description: '합리적인 견적 확인 후 계약. 작업 일정을 고객 편의에 맞게 조율합니다.',
    icon: 'file-check',
  },
  {
    step: 4,
    title: '안전 시공 완료',
    description: '안전 관리 철저히 준수하며 신속하게 작업 완료 후 현장 정리까지 마무리합니다.',
    icon: 'shield-check',
  },
]

export const portfolios = [
  {
    id: 1,
    title: '인천 미추홀구 공장 철거',
    category: '건물 완전 철거',
    area: '2,400㎡',
    duration: '15일',
    image: '/portfolio/1.jpg',
  },
  {
    id: 2,
    title: '경기 부천시 상가 원상복구',
    category: '원상복구',
    area: '320㎡',
    duration: '3일',
    image: '/portfolio/2.jpg',
  },
  {
    id: 3,
    title: '서울 강서구 주택 완전 철거',
    category: '건물 완전 철거',
    area: '580㎡',
    duration: '7일',
    image: '/portfolio/3.jpg',
  },
  {
    id: 4,
    title: '인천 남동구 창고 해체',
    category: '건물 완전 철거',
    area: '1,800㎡',
    duration: '10일',
    image: '/portfolio/4.jpg',
  },
  {
    id: 5,
    title: '경기 시흥시 주택 철거',
    category: '건물 완전 철거',
    area: '660㎡',
    duration: '5일',
    image: '/portfolio/5.jpg',
  },
  {
    id: 6,
    title: '서울 영등포구 사무실 원상복구',
    category: '원상복구',
    area: '450㎡',
    duration: '4일',
    image: '/portfolio/6.jpg',
  },
  {
    id: 7,
    title: '인천 연수구 다세대주택 철거',
    category: '건물 완전 철거',
    area: '890㎡',
    duration: '8일',
    image: '/portfolio/7.jpg',
  },
  {
    id: 8,
    title: '경기 안산시 공장 내부철거',
    category: '인테리어 철거',
    area: '1,200㎡',
    duration: '6일',
    image: '/portfolio/8.jpg',
  },
  {
    id: 9,
    title: '서울 구로구 상가 인테리어 철거',
    category: '인테리어 철거',
    area: '280㎡',
    duration: '2일',
    image: '/portfolio/9.jpg',
  },
  {
    id: 10,
    title: '인천 부평구 빌라 완전 철거',
    category: '건물 완전 철거',
    area: '720㎡',
    duration: '7일',
    image: '/portfolio/10.jpg',
  },
  {
    id: 11,
    title: '경기 광명시 주택 철거',
    category: '건물 완전 철거',
    area: '550㎡',
    duration: '5일',
    image: '/portfolio/11.jpg',
  },
  {
    id: 12,
    title: '서울 금천구 공장 금속 스크랩',
    category: '금속·스크랩 처리',
    area: '3,500㎡',
    duration: '12일',
    image: '/portfolio/12.jpg',
  },
  {
    id: 13,
    title: '인천 서구 창고 금속 처리',
    category: '금속·스크랩 처리',
    area: '2,800㎡',
    duration: '9일',
    image: '/portfolio/13.png',
  },
]

export const reasons = [
  {
    title: '무료 견적 및 상담',
    description: '현장 방문 견적 무료. 전화 한 통이면 전문가가 직접 방문하여 정확한 견적을 산출해드립니다.',
  },
  {
    title: '합리적인 가격 보장',
    description: '최저가 보장. 불필요한 비용 없이 합리적인 가격으로 최고의 품질을 제공합니다.',
  },
  {
    title: '신속한 대응',
    description: '당일 현장 방문 가능. 급한 철거 건도 빠르게 대응하여 고객의 시간을 아낍니다.',
  },
  {
    title: '20년 이상의 전문 경험',
    description: '수천 건의 철거 시공 경험. 축적된 노하우로 어떤 현장도 완벽하게 처리합니다.',
  },
  {
    title: '안전 시공 철저',
    description: '안전 관리 계획 수립과 전문 인력 배치. 사고 없는 안전한 작업을 최우선으로 합니다.',
  },
  {
    title: '합법적 폐기물 처리',
    description: '건설폐기물 처리 허가 보유. 적법한 처리로 고객에게 증빙 서류를 제공합니다.',
  },
  {
    title: '스크랩 현금 정산',
    description: '금속 스크랩 분리 수거 후 현금 정산. 철거 비용을 절감할 수 있습니다.',
  },
  {
    title: '투명한 견적',
    description: '숨김 비용 없는 명확한 견적서. 계약 후 추가 비용 발생이 전혀 없습니다.',
  },
]

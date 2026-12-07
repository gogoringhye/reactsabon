export const imagePath = (file) => `${import.meta.env?.BASE_URL ?? '/'}images/${file}.webp`;
export const categories = [
  { id: 'all', label: '전체', en: 'Shop all' },
  { id: 'holiday', label: '홀리데이', en: 'Holiday' },
  { id: 'body', label: '배쓰 & 바디', en: 'Bath & body' },
  { id: 'hand', label: '핸드 케어', en: 'Hand care' },
  { id: 'fragrance', label: '홈 & 향수', en: 'Home & fragrance' },
  { id: 'gift', label: '선물 세트', en: 'Gifts' },
];
// Official catalog reference for holiday items; other values are explicitly demo values.
// All filenames correspond to the user-provided image archive. Not an official shop.
export const products = [
  { id: 1, name: '뷰티 박스 2026', en: 'Holiday Beauty Box', category: 'gift', holiday: true, size: '기프트 세트', price: 98000, image: 'holiday-beauty-box', alternate: 'holiday-beauty-box-scene', tag: 'LIMITED', description: '홀리데이 패턴 패키지에 담긴 바디케어 기프트 셀렉션.' },
  { id: 2, name: '더 페스티브 보야지 키트 — 델리케이트자스민', en: 'The Festive Voyage · Jasmine', category: 'gift', holiday: true, size: '3종 리츄얼 세트', price: 59000, image: 'holiday-jasmine-kit', tag: 'GIFT', description: '샤워오일, 바디스크럽, 바디로션을 한 세트로 만나보는 홀리데이 리츄얼.' },
  { id: 3, name: '하이드레이팅 샤워오일 골든시트러스', en: 'Hydrating Shower Oil · Golden Citrus', category: 'body', holiday: true, size: '450ml', price: 59000, image: 'holiday-shower-oil-450', alternate: 'holiday-shower-oil-450-scene', tag: 'LIMITED', description: '골든시트러스 컬렉션의 샤워오일. 일상의 샤워 시간을 위한 향기로운 선택.' },
  { id: 4, name: '패브릭 미스트 골든시트러스', en: 'Fabric Mist · Golden Citrus', category: 'fragrance', holiday: true, size: '300ml', price: 55000, image: 'holiday-fabric-mist', alternate: 'holiday-fabric-mist-scene', tag: 'NEW', description: '공간의 분위기를 바꾸는 골든시트러스 컬렉션의 패브릭 미스트.' },
  { id: 5, name: '버터 핸드 크림 골든시트러스', en: 'Butter Hand Cream · Golden Citrus', category: 'hand', holiday: true, size: '75ml', price: 39000, image: 'holiday-hand-cream', alternate: 'holiday-hand-cream-scene', tag: 'LIMITED', description: '홀리데이 디자인의 골든시트러스 핸드크림.' },
  { id: 6, name: '바디로션 골든시트러스', en: 'Body Lotion · Golden Citrus', category: 'body', holiday: true, size: '150ml', price: 59000, image: 'holiday-body-lotion', alternate: 'holiday-body-lotion-scene', tag: 'NEW', description: '홀리데이 바디 리츄얼을 완성하는 바디로션.' },
  { id: 7, name: '하이드레이팅 샤워오일 골든시트러스', en: 'Hydrating Shower Oil · Golden Citrus', category: 'body', holiday: true, size: '300ml', price: 47000, image: 'holiday-shower-oil-300', tag: 'LIMITED', description: '골든시트러스 컬렉션 샤워오일의 300ml 사이즈.' },
  { id: 8, name: '더 페스티브 보야지 골든시트러스 듀오', en: 'The Festive Voyage · Golden Citrus Duo', category: 'gift', holiday: true, size: '샤워오일 + 바디로션', price: 36000, image: 'holiday-golden-duo', alternate: 'holiday-golden-duo-scene', tag: 'GIFT', description: '샤워오일과 바디로션을 함께 담은 선물 구성.' },
  { id: 9, name: '바디스크럽 로즈티', en: 'Body Scrub · Rose Tea', category: 'body', size: '320g', price: 59000, image: 'scrub-rose-tea', tag: 'BEST', description: '로즈티 향의 바디스크럽.' },
  { id: 10, name: '바디스크럽 라벤더애플', en: 'Body Scrub · Lavender Apple', category: 'body', size: '320g', price: 59000, image: 'scrub-lavender-apple', tag: 'BEST', description: '라벤더애플 향의 바디스크럽.' },
  { id: 11, name: '바디스크럽 자스민', en: 'Body Scrub · Jasmine', category: 'body', size: '320g', price: 59000, image: 'scrub-jasmine', tag: 'BEST', description: '자스민 향의 바디스크럽.' },
  { id: 12, name: '오 드 퍼퓸 데저트 오브 로즈', en: 'Eau de Parfum · Desert of Roses', category: 'fragrance', size: '퍼퓸', price: 119000, demoPrice: true, image: 'perfume-rose', alternate: 'perfume-rose-scene', description: '로즈를 모티프로 한 퍼퓸 셀렉션.' },
  { id: 13, name: '아로마 디퓨저 퍼플', en: 'Aroma Diffuser · Purple', category: 'fragrance', size: '디퓨저', price: 89000, demoPrice: true, image: 'aroma-purple', description: '보랏빛 패키지의 아로마 디퓨저. 연습용 상품명 및 가격.' },
  { id: 14, name: '아로마 디퓨저 그린', en: 'Aroma Diffuser · Green', category: 'fragrance', size: '디퓨저', price: 89000, demoPrice: true, image: 'aroma-green', description: '그린 패키지의 아로마 디퓨저. 연습용 상품명 및 가격.' },
  { id: 15, name: '센티드 캔들 화이트티 & 베르가못', en: 'Scented Candle · White Tea', category: 'fragrance', size: '캔들', price: 79000, demoPrice: true, image: 'candle-white-tea', description: '차분한 공간을 위한 센티드 캔들 셀렉션.' },
  { id: 16, name: '핸드크림 듀오', en: 'Hand Cream Duo', category: 'hand', size: '2종 세트', price: 49000, demoPrice: true, image: 'hand-cream-duo', tag: 'GIFT', description: '두 가지 핸드크림을 함께 담은 선물 세트.' },
];

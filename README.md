# SABON Holiday 2026 | React Study

사봉의 2026 홀리데이 페이지에서 영감을 받은 비공식 React 학습용 쇼핑몰입니다. 기존 #08 쇼핑몰의 상품 조회, 동적 라우팅, 장바구니 기능을 유지하면서 사용자가 제공한 이미지와 홀리데이 디자인을 적용했습니다. 실제 주문, 결제, 회원 정보 수집은 제공하지 않습니다.

## 실행

Node.js 24 LTS 권장 (Vite 7 사용 시 Node.js 22.12 이상).

```bash
npm install
npm run dev
```

터미널의 Local 주소를 브라우저에서 엽니다.

```bash
npm test
npm run build
npm run preview
```

## Netlify에 배포

1. 위의 `npm install`과 `npm run build`를 실행합니다.
2. 생성된 `dist` 폴더를 기존 Netlify 사이트의 Deploys 메뉴에 드래그 앤 드롭합니다.
3. 상품 상세 페이지와 검색, 장바구니에서 새로고침을 확인합니다.

`public/_redirects`는 빌드 시 `dist/_redirects`로 복사됩니다. Git 연동 배포의 경우 프로젝트 루트에 있는 `netlify.toml`의 build 설정을 사용합니다. 소스 ZIP 자체나 `node_modules`, 백업본을 수동 배포할 필요는 없습니다.

## 주요 경로

| 주소 | 페이지 |
| --- | --- |
| `/` | 홀리데이 메인 |
| `/proc/2026-HOLIDAY.html` | 메인 페이지 별칭 |
| `/shop` | 전체 상품 |
| `/shop?category=holiday` | 홀리데이 상품 |
| `/products/:id` | 상품 상세 |
| `/wishlist` | 관심 상품 |
| `/cart` | 장바구니 |

## 이미지 및 출처

- 모든 상품·배너 사진은 첨부된 `d.zip`의 이미지 중 26장을 선택해 WebP로 변환하여 `public/images/`에 저장했습니다. 외부 이미지 서버를 이용하지 않습니다.
- 원본 파일명 및 크기는 `image-manifest.json`에서 확인할 수 있습니다.
- 참고: https://www.sabon.co.kr/proc/2026-HOLIDAY.html
- 상품 정보 참고: https://sabon.co.kr/product/list.html?cate_no=175 및 https://sabon.co.kr/category/바디-스크럽/45
- 일부 상품의 이름과 가격은 학습용 예시이며 상품 카드와 상세 페이지에 표시합니다. 판매가, 재고 및 구매 가능 여부는 공식몰과 연동되지 않습니다.
- SABON 이름, 제품 사진과 브랜드 요소에 대한 권리는 해당 권리자에게 있습니다. 첨부 이미지의 재사용 허락 여부는 확인되지 않았으므로 공개 포트폴리오 배포 전에 이용 허락을 확인하거나 권리 문제 없는 이미지로 교체하세요. 비공식 프로젝트임을 명시했으며 검색 엔진 색인 방지 메타 태그를 설정했습니다(완전한 비공개를 보장하지는 않습니다).

## 검수 범위

- JavaScript / JSX 파일 14개 파싱 검사
- Node.js 단위 테스트 8개 통과
- 로컬 이미지 및 경로, ZIP 무결성 검사
- 현재 작업 환경에서 npm 레지스트리 및 브라우저의 URL 탐색이 차단되어 정식 Vite 설치·빌드·실제 Netlify 배포 및 브라우저 통합 테스트는 미완료입니다. 프로젝트를 내려받아 위 실행 명령어로 확인해 주세요.

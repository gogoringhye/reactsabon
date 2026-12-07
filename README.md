# SABON | Holiday Collection

React와 Vite로 구성한 반응형 뷰티 쇼핑몰 포트폴리오입니다. 상품 탐색, 상세 페이지, 관심 상품, 장바구니를 제공합니다. 실제 주문·결제 및 공식몰 연동은 지원하지 않습니다.

## 실행 및 배포

Node.js 22.12 이상 환경에서 다음 명령어를 실행합니다.

```bash
npm install
npm run dev
npm test
npm run build
```

Netlify 수동 배포 시 `dist` 폴더만 업로드합니다. Git 연동 배포는 `netlify.toml`의 설정을 사용합니다. `public/_redirects`와 `public/_headers`는 빌드 결과물에 복사됩니다.

## 경로

| URL | 페이지 |
| --- | --- |
| `/` | 메인 |
| `/shop` | 상품 목록 |
| `/shop?category=holiday` | 홀리데이 |
| `/products/:id` | 상품 상세 |
| `/wishlist` | 관심 상품 |
| `/cart` | 장바구니 |

## 이미지 및 성능

- 모든 사진은 `public/images/`에 저장된 로컬 WebP 파일을 사용합니다.
- 상품 목록에는 320px·400px·547px 이미지 중 화면 크기에 맞는 파일을 사용합니다.
- 첫 화면의 주요 이미지 우선 로딩, 나머지 지연 로딩, 상품 상세 이미지 사전 로딩 및 Hover 이미지 필요 시 요청을 적용했습니다.
- Netlify 캐시 헤더는 이미지에 1일, Vite의 해시된 빌드 자산에 1년을 설정합니다. 이미지 교체 시 파일명을 변경하면 기존 캐시와 충돌하지 않습니다.
- 이미지 파일과 원본 파일명은 `image-manifest.json`을 참고하세요.
- 상품 가격 및 정보는 실시간 판매 정보가 아닙니다. 브랜드 및 이미지 권리는 각 권리자에게 있으며 공개 전 사용 허락을 확인해야 합니다.

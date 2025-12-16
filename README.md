# 게시판 프로젝트

Express.js 백엔드와 React 프론트엔드로 구성된 게시판 애플리케이션입니다.

## 기능

- 게시글 목록 조회 (페이지네이션 지원)
- 게시글 상세 조회
- 게시글 작성
- 게시글 수정
- 게시글 삭제

## API 엔드포인트

### 게시글 목록 조회
```
GET /api/posts?page=1&limit=10
```

### 게시글 상세 조회
```
GET /api/posts/:id
```

### 게시글 작성
```
POST /api/posts
Content-Type: application/json

{
  "title": "제목",
  "content": "내용",
  "author": "작성자"
}
```

### 게시글 수정
```
PUT /api/posts/:id
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용"
}
```

### 게시글 삭제
```
DELETE /api/posts/:id
```

### Health Check
```
GET /health
```

## 프로젝트 구조

```
.
├── server.js              # 백엔드 서버 (Express.js)
├── package.json           # 백엔드 의존성
├── Dockerfile             # 백엔드 Docker 이미지
├── docker-compose.yml     # Docker Compose 설정
├── frontend/              # React 프론트엔드
│   ├── src/
│   │   ├── components/   # React 컴포넌트
│   │   ├── api/          # API 호출 함수
│   │   └── App.jsx       # 메인 앱 컴포넌트
│   ├── package.json      # 프론트엔드 의존성
│   └── Dockerfile        # 프론트엔드 Docker 이미지
└── data/                  # 데이터베이스 파일 (자동 생성)
```

## 로컬 실행

### 백엔드 서버

#### 의존성 설치
```bash
npm install
```

#### 서버 실행
```bash
npm start
```

#### 개발 모드 (nodemon)
```bash
npm run dev
```

백엔드 서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

### 프론트엔드

#### 의존성 설치
```bash
cd frontend
npm install
```

#### 개발 서버 실행
```bash
npm run dev
```

프론트엔드는 기본적으로 `http://localhost:5173`에서 실행됩니다.

#### 프로덕션 빌드
```bash
npm run build
```

## Docker를 이용한 배포

### Docker Compose 사용 (권장)

프론트엔드와 백엔드를 함께 실행합니다:

```bash
docker-compose up -d
```

- 프론트엔드: `http://localhost` (포트 80)
- 백엔드 API: `http://localhost/api` (내부적으로 포트 3000)

### 개별 Docker 이미지 빌드

#### 백엔드
```bash
docker build -t board-server .
docker run -d -p 3000:3000 -v $(pwd)/data:/app/data --name board-server board-server
```

#### 프론트엔드
```bash
cd frontend
docker build -t board-frontend .
docker run -d -p 80:80 --name board-frontend board-frontend
```

### Docker Compose 명령어

#### 로그 확인
```bash
docker-compose logs -f
```

#### 특정 서비스 로그만 확인
```bash
docker-compose logs -f board-server
docker-compose logs -f board-frontend
```

#### 컨테이너 중지
```bash
docker-compose down
```

#### 컨테이너 재시작
```bash
docker-compose restart
```

## 환경 변수

- `PORT`: 서버 포트 (기본값: 3000)
- `DB_PATH`: 데이터베이스 파일 경로 (기본값: ./board.db)

## 데이터베이스

SQLite를 사용하며, 데이터는 `data/board.db` 파일에 저장됩니다.
Docker를 사용할 경우 `./data` 디렉토리가 볼륨으로 마운트됩니다.


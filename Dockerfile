# 1. 베이스 이미지 선택 (안정적인 LTS 버전인 Node.js 20 Alpine 버전을 사용합니다)
FROM node:24-alpine

# 2. 작업 디렉토리 설정
# 컨테이너 내부에서 명령어가 실행될 기본 경로입니다.
WORKDIR /usr/src/app

RUN apk add --no-cache bash git

# 3. 의존성 설치를 위해 package.json과 package-lock.json을 먼저 복사합니다.
# 이렇게 하면 소스 코드가 변경되어도 매번 npm install을 다시 실행하지 않아 빌드 캐시를 효율적으로 활용할 수 있습니다.
COPY package*.json ./

# 4. 의존성 설치
# 이 단계에서 컨테이너 내부에 node_modules가 생성됩니다.
RUN npm install

# 5. Next.js 개발 서버가 사용할 포트를 외부에 노출합니다.
EXPOSE 8000

# 6. 컨테이너 실행 시 기본으로 실행될 명령어 설정
# 개발 서버를 시작합니다.
CMD ["npm", "run", "dev"]
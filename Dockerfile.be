FROM dhi.io/node:22-alpine3.23-sfw-ent-dev AS base

# setup base workdir for save source code
FROM base as deps
WORKDIR /app

# copy depdency files
COPY package*.json prisma.config.ts tsconfig.json ./
COPY api/* ./

RUN npm ci

# build source code backend
FROM base AS builder
WORKDIR /app 
COPY --from=deps /app/node_modules ./node_modules
COPY package*.json prisma.config.ts tsconfig.json ./
COPY api/* ./

# running build with npm
RUN npm run build:api

# conver image to production 
FROM base as runner
ARG APP_PORT
WORKDIR /app 

ENV NODE_ENV=production

# adding new user to running service
RUN addgroup --system gid 1001 nodejs
RUN adduser --system uid 1001 expresjs

# copy source code from builder (public)
COPY --from=builder /app/api ./

USER expresjs

EXPOSE ${APP_PORT}

CMD ["node", "api.js"]
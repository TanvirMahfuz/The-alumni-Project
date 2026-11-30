FROM node:24-trixie-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . . 

FROM gcr.io/distroless/nodejs24-debian13:nonroot AS runtime
WORKDIR /app
COPY --from=builder /app ./
ENV NODE_ENV=production
CMD ["index.js"]
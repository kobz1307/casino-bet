FROM node:20
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.18.2 --activate
COPY . /app
RUN pnpm install -w
EXPOSE 3000
CMD ["pnpm","-C","app/api","dev"]

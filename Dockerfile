FROM python:3.13-alpine AS build
WORKDIR /app
COPY . .
RUN python src/build.py

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/site /usr/share/nginx/html

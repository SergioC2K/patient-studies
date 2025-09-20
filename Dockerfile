FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci 
COPY . .
RUN npm run build 

# Etapa 2: Producción
FROM nginx:1.25-alpine

# Copiar desde la etapa builder (¡ahora existe!)
COPY --chown=nginx:nginx --from=builder /app/dist/propuesta-softman/browser /usr/share/nginx/html
COPY nginx.conf /etc/ginx/nginx.conf

# Headers de seguridad
RUN echo "server_tokens off;" > /etc/nginx/conf.d/security.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
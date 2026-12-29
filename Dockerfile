FROM php:8.3-cli
WORKDIR /app
COPY frontend/ .
CMD ["php", "-S", "0.0.0.0:5173", "-t", "."]
# 📁 FileShare — DevOps Assessment Project

Full-stack file sharing platform: React + Spring Boot + MySQL + MinIO + Redis + Nginx + Jenkins + Docker.

## Quick Start

```bash
git clone <your-repo>
cd file-sharing-devops
docker compose up --build
```

Open **http://localhost** in your browser.

## Service URLs

| Service         | URL                    | Login                        |
|----------------|------------------------|------------------------------|
| App             | http://localhost       | —                            |
| Backend API     | http://localhost/api   | —                            |
| MinIO Console   | http://localhost:9001  | minioadmin / minioadmin123   |
| Jenkins         | http://localhost:8080  | Set on first start           |

## REST API

```bash
# Upload
curl -X POST http://localhost/api/files/upload -F "file=@report.pdf"

# List all
curl http://localhost/api/files

# Download (Redis cached)
curl -OJ http://localhost/api/files/download/{shareCode}

# Delete
curl -X DELETE http://localhost/api/files/1
```

## Architecture

```
Browser → Nginx :80 → /api/* → Spring Boot :8081
                     → /*    → React (Nginx) :80

Spring Boot → MySQL   (metadata)
           → MinIO    (binary files)
           → Redis    (download cache, 30 min TTL)
```

## Jenkins Pipeline Stages
1. Git Checkout
2. Maven Build (inside Docker)
3. Docker Image Build
4. Docker Compose Deploy

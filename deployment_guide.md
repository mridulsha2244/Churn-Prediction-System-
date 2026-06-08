# Enterprise Churn Prediction Platform Deployment Guide

## 1. CI/CD Pipeline (GitHub Actions)

This platform uses GitHub Actions to automate Testing, Building, and Deployment.

`.github/workflows/deploy.yml` structure:
1. **Lint & Test**: Runs `pytest` on backend, `vitest` on frontend.
2. **Build Docker Images**: Builds backend API image and frontend Nginx image.
3. **Push to ECR**: Pushes images to AWS Elastic Container Registry.
4. **Deploy to ECS**: Updates the ECS service to force a new deployment using the latest image tags.

## 2. Docker Setup

The platform is fully containerized. To run locally, use the provided `docker-compose.yml`:
```bash
docker-compose up --build -d
```
* **Frontend**: Runs on port 3000 (React/Vite).
* **Backend**: Runs on port 8000 (FastAPI).
* **Database**: Runs on port 5432 (PostgreSQL).

## 3. AWS Deployment Strategy

For a production telecom environment, the deployment strategy involves:
* **Frontend Hosting**: The React application is built statically and hosted in an **Amazon S3** bucket, distributed globally via **Amazon CloudFront** for low latency.
* **Backend Hosting**: The FastAPI container is deployed to **Amazon ECS (Elastic Container Service)** using **Fargate** (Serverless Compute for containers). It is placed behind an **Application Load Balancer (ALB)**.
* **Database**: **Amazon RDS for PostgreSQL**, configured with Multi-AZ for high availability and automatic failover.
* **ML Inference**: The serialized `best_churn_model.pkl` is baked into the FastAPI Docker image for fast, low-latency real-time inference. For batch processing, an **AWS Lambda** function can be triggered via **EventBridge** to hit the `/api/v1/predictions/batch` endpoint.

## 4. Testing Strategy

* **Unit Testing (Backend)**: `pytest` is used to mock database sessions and verify API responses (Auth, Predictions).
* **Integration Testing**: TestContainers or an in-memory SQLite DB is used to verify the flow from API to Database.
* **Unit Testing (Frontend)**: `Vitest` and `React Testing Library` ensure components render correctly.
* **E2E Testing**: `Cypress` or `Playwright` simulates a user logging in, viewing the dashboard, and clicking a recommendation action.

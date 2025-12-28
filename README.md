# DevOps & CI/CD Demo

This project demonstrates a simple DevOps workflow using Node.js, Docker, and GitHub Actions.

## Structure

- **Application**: A simple Node.js Express server (`index.js`).
- **Tests**: Unit tests using Jest and Supertest (`test/app.test.js`).
- **Docker**: Containerization configuration (`Dockerfile`).
- **CI/CD**: GitHub Actions workflow for automated testing and building (`.github/workflows/ci-cd.yml`).

## Workflow

1.  **Code Changes**: Developer pushes code to `main` branch.
2.  **Continuous Integration**: GitHub Actions triggers the `test` job to run unit tests.
3.  **Continuous Delivery**: If tests pass, the `build` job runs to create a Docker image.

## How to Run Locally

### Prerequisites
- Node.js
- (Optional) Docker

### Steps
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Run tests:
    ```bash
    npm test
    ```
3.  Run application:
    ```bash
    npm start
    ```
4.  Build Docker image (if Docker is installed):
    ```bash
    docker build -t demo-devops .
    ```

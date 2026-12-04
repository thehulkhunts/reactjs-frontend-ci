# OpsBoard React + Nginx demo

A small React dashboard built with Vite and served as static files by Nginx. It is designed for practising GitHub Actions CI.

## Requirements

- Node.js 20+
- npm
- Docker (only needed for the local container steps)

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally http://localhost:5173).

## Run tests and create production build

```bash
npm test
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Build and run with Docker

```bash
docker build -t opsboard-frontend:local .
docker run --rm -d --name opsboard -p 8080:80 opsboard-frontend:local
```

Open http://localhost:8080. Check the Nginx health endpoint at http://localhost:8080/health.

Stop the container:

```bash
docker rm -f opsboard
```

## GitHub Actions

Workflow: `.github/workflows/frontend-ci.yml`

On pushes and pull requests targeting `main`, `master`, or `develop`, it:

1. Checks out the repository.
2. Installs Node.js 20 and caches npm dependencies.
3. Runs unit tests.
4. Creates the production React build.
5. Uploads `dist/` as a GitHub Actions artifact.
6. Builds the Nginx Docker image.
7. Starts the container and verifies `/health` and the served HTML.

The workflow builds the Docker image locally on the GitHub-hosted runner. It does **not** publish the image to Docker Hub or GHCR.

## Suggested repository structure

Keep the contents of this directory at the root of your GitHub repository:

```text
react-nginx-frontend/
├── .github/workflows/frontend-ci.yml
├── nginx/default.conf
├── src/
│   ├── test/setup.js
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── main.jsx
│   └── styles.css
├── .dockerignore
├── .gitignore
├── Dockerfile
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

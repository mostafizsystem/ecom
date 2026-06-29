# Demo Ecommerce Project (Node.js + Postgres + Docker)

A minimal, fully working ecommerce demo to practice Docker + Jenkins CI/CD before
deploying a larger project. It has:

- **Frontend**: Static HTML/CSS/JS served by Nginx (no build step — fast and simple)
- **Backend**: Node.js + Express REST API
- **Database**: PostgreSQL, auto-seeded with 5 sample products

## Run locally (no Jenkins needed, just to test)

```bash
docker compose up -d --build
```

Then visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/products
- Health check: http://localhost:5000/health

To stop:
```bash
docker compose down
```

To stop and wipe the database too:
```bash
docker compose down -v
```

## Deploying via Jenkins

1. Push this project to a GitHub repo.
2. In Jenkins, create a Pipeline job pointing at that repo, with Script Path: `Jenkinsfile`.
3. Make sure your Jenkins host/container has Docker + Docker Compose available
   (see your Jenkins setup notes — Jenkins needs the Docker socket mounted in
   if it's running inside a container itself).
4. Run the build. On success:
   - Frontend: `http://<server-ip>:3000`
   - Backend: `http://<server-ip>:5000`

## API Endpoints

| Method | Path                | Description          |
|--------|---------------------|-----------------------|
| GET    | /api/products       | List all products     |
| GET    | /api/products/:id   | Get a single product  |
| POST   | /api/products       | Create a new product  |
| DELETE | /api/products/:id   | Delete a product       |
| GET    | /health             | Health check           |

## Project structure

```
ecommerce-demo/
├── docker-compose.yml
├── Jenkinsfile
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   ├── db.js
│   └── init.sql
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── index.html
    ├── style.css
    └── app.js
```

# Nginx and Docker Lab

## 1. Project Overview

A practical infrastructure project covering Nginx web server configuration, reverse proxying, Docker containers, container networking, persistent storage, and application deployment using Docker Compose.

**Environment:** Ubuntu 24.04

**Technologies:** Nginx, Docker, Docker Compose, Node.js, Express, PostgreSQL.

---

## 2. Nginx

Nginx was installed and configured directly on the Ubuntu host.

### Web Server Configuration
- Configured Nginx server blocks (virtual hosts) for hosting multiple websites.
- Worked with `sites-available` and `sites-enabled`.
- Configured domain-based access using local hostname resolution.
- Hosted website files from custom document roots.
- Maintained separate configurations for the Library website and Nginx lab.

### Request Handling
- Worked with `server`, `location`, `root`, and `alias` directives.
- Configured `try_files` for handling file and directory requests.
- Explored how Nginx matches request URLs to location blocks.
- Compared `root` and `alias` behaviour.

### Reverse Proxy
- Configured Nginx to forward API requests to a Node.js/Express backend.
- Used `proxy_pass` to route requests to backend services.
- Tested trailing and non-trailing slash behaviour in `proxy_pass`.
- Configured proxy headers to preserve original request information.
- Worked with `proxy_read_timeout` for longer-running requests.

### Troubleshooting
- Investigated 404, 502, and 504 errors.
- Used Nginx access and error logs to troubleshoot requests.
- Tested configurations before reloading Nginx.
- Verified backend responses directly and through the reverse proxy.

---

## 3. Docker

### Container Fundamentals
- Worked with Docker images and containers.
- Pulled and inspected Nginx and PostgreSQL images.
- Created and ran containers.
- Inspected container status, logs, ports, and configuration.
- Explored image versus container behaviour.

### Docker Networking
- Created and used Docker networks.
- Connected multiple containers to the same network.
- Tested container-to-container communication.
- Used container names and Docker DNS for service discovery.
- Worked with port publishing and container isolation.

### Data Persistence
- Configured PostgreSQL persistence using a host bind mount.
- Stored database data under the user's home directory.
- Understood the difference between host-side and container-side storage paths.
- Verified that database data persists independently of container recreation.

### Docker Compose
- Defined and managed multiple services using Docker Compose.
- Configured builds, images, environment variables, volumes, ports, and networks.
- Configured PostgreSQL health checks and service dependencies.
- Used service names for internal communication.
- Deployed the complete application as a multi-container project.

---

## 4. Task Manager Application

A full-stack application used to practise Nginx and Docker deployment.

**Features:**
- View tasks
- Add tasks
- Mark tasks as completed or undo completion
- Delete tasks

**Technology stack:**
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- Database: PostgreSQL
- Web server: Nginx

### Docker Deployment Architecture

The Docker Compose project contains three services:

| Service | Responsibility |
|---|---|
| Nginx | Serves frontend files and reverse-proxies API requests |
| Backend | Handles API requests and database operations |
| PostgreSQL | Stores task records |

All three services communicate through a dedicated Docker bridge network.

- Nginx forwards API requests to `backend:3000`.
- Backend connects to PostgreSQL using `db:5432`.
- Only Nginx publishes a port to the host.
- PostgreSQL data is stored using a host bind mount.

### Host Nginx and Docker Nginx

The application has two separate deployment configurations:

| Nginx | Host port | Purpose |
|---|---:|---|
| Host Nginx | 80 | Serves frontend and proxies API requests |
| Docker Nginx | 8080 | Serves containerized frontend and proxies API requests |

Both run independently.

---

## 5. Running the Project

### Prerequisites

Install the following on Ubuntu:

- Docker Engine
- Docker Compose plugin
- Git

Docker should be running and accessible to your user.

### Clone the Repository

```bash
git clone <repository-url>
cd nginx-docker-lab
```

### Configure Environment Variables

Go into the Task Manager directory:

```bash
cd task-manager
```

Create a `.env` file:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=task_manager_db
```

Use your own PostgreSQL password. Do not commit this file to GitHub.

### Start the Application

```bash
docker compose up --build -d
```

Docker Compose builds the application images, creates the network and starts the PostgreSQL, backend, and Nginx services.

The database initialization file is mounted into PostgreSQL during initial database creation.

### Access the Application

Open:

**http://localhost:8080**

The Task Manager interface should appear.

### Stop the Application

```bash
docker compose down
```

This stops and removes the project containers and network. The database files remain in the host bind-mount directory.

To start it again:

```bash
docker compose up -d
```

---

## 6. Host Nginx Setup

The host Nginx configuration is a separate part of the lab and is not required to run the Docker deployment.

To reproduce the local host-based setup:

- Install Nginx on Ubuntu.
- Configure the `nginx-lab` server block.
- Add `127.0.0.1 nginx-lab.local` to the host's `/etc/hosts`.
- Place the frontend files in `/var/www/task-manager`.
- Configure `/api/` to proxy requests to the locally running backend on port 3000.
- Enable the site and reload Nginx.

Access it through:

**http://nginx-lab.local**

This setup requires the host-based backend and its database connection to be configured separately.

---

## 7. Project Structure

```text
nginx-docker-lab/
├── backend/                  # Reverse proxy practice backend
├── task-manager/
│   ├── backend/              # Task Manager API
│   ├── frontend/             # Frontend files
│   ├── database/             # Database initialization
│   ├── nginx/                # Docker Nginx configuration
│   ├── docker-compose.yml
│   └── README.md
└── README.md
```

## 8. Important URLs and Ports

| Component | Address |
|---|---|
| Host Nginx | Port 80 |
| Docker Nginx | Port 8080 |
| Task Manager backend (inside Docker network) | `backend:3000` |
| PostgreSQL (inside Docker network) | `db:5432` |
| Host Nginx website | http://nginx-lab.local |
| Docker Task Manager | http://localhost:8080 |

## 9. Database Storage

PostgreSQL data is persisted on the host at:

`~/docker-data/task-manager-postgres`

The host directory is mounted into the PostgreSQL container at `/var/lib/postgresql/data`, so database data is retained when containers are recreated.
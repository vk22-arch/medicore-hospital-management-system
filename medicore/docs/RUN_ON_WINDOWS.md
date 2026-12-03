# Run MediCore on Windows 10/11

## Recommended editor
Use **Visual Studio Code** for this multi-language repository. Install the Docker extension, ESLint, Python and TypeScript extensions. IntelliJ IDEA is optional for Java work but is not required here.

## Easiest method — Docker Desktop

1. Install Docker Desktop for Windows and start it. Wait until Docker Engine says it is running.
2. Extract the MediCore ZIP to a folder such as `C:\Projects\MediCore`.
3. Open that folder in VS Code (`File → Open Folder`).
4. In the VS Code terminal (PowerShell), run:

   ```powershell
   Copy-Item .env.example .env
   docker compose up --build
   ```

5. Wait for the containers to finish building and for the API to report `api_started`.
6. Visit:
   - Web application: http://localhost:3000
   - Express Swagger docs: http://localhost:4000/docs
   - FastAPI docs: http://localhost:8000/docs
7. Sign in using one of the demo users in the main README. Password: `MediCore!2026`.
8. To stop: press `Ctrl+C`, then run `docker compose down`.

## Useful commands

```powershell
# See service status
docker compose ps

# View API logs
docker compose logs -f api

# View database logs
docker compose logs -f db

# Rebuild after code changes
docker compose up --build

# Stop and remove only this project's containers/network
docker compose down

# Also delete this project's local database and Redis data volumes
# WARNING: this permanently deletes local MediCore demo data
docker compose down -v
```

## Common issues

- If port 3000, 4000 or 8000 is already in use, stop the other application or change the left-hand host port in `compose.yaml`.
- If Docker says the engine is unavailable, open Docker Desktop and wait for it to finish starting.
- The first build needs an internet connection to download base images and packages.
- Do not add real patient data, passwords, API keys or production credentials to this project.

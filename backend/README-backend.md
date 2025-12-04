EasyPHP backend for GameStore
=============================

This folder contains a minimal PHP + MySQL backend suitable for local development with EasyPHP (Devserver).

Files:
- `api/db_config.php` — PDO-based DB connection (update credentials as needed)
- `api/games.php` — Simple REST-like API for `games` (GET/POST/PUT/DELETE)
- `sql/create_db.sql` — SQL to create `gamestore` DB and `games` table plus one sample row

Quick setup (Windows + EasyPHP):

1. Install EasyPHP Devserver and start it.
2. Copy the `api` folder into EasyPHP's www directory, for example:

   `C:\Program Files (x86)\EasyPHP-Devserver-17\eds-www\gamestore\api\` (path depends on your EasyPHP install)

3. Open phpMyAdmin (from EasyPHP dashboard) and import `backend/sql/create_db.sql`, or run in a MySQL shell:

   ```powershell
   mysql -u root -p < path\to\GameStore-master\backend\sql\create_db.sql
   ```

4. Edit `api/db_config.php` if your MySQL credentials or host/port differ.
5. Access the API at `http://127.0.0.1:8888/gamestore/api/games.php` (adjust host/port/path per your EasyPHP config).

Angular integration:
- `src/app/services/games.service.ts` now has a `apiBase` constant set to `http://127.0.0.1:8888/gamestore/api`. Update it if needed.
- The service tries the backend and falls back to the static list if the backend is unreachable.

Security & notes:
- This is intended for local development only. Do not expose this to the public internet without proper authentication, validation and hardening.

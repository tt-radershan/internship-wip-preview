# ThermoTune internship · WIP import preview (starter)

Starter project for the dyehouse WIP import preview assignment. Read [ASSIGNMENT.md](ASSIGNMENT.md) first. Its API contract and workbook rules are the source of truth.

> **Candidates:** don't fork this repository or open a PR against it. Choose **Use this template → Create a new repository**, make it **Private** under your own account, and add `tt-radershan` as a collaborator. Then work on a branch and open your PR inside your own repository. Full steps are in [ASSIGNMENT.md › Set up your repository](ASSIGNMENT.md#set-up-your-repository).

| Path | What's there |
|---|---|
| `frontend/` | Next.js (App Router, TypeScript) page shell with a backend status check |
| `backend/` | FastAPI app with `GET /api/health` and a stub for `POST /api/wip-import/preview` |
| `fixtures/` | The three supplied workbooks: `wip-valid.xlsx`, `wip-mixed.xlsx`, `wip-missing-header.xlsx` |

## Tested versions

| Tool | Version |
|---|---|
| Python | 3.12 |
| Node.js | 22 LTS (npm 10) |
| FastAPI | 0.165.0 |
| Next.js | 16.4.6 |

Other recent versions will probably work, but these are the versions we tested.

## 1 · Backend (FastAPI on port 8000)

macOS or Linux:

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

Windows (PowerShell):

```powershell
cd backend
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

Check it is running:

```bash
curl http://localhost:8000/api/health
# {"status":"ok"}
```

In PowerShell use `Invoke-RestMethod http://localhost:8000/api/health`. Interactive API docs are at http://localhost:8000/docs.

Try the preview endpoint with a supplied workbook (from `backend/`):

```bash
curl -F "file=@../fixtures/wip-mixed.xlsx" http://localhost:8000/api/wip-import/preview
```

In PowerShell use `curl.exe` (not `curl`) with the same arguments. The interactive docs at `/docs` can also upload a file.

Run the backend tests from `backend/` with `pytest`.

The stub preview endpoint returns HTTP `501` until you implement it. No Excel library is installed, so add the one you choose to `backend/requirements.txt` and explain the choice in your PR.

## 2 · Frontend (Next.js on port 3000)

In a second terminal:

```bash
cd frontend
cp .env.example .env.local      # PowerShell: Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open http://localhost:3000. The page shows **Backend online** when it can reach the API at `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8000`).

Other scripts: `npm run build`, `npm run typecheck`.

## Configuration

| Variable | Where | Default | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `frontend/.env.local` | `http://localhost:8000` | Backend base URL used by the browser |
| `FRONTEND_ORIGIN` | backend shell environment | `http://localhost:3000` | Origin allowed by CORS |

If you change the frontend port, start the backend with `FRONTEND_ORIGIN` set to the new origin.

## Troubleshooting

- **Backend unreachable** on the page: confirm `uvicorn` is running on port 8000 and that `.env.local` points at it. Restart `npm run dev` after editing `.env.local`.
- **`py -3.12` not found** on Windows: install Python 3.12 from python.org and tick **Add python.exe to PATH**.
- **PowerShell blocks `Activate.ps1`**: run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.

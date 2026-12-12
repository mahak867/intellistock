# Legacy Streamlit dashboard

This was IntelliStock's first UI. The React app in `frontend-react/` replaced it and is the one that gets new work.
It is kept because it still runs against the same API and shows how the project started.

```bash
python -m venv .venv-dashboard && source .venv-dashboard/bin/activate
pip install -r legacy/streamlit/requirements.txt
INTELLISTOCK_API_BASE=http://localhost:8000/api/v1 streamlit run legacy/streamlit/frontend/app.py
```

Its dependencies live in their own file because Streamlit's dependency chain conflicts with the API's pinned FastAPI
version. Docker Compose still builds it as the `dashboard` service (`infra/docker/Dockerfile.dashboard`).

install uv (python package manager)  

Create a .env file in the backend root directory /backend  
DATABASE_URL=postgres  
JWT_SECRET_KEY=changme  
ACCESS_TOKEN_EXPIRE_MINUTES=60  

uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000  

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import blockRoutes, networkRoutes, transactionRoutes

app = FastAPI(
    title="block explorer backend",
    description="Backend server for making rpc calls towards bitcoin api.",
)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(blockRoutes.router)
app.include_router(transactionRoutes.router)
app.include_router(networkRoutes.router)


@app.get("/")
async def root():
    return {"message": "Welcome to block explorer backend"}

from fastapi import APIRouter, HTTPException, Query
from ..rpc_client import bitcoin_rpc_call

router = APIRouter(prefix="/blocks")


@router.get("/{block_hash}")
async def get_block_by_hash(block_hash: str, verbosity: int = 1):
    try:
        return await bitcoin_rpc_call("getblock", [block_hash, verbosity])
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/height/{height}")
async def get_block_by_height(height: int, verbosity: int = 1):
    try:
        block_hash = await bitcoin_rpc_call("getblockhash", [height])
        return await bitcoin_rpc_call("getblock", [block_hash, verbosity])
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/latest")
async def latest_block(verbosity: int = 1):
    try:
        block_hash = await bitcoin_rpc_call("getbestblockhash")
        return await bitcoin_rpc_call("getblock", [block_hash, verbosity])
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

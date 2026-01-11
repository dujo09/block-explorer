from fastapi import APIRouter, HTTPException
from ..rpc_client import bitcoin_rpc_call
import urllib.request
from fastapi.responses import JSONResponse
import json

router = APIRouter(prefix="/network")


@router.get("/blockchaininfo")
async def get_blockchain_info():
    try:
        return await bitcoin_rpc_call("getblockchaininfo")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/mempool")
async def get_mempool_info():
    try:
        mempool_info = await bitcoin_rpc_call("getmempoolinfo")
        transactions_array = await bitcoin_rpc_call("getrawmempool")
        mempool_info["transactions"] = transactions_array
        return mempool_info
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/bitcoin-prices-last-month")
async def get_bitcoin_prices_last_month():
    try:
        prices = urllib.request.urlopen(
            "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=eur&days=30"
        ).read()

        return JSONResponse(content=json.loads(prices))
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=str(e))

from fastapi import APIRouter, HTTPException, Query
from ..rpc_client import bitcoin_rpc_call

router = APIRouter(prefix="/transactions")


@router.get("/{txid}")
async def get_transaction_by_id(txid: str, isVerbose: bool = True):
    try:
        transaction = await bitcoin_rpc_call("getrawtransaction", [txid, isVerbose])
        block = await bitcoin_rpc_call("getblock", [transaction["blockhash"], 1])
        transaction["block"] = block
        return transaction
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

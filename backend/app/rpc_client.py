from bitcoinrpc.authproxy import AuthServiceProxy
from dotenv import load_dotenv
import os
from starlette.concurrency import run_in_threadpool

load_dotenv()

BITCOIN_API_URL = (
    f"http://student:{os.getenv('RPC_PASSWORD')}@blockchain.oss.unist.hr:50004"
)


def bitcoin_rpc_call_sync(methodName: str, params: list | None = None):
    if params == None:
        params = []

    rpc_client = AuthServiceProxy(BITCOIN_API_URL, timeout=30)
    try:
        rpc_method = getattr(rpc_client, methodName)
        return rpc_method(*params)
    except Exception as e:
        raise Exception(f"Error while calling bitcoin rpc: {str(e)}")


async def bitcoin_rpc_call(methodName: str, params: list | None = None):
    return await run_in_threadpool(bitcoin_rpc_call_sync, methodName, params)

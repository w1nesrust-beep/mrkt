from __future__ import annotations

import random
import time
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

from app.data import create_initial_state

BASE_DIR = Path(__file__).resolve().parent


class GiftIdPayload(BaseModel):
    giftId: str


class BulkIdsPayload(BaseModel):
    giftIds: list[str]


class DepositPayload(BaseModel):
    amount: float = 100.0


class ListGiftPayload(BaseModel):
    giftId: str
    priceGram: float


class CreateOrderPayload(BaseModel):
    collectionId: str
    priceGram: float


class OrderIdPayload(BaseModel):
    orderId: str


class GiveawayIdPayload(BaseModel):
    giveawayId: str


def create_web_app() -> FastAPI:
    app = FastAPI(title="MRKT OceanGram Mini App", version="1.0.0")
    app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")
    templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

    state: dict[str, Any] = create_initial_state()

    @app.get("/", response_class=HTMLResponse)
    async def index(request: Request) -> HTMLResponse:
        return templates.TemplateResponse(request, "index.html")

    @app.get("/api/state")
    async def get_state() -> dict[str, Any]:
        return {"state": state}

    @app.post("/api/cart/toggle")
    async def toggle_cart(payload: GiftIdPayload) -> dict[str, Any]:
        cart_ids: list[str] = state["cartIds"]
        added = payload.giftId not in cart_ids
        if added:
            cart_ids.append(payload.giftId)
        else:
            state["cartIds"] = [gid for gid in cart_ids if gid != payload.giftId]
        return {"added": added, "state": state}

    @app.post("/api/cart/bulk")
    async def bulk_cart(payload: BulkIdsPayload) -> dict[str, Any]:
        existing = set(state["cartIds"])
        for gid in payload.giftIds:
            if gid not in existing:
                state["cartIds"].append(gid)
                existing.add(gid)
        return {"state": state}

    @app.post("/api/buy")
    async def buy_gifts(payload: BulkIdsPayload) -> dict[str, Any]:
        buy_set = set(payload.giftIds)
        items = [g for g in state["marketGifts"] if g["id"] in buy_set]
        if not items:
            raise HTTPException(status_code=404, detail="NFT не найден на маркете")

        total = sum(float(g["priceGram"]) for g in items)
        if float(state["balanceGram"]) < total:
            raise HTTPException(status_code=400, detail="Недостаточно GRAM (нажмите + вверху для теста)")

        state["balanceGram"] = round(float(state["balanceGram"]) - total, 4)
        state["marketGifts"] = [g for g in state["marketGifts"] if g["id"] not in buy_set]
        state["cartIds"] = [gid for gid in state["cartIds"] if gid not in buy_set]

        for item in items:
            owned = dict(item)
            owned["isOwnedByMe"] = True
            owned["isOnSale"] = False
            owned["sellerUsername"] = f"@{state['username']}"
            state["myGifts"].insert(0, owned)
            state["feed"].insert(
                0,
                {
                    "id": f"feed-{int(time.time() * 1000)}-{item['id']}",
                    "type": "sale",
                    "collectionTitle": item["collectionTitle"],
                    "giftNumber": item["number"],
                    "imageUrl": item["imageUrl"],
                    "modelName": item["modelName"],
                    "priceGram": item["priceGram"],
                    "actor": f"@{state['username']}",
                    "timeAgo": "только что",
                },
            )

        return {"boughtCount": len(items), "total": round(total, 4), "state": state}

    @app.post("/api/deposit")
    async def deposit_gram(payload: DepositPayload) -> dict[str, Any]:
        state["balanceGram"] = round(float(state["balanceGram"]) + payload.amount, 4)
        return {"state": state}

    @app.post("/api/storage/add-demo")
    async def add_demo_gift() -> dict[str, Any]:
        sample = dict(create_initial_state()["marketGifts"][0])
        sample["id"] = f"my-{int(time.time() * 1000)}"
        sample["isOwnedByMe"] = True
        sample["isOnSale"] = False
        sample["sellerUsername"] = f"@{state['username']}"
        state["myGifts"].insert(0, sample)
        return {"state": state}

    @app.post("/api/storage/list")
    async def list_gift(payload: ListGiftPayload) -> dict[str, Any]:
        for g in state["myGifts"]:
            if g["id"] == payload.giftId:
                g["isOnSale"] = True
                g["priceGram"] = payload.priceGram
                return {"state": state}
        raise HTTPException(status_code=404, detail="Подарок не найден")

    @app.post("/api/storage/cancel")
    async def cancel_sale(payload: GiftIdPayload) -> dict[str, Any]:
        for g in state["myGifts"]:
            if g["id"] == payload.giftId:
                g["isOnSale"] = False
                return {"state": state}
        raise HTTPException(status_code=404, detail="Подарок не найден")

    @app.post("/api/orders")
    async def create_order(payload: CreateOrderPayload) -> dict[str, Any]:
        col = next((c for c in state["orderCollections"] if c["id"] == payload.collectionId), None)
        if not col:
            raise HTTPException(status_code=404, detail="Коллекция не найдена")
        state["userOrders"].insert(
            0,
            {
                "id": f"uord-{int(time.time() * 1000)}",
                "collectionTitle": col["title"],
                "imageUrl": col["imageUrl"],
                "filledCount": 0,
                "totalCount": 1,
                "priceGram": payload.priceGram,
                "status": "active",
            },
        )
        return {"state": state}

    @app.post("/api/orders/cancel")
    async def cancel_order(payload: OrderIdPayload) -> dict[str, Any]:
        state["userOrders"] = [o for o in state["userOrders"] if o["id"] != payload.orderId]
        return {"state": state}

    @app.post("/api/hub/lucky")
    async def play_lucky_buy() -> dict[str, Any]:
        if int(state["luckyCards"]) <= 0:
            raise HTTPException(status_code=400, detail="Нет Lucky Cards")
        state["luckyCards"] = int(state["luckyCards"]) - 1
        won = random.random() > 0.6
        if won:
            state["balanceGram"] = round(float(state["balanceGram"]) + 1.5, 4)
            state["profileHistory"].insert(
                0,
                {
                    "id": f"ph-{int(time.time() * 1000)}",
                    "dateGroup": "Сегодня",
                    "title": "Победа Lucky Buy",
                    "time": "сейчас",
                    "deltaText": "+ 1.5",
                    "positive": True,
                    "isClover": False,
                },
            )
            return {"won": True, "message": "Победа! +1.5 GRAM", "state": state}

        state["profileHistory"].insert(
            0,
            {
                "id": f"ph-{int(time.time() * 1000)}",
                "dateGroup": "Сегодня",
                "title": "Попытка",
                "time": "сейчас",
                "deltaText": "- 1",
                "positive": False,
                "isClover": True,
            },
        )
        return {"won": False, "message": "Попробуйте ещё раз!", "state": state}

    @app.post("/api/hub/giveaway/toggle")
    async def toggle_giveaway(payload: GiveawayIdPayload) -> dict[str, Any]:
        for gw in state["giveaways"]:
            if gw["id"] == payload.giveawayId:
                gw["joined"] = not gw["joined"]
                gw["participantsCount"] += 1 if gw["joined"] else -1
                return {"state": state}
        raise HTTPException(status_code=404, detail="Розыгрыш не найден")

    @app.post("/api/profile/two-fa")
    async def toggle_two_fa() -> dict[str, Any]:
        state["twoFaEnabled"] = not bool(state["twoFaEnabled"])
        return {"state": state}

    return app

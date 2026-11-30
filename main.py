from __future__ import annotations

import asyncio
import logging

import uvicorn

from app.bot import MrktBotRunner
from app.config import load_settings
from app.web import create_web_app

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(name)s] %(levelname)s: %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger("mrkt.main")


async def run_all() -> None:
    settings = load_settings()
    if not settings.bot_token:
        raise RuntimeError("Missing BOT_TOKEN in .env")

    web_app = create_web_app()
    config = uvicorn.Config(
        app=web_app,
        host="0.0.0.0",
        port=settings.port,
        log_level="info",
    )
    server = uvicorn.Server(config)
    bot_runner = MrktBotRunner(settings)

    logger.info("Starting MRKT Mini App on http://localhost:%s and aiogram bot...", settings.port)
    await asyncio.gather(
        server.serve(),
        bot_runner.start(),
    )


if __name__ == "__main__":
    try:
        asyncio.run(run_all())
    except KeyboardInterrupt:
        logger.info("Shutting down MRKT Python server...")

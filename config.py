import os
from dataclasses import dataclass
from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    bot_token: str
    api_base: str
    webapp_url: str
    port: int
    default_lang: str

    @property
    def is_https_webapp(self) -> bool:
        return self.webapp_url.lower().startswith("https://")


def load_settings() -> Settings:
    raw_token = os.getenv("BOT_TOKEN", "").strip()
    raw_root = os.getenv("BOT_API_ROOT", "https://api.oceangram.pro").strip()
    # TelegramAPIServer.from_base expects base host without trailing /bot
    api_base = raw_root.rstrip("/")
    if api_base.lower().endswith("/bot"):
        api_base = api_base[:-4]

    webapp_url = os.getenv("WEBAPP_URL", "http://localhost:5173").strip().rstrip("/")
    port = int(os.getenv("PORT", "5173"))
    default_lang = "en" if os.getenv("DEFAULT_LANG", "ru").strip().lower() == "en" else "ru"

    return Settings(
        bot_token=raw_token,
        api_base=api_base,
        webapp_url=webapp_url,
        port=port,
        default_lang=default_lang,
    )

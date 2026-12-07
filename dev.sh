#!/usr/bin/env bash
# Lokal geliştirme: veritabanı + Keycloak (Docker), API ve web (hot reload) tek komutla.
#   ./dev.sh        → başlat     Ctrl+C → API ve web'i durdur (Docker servisleri açık kalır)
set -euo pipefail
cd "$(dirname "$0")"

label() { awk -v p="$1" '{ print p " " $0; fflush() }'; }

echo "▶ SQL Server ve Keycloak başlatılıyor..."
docker compose up -d --wait db keycloak

[ -d web/node_modules ] || (echo "▶ web bağımlılıkları kuruluyor..." && npm --prefix web install)

# Ctrl+C ile çıkınca arka plandaki API ve web süreçlerini de kapat
trap 'echo; echo "■ Durduruluyor..."; kill 0' INT TERM EXIT

echo "▶ API: http://localhost:5080/swagger   Web: http://localhost:3000"
Database__MigrateOnStartup=true DOTNET_WATCH_SUPPRESS_LAUNCH_BROWSER=1 \
  dotnet watch run --project src/MiniEmtia.Api 2>&1 | label "[api]" &
npm --prefix web run dev 2>&1 | label "[web]" &

wait

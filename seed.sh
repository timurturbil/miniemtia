#!/usr/bin/env bash
# Örnek veriyi yükler: mevcut TÜM ilan ve siparişleri siler, örnek ilanları ekler.
# Önkoşul: db container'ı açık ve migration'lar uygulanmış olmalı (./dev.sh bir kez çalışmış olsun).
set -euo pipefail
cd "$(dirname "$0")"

docker compose cp deploy/seed/seed.sql db:/tmp/seed.sql
docker compose exec db /opt/mssql-tools18/bin/sqlcmd \
  -S localhost -U sa -P "Your_strong_Passw0rd" -C -d MiniEmtia -b -f 65001 -i /tmp/seed.sql
echo "✔ Örnek veri yüklendi."

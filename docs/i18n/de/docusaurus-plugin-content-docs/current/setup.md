---
sidebar_position: 2
---

# Lokales Setup

## Voraussetzungen

- Node.js 20.9+ (CI und das Image nutzen Node 22)
- Docker Engine mit Compose (PostgreSQL für die lokale Entwicklung)
- Git-Submodules: `wit_pytools` und `biti` — nötig für
  Theme-/Content-Pushes; `+wit` liefert die gemeinsamen Specs und
  Konventionen

```sh
git submodule update --init --recursive
# oder pro Submodule: scripts/submodules.ps1 -Command pull
```

## Umgebung

```sh
cp .env.example .env
```

Setze ein langes, zufälliges `PAYLOAD_SECRET`. Datenbank-Zugangsdaten
und alle anderen Secrets sind vault-verwaltet und liegen nie im
Repository.

## Starten

```sh
docker compose up     # PostgreSQL
npm install
npm run dev           # Payload + Next.js Dev-Server
```

`npm run devsafe` löscht vorher `.next`, wenn sich der Dev-Server
querstellt.

## Änderungen verifizieren

```text
build:  npm run build           (Next.js standalone; Dockerfile baut das Image)
test:   npm run test:int        (vitest, braucht PostgreSQL via docker compose up)
        npm run test:e2e        (playwright)
        ./scripts/test-image.sh (Smoke-Test des Produktions-Images)
lint:   npm run lint && npx markdownlint-cli2 "**/*.md"
types:  npx payload generate:types && npx tsc
```

## Der Demo-/Testserver

`scripts/test-vhost.sh` provisioniert den gemeinsamen Test-/Demoserver
in einem idempotenten Lauf — der Vhost wird regelmäßig zurückgesetzt,
also darf nichts als vorinstalliert angenommen werden:

```sh
./scripts/test-vhost.sh
```

Voraussetzungen für den Host:

- eine VM (oder irgendeine Linux-Box), erreichbar per **SSH mit
  Key-Auth** — non-interaktiv, das Script fragt keine Passwörter ab;
  der SSH-User braucht genug Rechte für Docker (das Default-Ziel nutzt
  `root`)
- **Docker Engine mit Compose v2** — fehlende Teile (`docker.io`,
  `docker-compose-v2`, `curl`, `tar`) werden automatisch per `apt-get`
  installiert, eine Debian-/Ubuntu-VM ist also der Weg des geringsten
  Widerstands
- nichts weiter: der Vhost gilt als disposable — er wird regelmäßig
  zurückgesetzt und das Script wiped `ARR_TEST_DIR` bei jedem Lauf,
  also eine dedizierte VM verwenden, nie eine geteilte

Pro Lauf:

1. installiert er fehlende Voraussetzungen auf dem Host und ersetzt den
   Checkout komplett (`ARR_TEST_DIR` wird gewiped — dort nie Zustand
   halten),
2. schreibt er eine frische Test-`.env` (keine lokalen Secrets werden
   kopiert), setzt das Datenbankschema zurück und spielt die
   Migrationen ein,
3. läuft die komplette Integrations-Suite plus der Smoke-Test des
   Produktions-Images (inklusive Image-Build),
4. startet er einen Dev-Server als `arr-payload-dev` auf der
   LAN-Adresse des Hosts, Port 3000,
5. baut er die Docs-Site und die biti-Theme-Tokens und pusht dann den
   Demo-Content (`tests/assets/demo-content/`) plus das kompilierte
   Theme — published, die Site ist also sofort browsbar.

Ergebnis ist eine gefüllte Demo-Instanz unter `http://<host>:3000` —
Homepage, Blog, Jobs (`/karriere`), der Styleguide (`/styleguide`) und
diese Docs (`/docs`) — plus das Payload-Admin unter `/admin`.

Overrides: `TEST_VHOST_SSH` (SSH-Ziel, Default `root@devansible.wit`)
und `ARR_TEST_DIR` (Remote-Arbeitsverzeichnis, Default `/opt/arr`).

## An dieser Dokumentation arbeiten

Die Doku-Site liegt in `docs/` mit eigenem Dependency-Tree:

```sh
npm run docs:dev      # Docusaurus Dev-Server (Hot Reload)
npm run docs:build    # baut den statischen Export nach public/docs/
```

Der Export wird in Produktion von der App unter `/docs/` ausgeliefert —
siehe [Deployment](./deployment.md#doku-site).

# Elkreditmarknad MVP

ChargeNode Elkreditmarknad - En plattform för handel med elkredit där ChargeNode agerar som ombud/säljare.

## Översikt

Detta är en MVP för en elkreditmarknad med följande aktörer:
- **ChargeNode (CN)**: Ombud/Säljare
- **Kunder (CPO/Företag)**: Rapporterar aggregerad kWh per månad
- **Bränsleaktörer**: Köpare av elkredit

## Teknisk Stack

- **Backend**: FastAPI (Python 3.11)
- **Frontend**: Next.js 14 (App Router, TypeScript)
- **Container**: Docker med supervisord
- **Deployment**: HuggingFace Spaces kompatibel

## Snabbstart

### Förutsättningar

- Docker & Docker Compose
- Node.js 20+ (för lokal utveckling)
- Python 3.11+ (för lokal utveckling)

### Installation

1. Klona projektet:
```bash
git clone <repository-url>
cd Bid-engine
```

2. Kopiera miljövariabler:
```bash
cp .env.example .env
```

3. Bygg och starta med Docker Compose:
```bash
docker-compose up --build
```

4. Applikationen är nu tillgänglig på:
   - Frontend: http://localhost:7860 (HuggingFace Spaces port)
   - Frontend: http://localhost:3000 (Next.js default)
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs
   - Health Check: http://localhost:8000/healthz

### Lokal Utveckling (utan Docker)

#### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Projektstruktur

```
Bid-engine/
├── backend/               # FastAPI backend
│   ├── main.py           # API entry point med /healthz
│   └── requirements.txt  # Python dependencies
├── frontend/             # Next.js 14 frontend
│   ├── app/             # App Router
│   │   ├── layout.tsx   # Root layout
│   │   └── page.tsx     # Landningssida
│   ├── package.json
│   └── next.config.js
├── Dockerfile           # Multi-stage Docker build
├── docker-compose.yml   # Docker Compose konfiguration
├── supervisord.conf     # Process manager konfiguration
├── .env.example        # Miljövariabler template
└── README.md           # Denna fil
```

## API Endpoints

### Health & Info
- `GET /healthz` - Health check endpoint
- `GET /api/v1/info` - Basic application info

## Docker

### Bygga imagen
```bash
docker build -t elkreditmarknad:latest .
```

### Köra containern
```bash
docker run -p 7860:7860 -p 8000:8000 -p 3000:3000 elkreditmarknad:latest
```

### Stoppa och rensa
```bash
docker-compose down
docker system prune -a  # Varning: rensar alla oanvända images
```

## HuggingFace Spaces

Denna applikation är designad för att vara kompatibel med HuggingFace Spaces:

1. Port 7860 används som huvudport (proxy till frontend)
2. Multi-container setup med supervisord
3. Health checks för monitoring

## Development Roadmap

- [x] **DEL 1**: Projekt-skelett + körbar Hello World ✅
- [ ] **DEL 2**: Datamodell (SQLite) + Alembic + Domänvalidering
- [ ] **DEL 3**: Auth, roller & KYC-stubbar
- [ ] **DEL 4**: Ombudslogik: referenspriser, undercut, provision
- [ ] **DEL 5**: Orders & Kundens aggregerade månadsrapport
- [ ] **DEL 6**: Auktion & Mikrobatch (backend-motor)
- [ ] **DEL 7**: Fakturering + True-Up + CN-provisionsfakturor
- [ ] **DEL 8**: Frontend-skelett (Next.js + shadcn/ui)
- [ ] **DEL 9**: Frontend Kund (svensk UX)
- [ ] **DEL 10**: Frontend Bränsle (auktion/mikrobatch)
- [ ] **DEL 11**: Frontend CN (ombud/admin)

## Licens

Proprietär - ChargeNode AB

## Support

För frågor eller problem, kontakta utvecklingsteamet.

---

**Version**: 0.1.0 (DEL 1 - Projekt-skelett)

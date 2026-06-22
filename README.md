# AeroGuard AI: Urban Intelligence Platform

![AeroGuard AI Status](https://img.shields.io/badge/System-Online-success?style=for-the-badge&logo=react)
![Python Backend](https://img.shields.io/badge/Backend-FastAPI-blue?style=for-the-badge&logo=fastapi)
![3D Graphics](https://img.shields.io/badge/Graphics-Three.js-black?style=for-the-badge&logo=three.js)

**Securing the Breath of Cities.**
AeroGuard AI is an advanced atmospheric intelligence platform powered by predictive AI. It allows urban planners, policymakers, and citizens to monitor, analyze, and automate urban environmental policy with unprecedented precision.

---

## 🌟 Core Capabilities

### 🌍 Live Heatmap Mapping (`react-leaflet`)
Pinpoint localized emission sources using a live, pannable CartoDB Dark tile map. Automatically pans to selected cities across the globe and visualizes active anomaly hotspots with interactive markers.

### 📊 Predictive Intelligence Dashboard (`recharts`)
A highly interactive, multi-pollutant area chart that tracks 24-hour trends. Anticipate critical pollution events before they occur using advanced forecasting. Hover over the chart for real-time telemetry metrics.

### 🏙️ 3D City Digital Twin (`three.js` & `@react-three/fiber`)
Interact with a real-time, high-fidelity WebGL digital twin of the urban canopy.
- **Procedural Particle System**: Visualizes wind flow and particulate density.
- **Adaptive Shaders**: The entire 3D grid and particle system dynamically shifts color based on the selected city's live AQI severity (e.g., Warning Yellow, Hazardous Red).

---

## 🏗️ System Architecture

```mermaid
graph TD
    %% Define Styles
    classDef frontend fill:#0ea5e9,stroke:#000,stroke-width:2px,color:#fff;
    classDef backend fill:#10b981,stroke:#000,stroke-width:2px,color:#fff;
    classDef data fill:#f59e0b,stroke:#000,stroke-width:2px,color:#fff;
    classDef external fill:#6366f1,stroke:#000,stroke-width:2px,color:#fff;

    %% Frontend Components
    subgraph Frontend [React Intelligence Dashboard]
        UI[Vite React SPA]:::frontend
        Map[Leaflet Heatmap]:::frontend
        Charts[Recharts Dashboard]:::frontend
        Twin[ThreeJS Digital Twin]:::frontend
        State[CityContext Global State]:::frontend
        
        UI --> Map
        UI --> Charts
        UI --> Twin
        State --> UI
    end

    %% Backend Components
    subgraph Backend [Python Core Infrastructure]
        API[FastAPI Server]:::backend
        Auth[JWT Authentication]:::backend
        ML[Predictive Models]:::backend
        WS[WebSockets]:::backend
        
        API --> ML
        API --> Auth
        API --> WS
    end

    %% Data Components
    subgraph Storage [Data Persistence]
        PG[(PostgreSQL)]:::data
        Redis[(Redis Cache)]:::data
        Kafka[Apache Kafka]:::data
        
        API --> PG
        API --> Redis
        Kafka --> API
    end

    %% External
    subgraph External [Sensors & Data Feeds]
        IoT[Urban IoT Sensors]:::external
        OpenAQ[OpenAQ Open API]:::external
        CPCB[CPCB Network]:::external
    end

    %% Connections
    Frontend <-->|REST API / WebSockets| Backend
    IoT --> Kafka
    OpenAQ --> Kafka
    CPCB --> Kafka
```

---

## 🛠️ Technology Stack

**Frontend Command Center:**
- React 19 + Vite
- Tailwind CSS v3 (Glassmorphism UI)
- `recharts` for interactive telemetry graphs
- `react-leaflet` for dynamic hotspot mapping
- `@react-three/fiber` & `three` for the 3D Digital Twin

**Backend Infrastructure:**
- Python 3.10+
- FastAPI & WebSockets
- PyTorch & Scikit-Learn (Predictive ML)
- Apache Kafka (Real-time IoT Ingestion)
- PostgreSQL & Redis

---

## 🚀 Getting Started

### 1. Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```

### 2. Start the Backend Infrastructure
Make sure you have Docker Desktop running.
```bash
docker-compose up -d
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## 🔒 Policy Automation
The platform is designed to deploy automated countermeasures and traffic rerouting protocols based on live atmospheric thresholds. Configure these rules within the `backend/policy_engine` directory.

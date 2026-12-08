export interface ProjectScreenshot {
  relativePath: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
}

export interface ArchitectureLayer {
  name: string;
  modulePath: string;
  description: string;
}

export interface ProjectData {
  slug: 'sentinel-ai' | 'smart-ai-parking';
  indexLabel: string;
  title: string;
  subtitle: string;
  repoUrl: string;
  visualizationKind: 'sentinel' | 'parking';
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  highlights: string[];
  keyFeatures: { title: string; detail: string }[];
  techStack: { category: string; items: string[] }[];
  architectureLayers: ArchitectureLayer[];
  implementationDetails: string[];
  engineeringChallenges: string[];
  limitations: string[];
  screenshots: ProjectScreenshot[];
}

export function resolvePublicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${base}${clean}`;
}

export const featuredProjects: ProjectData[] = [
  {
    slug: 'sentinel-ai',
    indexLabel: 'PROJECT 01',
    title: 'SENTINEL AI — Real-Time Video Analytics System',
    subtitle: 'Multi-Camera Person Tracking, Spatial Rules & Local AI Console',
    repoUrl: 'https://github.com/ThamuThamu/AI-Surveillance-System',
    visualizationKind: 'sentinel',
    summary:
      'A local multi-camera video surveillance application built with Python, FastAPI, OpenCV, YOLOv8n, ByteTrack, InsightFace, PostgreSQL, and Ollama for real-time person tracking, spatial rule enforcement, biometric target matching, and forensic clip scanning.',
    problemStatement:
      'Conventional CCTV setups record passive footage without automated awareness, forcing operators to manually review hours of video and leaving restricted-zone intrusions undetected in real time.',
    proposedSolution:
      'Sentinel ingests multiple live camera feeds in parallel, runs a budgeted YOLOv8n + ByteTrack + InsightFace pipeline on local compute, evaluates spatial intrusion and loitering rules, persists forensic events in PostgreSQL, and exposes an Ollama-powered natural-language assistant.',
    highlights: [
      'Multi-camera video ingestion',
      'YOLOv8n person detection',
      'ByteTrack multi-object tracking',
      'InsightFace facial recognition',
      'Spatial intrusion & tripwire rules',
      'WebSocket alerts & recorded video scanning',
      'PostgreSQL persistence & local Ollama assistant',
    ],
    keyFeatures: [
      {
        title: 'Multi-Camera Ingestion',
        detail:
          'Supports USB webcams, RTSP streams, HTTP/IP phone cameras, and looping video files with runtime camera edits and exponential-backoff reconnection.',
      },
      {
        title: 'Person Detection & Tracking',
        detail:
          'Pairs YOLOv8n person detection with ByteTrack (Kalman filter + IoU association) for persistent track IDs under a configurable global FPS budget.',
      },
      {
        title: 'Spatial Rule Engine',
        detail:
          'Evaluates polygon/rectangle restricted zones (with temporal debouncing and loitering timers) and directional tripwire line-crossing events.',
      },
      {
        title: 'Multi-Angle Face Recognition',
        detail:
          'Uses InsightFace (buffalo_l) to extract 512-dimensional embeddings, enforce enrolment quality checks, and classify matches into possible and confirmed tiers.',
      },
      {
        title: 'Recorded Video Scanner & Live Alerts',
        detail:
          'Streams live MJPEG feeds, pushes grouped alerts over WebSockets, and scans uploaded .mp4/.mkv/.avi clips asynchronously at ~5 FPS with jump-to-timestamp hits.',
      },
      {
        title: 'Local Ollama Assistant',
        detail:
          'Connects a local Ollama (llama3.2) model to whitelisted read-only Pydantic tools to answer operator queries about cameras, events, and targets.',
      },
    ],
    techStack: [
      {
        category: 'Backend & API',
        items: ['Python 3.11+', 'FastAPI', 'Uvicorn', 'Pydantic', 'WebSockets'],
      },
      {
        category: 'Vision & Biometrics',
        items: ['YOLOv8n', 'ByteTrack', 'InsightFace (buffalo_l)', 'ONNX Runtime', 'OpenCV'],
      },
      {
        category: 'Database & Migrations',
        items: ['PostgreSQL 16', 'SQLAlchemy 2.0', 'Alembic', 'psycopg3'],
      },
      {
        category: 'Local LLM & Testing',
        items: ['Ollama (llama3.2)', 'pytest', 'Node.js voice-alerts tests'],
      },
    ],
    architectureLayers: [
      {
        name: 'Capture Layer',
        modulePath: 'backend/app/capture/',
        description:
          'Dedicated CameraCapture thread per enabled stream writing to a single-element latest-frame buffer to avoid queue latency.',
      },
      {
        name: 'Vision & Biometric Pipeline',
        modulePath: 'backend/app/vision/ & backend/app/faces/',
        description:
          'Round-robin inference scheduler running YOLOv8n + ByteTrack and InsightFace 512-d embedding comparison against enrolled profiles.',
      },
      {
        name: 'Spatial Rule Engine',
        modulePath: 'backend/app/rules/',
        description:
          'Geometry and temporal state checks for restricted zones, directional tripwires, and loitering dwell thresholds.',
      },
      {
        name: 'API, Streaming & Persistence',
        modulePath: 'backend/app/api/ & backend/app/db/',
        description:
          'FastAPI REST routers, MJPEG /api/stream/{id}, /ws WebSocket broadcasts, and PostgreSQL storage managed via Alembic.',
      },
      {
        name: 'Local AI Intelligence',
        modulePath: 'backend/app/assistant/',
        description:
          'CPU-isolated Ollama (llama3.2) client executing parameterized read-only Pydantic tools against PostgreSQL and live state.',
      },
    ],
    implementationDetails: [
      'Documented VRAM budgeting targets ~1,890 MB total vision footprint (YOLOv8n FP16 ~420 MB, InsightFace buffalo_l ~920 MB, CUDA buffers ~550 MB) to fit within 4 GB+ GPUs, with automatic CPU fallback when CUDA is unavailable.',
      'Ollama is configured to run on CPU (OLLAMA_USE_GPU=false) so LLM inference does not compete with vision models for GPU VRAM.',
      'Stale frames are dropped in the capture buffer rather than queued, keeping inference latency bounded to the newest frame.',
      'MJPEG encoding is decoupled from the inference loop and performed on-demand inside the streaming endpoint.',
    ],
    engineeringChallenges: [
      'Preventing GPU VRAM starvation when running YOLOv8n, InsightFace, and a local LLM concurrently on consumer hardware.',
      'Isolating slow or disconnected RTSP/USB cameras using per-camera capture threads with exponential-backoff reconnection.',
      'Reducing false-positive intrusion alerts through temporal debouncing and multi-tier (possible vs. confirmed) biometric thresholds.',
    ],
    limitations: [
      'Requires a local PostgreSQL 16 instance (and optional local Ollama daemon for the AI Assistant tab).',
      'Multi-camera throughput scales within a configured global FPS budget and depends on host GPU/CPU capacity.',
      'Designed as a local edge/workstation console rather than a cloud-distributed multi-node cluster.',
    ],
    screenshots: [
      {
        relativePath: 'assets/projects/sentinel/sentinel-live-view.webp',
        caption:
          'Actual application screenshot: Multi-camera Live View grid with target confirmation and recent alerts (faces redacted for privacy).',
        alt: 'Sentinel AI live multi-camera surveillance view showing camera feeds, track confirmation panel, and recent alerts list with faces blurred for privacy',
        width: 870,
        height: 489,
      },
      {
        relativePath: 'assets/projects/sentinel/sentinel-zones-editor.webp',
        caption:
          'Actual application screenshot: Interactive Zones & Tripwires Builder for configuring restricted areas.',
        alt: 'Sentinel AI Zones and Tripwires Builder interface showing a rectangular restricted zone drawn on a camera snapshot',
        width: 870,
        height: 447,
      },
      {
        relativePath: 'assets/projects/sentinel/sentinel-recorded-scan.webp',
        caption:
          'Actual application screenshot: Recorded video biometric scanner with timestamped match cards (face redacted for privacy).',
        alt: 'Sentinel AI Recorded Video Scanner showing scan progress, history, and timestamped match cards with the subject face blurred',
        width: 870,
        height: 447,
      },
    ],
  },
  {
    slug: 'smart-ai-parking',
    indexLabel: 'PROJECT 02',
    title: 'Smart AI Car Parking System',
    subtitle: 'IoT Ultrasonic Sensing, License Plate OCR & Local AI Concierge',
    repoUrl: 'https://github.com/ThamuThamu/Smart-AI-Car-Parking-System',
    visualizationKind: 'parking',
    summary:
      'An end-to-end IoT and local AI parking management system combining ESP32 HC-SR04 ultrasonic sensing, OpenCV + RapidOCR license plate recognition, deterministic FastAPI/SQLite state management, WebSocket updates, and an Ollama-powered voice & mobile concierge.',
    problemStatement:
      'Small and mid-sized parking facilities often lack real-time bay visibility and driver guidance, while relying purely on generative AI for sensor interpretation introduces hallucinated occupancy states.',
    proposedSolution:
      'Separates deterministic physical state from natural language generation: ESP32 sensors and FastAPI compute slot occupancy deterministically, OpenCV + RapidOCR identify arriving plates, and local Ollama (Llama 3.2) generates concise spoken directions with a deterministic fallback.',
    highlights: [
      'ESP32 + HC-SR04 ultrasonic sensing',
      'OpenCV + RapidOCR license plate recognition',
      'Deterministic occupancy & capacity management',
      'FastAPI backend & SQLite persistence',
      'Real-time WebSocket updates & TTS voice guidance',
      'Mobile driver concierge & hardware simulator',
    ],
    keyFeatures: [
      {
        title: 'IoT Edge Sensing (ESP32)',
        detail:
          'Reads three HC-SR04 sensors (Entrance, Slot 1, Slot 2) using a 5-sample median filter and 2-cycle debounce, with non-blocking Wi-Fi reconnect.',
      },
      {
        title: 'License Plate Recognition',
        detail:
          'Captures entrance camera frames and runs OpenCV + RapidOCR (ONNX Runtime) with multi-frame confirmation to link plates to parking sessions.',
      },
      {
        title: 'Deterministic State Machine',
        detail:
          'Computes slot occupancy from fixed physical thresholds (15 cm for slots, 30 cm for entrance) in FastAPI without delegating state truth to an LLM.',
      },
      {
        title: 'Local AI Voice Navigation',
        detail:
          'Prompts local Ollama (llama3.2) with verified slot state to generate 1–2 sentence arrival guidance spoken via Web Speech API, with deterministic fallback.',
      },
      {
        title: 'Mobile Driver Concierge',
        detail:
          'Dedicated /mobile interface allowing drivers to locate their parked vehicle by license plate or 4-digit parking code over WebSockets.',
      },
      {
        title: 'Hardware Simulator',
        detail:
          'Includes simulate_demo.py and API simulation endpoints to exercise the complete arrival, OCR, and guidance workflow without physical ESP32 hardware.',
      },
    ],
    techStack: [
      {
        category: 'Backend & Persistence',
        items: ['Python 3.10+', 'FastAPI', 'Uvicorn', 'Pydantic', 'SQLAlchemy', 'SQLite', 'WebSockets'],
      },
      {
        category: 'Vision & OCR',
        items: ['OpenCV', 'NumPy', 'RapidOCR (ONNX Runtime)'],
      },
      {
        category: 'Edge Firmware & Local AI',
        items: ['C++ (ESP32 / PlatformIO)', 'HC-SR04 Sensors', 'Ollama (llama3.2)'],
      },
      {
        category: 'Frontend & Testing',
        items: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Web Speech API (TTS)', 'Pytest', 'HTTPX'],
      },
    ],
    architectureLayers: [
      {
        name: 'Edge IoT Layer',
        modulePath: 'firmware/esp32/src/',
        description:
          'ESP32 reads UltrasonicSensor distances, applies 5-sample median filtering & debouncing in SlotDetector, and posts JSON via NetworkManager.',
      },
      {
        name: 'Vision & OCR Service',
        modulePath: 'backend/app/services/camera_service.py & ocr_service.py',
        description:
          'Captures entrance frames and extracts/normalizes vehicle license plates with multi-frame confirmation.',
      },
      {
        name: 'Deterministic State & Sessions',
        modulePath: 'backend/app/services/parking_manager.py & parking_session_service.py',
        description:
          'Manages slot occupancy transitions, hashed parking codes, and SQLite session records.',
      },
      {
        name: 'Local AI & Safety Guard',
        modulePath: 'backend/app/services/ollama_service.py',
        description:
          'Generates concise arrival directions from verified state and falls back to deterministic rules if Ollama is offline or times out.',
      },
      {
        name: 'Real-Time Dashboards',
        modulePath: 'frontend/ & backend/app/api/websocket.py',
        description:
          'Streams updates over /ws/parking and /ws/mobile with 2-second HTTP polling fallback and browser TTS playback.',
      },
    ],
    implementationDetails: [
      'Enforces a strict boundary between physical state and generative AI: Ollama never decides whether a slot is free or occupied.',
      'ESP32 firmware uses a 5-sample insertion-sort median filter and 2-cycle debounce to reject ultrasonic echo spikes.',
      'WebSocket clients automatically fall back to HTTP polling every 2 seconds if the socket connection drops.',
      'Backend starts cleanly even without a physical webcam attached, enabling hardware-free simulation via simulate_demo.py.',
    ],
    engineeringChallenges: [
      'Filtering noisy HC-SR04 ultrasonic echo outliers on the microcontroller before posting state updates.',
      'Ensuring zero-downtime navigation guidance when the local Ollama daemon is offline or slow by implementing post-validation and deterministic fallbacks.',
      'Synchronizing entrance camera OCR confirmation with ultrasonic arrival events and live WebSocket UI state.',
    ],
    limitations: [
      'Current prototype configuration models 1 entrance sensor and 2 parking bays (Slot 1 and Slot 2).',
      'Requires local Ollama installation for LLM-phrased directions (falls back to deterministic templates otherwise).',
      'Browser TTS output depends on Web Speech API support in the client browser.',
    ],
    screenshots: [
      {
        relativePath: 'assets/projects/parking/parking-dashboard.webp',
        caption:
          'Actual application screenshot: Main Smart Parking dashboard showing bay availability, entrance sensor distance, and Llama 3.2 guidance.',
        alt: 'Smart AI Car Parking dashboard showing entrance clearance, Bay 01 and Bay 02 status, live workflow timeline, and Llama 3.2 navigation bar',
        width: 1440,
        height: 707,
      },
      {
        relativePath: 'assets/projects/parking/parking-camera-hud.webp',
        caption:
          'Actual application screenshot: Camera & OCR HUD during active vehicle detection (license plate numbers redacted for privacy).',
        alt: 'Smart AI Car Parking camera HUD showing an occupied Bay 02, OCR confidence metrics, and live workflow with license plate numbers blurred',
        width: 1440,
        height: 707,
      },
      {
        relativePath: 'assets/projects/parking/parking-mobile-concierge.webp',
        caption:
          'Actual application screenshot: Mobile driver concierge interface for locating parked vehicles by plate or 4-digit PIN.',
        alt: 'Smart AI Car Parking mobile driver concierge interface showing guidance direction, input prompt, and conversation history',
        width: 680,
        height: 935,
      },
    ],
  },
];

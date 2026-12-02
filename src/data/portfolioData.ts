export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'Enterprise Systems' | 'Full-Stack & Cloud' | 'Autonomous Agents';
  status: string;
  year: string;
  metricBadge: string;
  metricLabel?: string;
  metricScore?: string;
  metricProgress?: number; // 0 to 100
  summary: string;
  description: string;
  highlights: string[];
  architecture: string;
  tags: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  caseStudyAvailable?: boolean;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'PROFESSIONAL EXPERIENCE' | 'UNDERGRADUATE STUDIES' | 'SECONDARY EDUCATION';
  metrics?: string;
  achievements: string[];
  technologies: string[];
  icon: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  tagline: string;
  skills: { name: string; highlight?: boolean }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    monogram: string;
    handle: string;
    status: string;
    roles: string[];
    bioShort: string;
    bioLong: string;
    location: string;
    coordinates: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumePdfUrl: string;
  };
  telemetry: {
    latency: string;
    stackRuntime: string;
    version: string;
    productionState: string;
  };
  heroMetrics: {
    id: string;
    label: string;
    value: string;
    subtitle: string;
    icon: string;
    color: string;
  }[];
  projects: Project[];
  timeline: ExperienceItem[];
  skills: SkillCategory[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Gunasekhar Donkana",
    monogram: "GUNASEKHAR.D",
    handle: "@gunasekhar-7",
    status: "SYS.ONLINE // AVAILABLE FOR ROLES",
    roles: [
      "AI & ML ARCHITECT",
      "BACKEND SYSTEMS ENGINEER",
      "FASTAPI & MCP SPECIALIST"
    ],
    bioShort: "Computer Science undergraduate specializing in Artificial Intelligence & Data Science. Handcrafted predictive models with 0.91 R² variance & accelerated data pipeline throughput by 20% in production workflows.",
    bioLong: "Focused on building resilient computational infrastructure, production-grade Retrieval-Augmented Generation (RAG) engines, autonomous tool-calling agents, explainable ML governance platforms, and high-concurrency microservices. Passionate about marrying algorithmic rigor with clean systems design.",
    location: "Tekkali, Andhra Pradesh, India",
    coordinates: "18.61° N, 84.23° E // ASIA_SOUTH",
    email: "gunasai2635@gmail.com",
    phone: "+91-7093609126",
    github: "https://github.com/gunasekhar-7",
    linkedin: "https://www.linkedin.com/in/gunasekhardonkana/",
    resumePdfUrl: "#resume"
  },

  telemetry: {
    latency: "<120ms",
    stackRuntime: "PYTHON 3.12 / FASTAPI / TYPESCRIPT",
    version: "PROD_READY // V2.6",
    productionState: "AUTONOMOUS_INFERENCE"
  },

  heroMetrics: [
    {
      id: "metric-1",
      label: "REGRESSION FIT",
      value: "0.91 R²",
      subtitle: "Diamond Price Predictive Model",
      icon: "analytics",
      color: "cyan"
    },
    {
      id: "metric-2",
      label: "THROUGHPUT GAIN",
      value: "+20%",
      subtitle: "Pipeline Latency Optimization",
      icon: "bolt",
      color: "cyan"
    },
    {
      id: "metric-3",
      label: "ALGORITHMIC LOGIC",
      value: "136+",
      subtitle: "LeetCode Algorithmic Problems Solved",
      icon: "terminal",
      color: "indigo"
    },
    {
      id: "metric-4",
      label: "ASYNC CAPACITY",
      value: "100+ req/s",
      subtitle: "FastAPI Microservices Throughput",
      icon: "dns",
      color: "cyan"
    }
  ],

  projects: [
    {
      id: "rag-assistant",
      title: "RAG Enterprise Knowledge Assistant",
      subtitle: "Multi-Tenant Hybrid Retrieval, RRF & FlashRank Cross-Encoder",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "Hybrid pgvector + FTS // 295 Tests",
      metricLabel: "RERANKER MRR IMPROVEMENT (0.58 -> 0.67)",
      metricScore: "0.67 MRR",
      metricProgress: 89,
      summary: "Multi-tenant conversational AI platform combining pgvector dense search, PostgreSQL FTS sparse search, Reciprocal Rank Fusion, and FlashRank cross-encoder reranking.",
      description: "Securely ingests organizational PDF, DOCX, TXT, and MD documents via asynchronous Celery workers and MinIO storage. Executes parallel dense and sparse retrieval fused with RRF and refined through a FlashRank cross-encoder, generating grounded answers with verifiable source citations while enforcing tenant isolation, RBAC, and prompt-injection guardrails.",
      highlights: [
        "Parallel Hybrid Retrieval combining 1536-dim pgvector semantic search with PostgreSQL Full-Text Search via Reciprocal Rank Fusion (k=60).",
        "FlashRank Cross-Encoder reranking pipeline boosting Mean Reciprocal Rank from 0.58 (RRF only) to 0.67 on top-5 chunks.",
        "Conversational query rewriting via LiteLLM (gpt-4o-mini) plus InputValidator prompt-injection guards and citation validation.",
        "Asynchronous document chunking (512 tokens, 64 overlap) with Celery, Redis broker/rate-limiter, dead-letter queues, and MinIO object storage.",
        "295 automated backend test functions across 34 unit, integration, and API suites alongside a React (Vite) + JWT RBAC frontend."
      ],
      architecture: "Python 3.12 • FastAPI • PostgreSQL + pgvector • PostgreSQL FTS • FlashRank • LiteLLM • Celery • Redis • MinIO • React (Vite)",
      tags: ["Python 3.12", "FastAPI", "pgvector", "Hybrid RAG", "FlashRank", "Celery", "Redis"],
      githubUrl: "https://github.com/gunasekhar-7/RAG-Enterprise-Knowledge-Assistant",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "hrms-platform",
      title: "HRMS Enterprise Platform",
      subtitle: "Production-Grade Modular Monolith for Indian Labor Compliance",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "141 Automated Tests // AES-256-GCM",
      metricLabel: "STATUTORY COMPLIANCE COVERAGE",
      metricScore: "100%",
      metricProgress: 100,
      summary: "High-throughput multi-tenant Human Resource Management and Payroll SaaS platform scaling from 50 to 50,000+ employees.",
      description: "Built as an enterprise Modular Monolith combining strict multi-tenant query scoping, automated Indian labor law mandates (EPF, ESI, state-wise Professional Tax, and Old/New regime Income Tax TDS), mathematical geofencing, anti-spoofing 512-dim pgvector biometric verification, and financial Maker-Checker segregation of duties with NEFT/RTGS banking batch exports.",
      highlights: [
        "3-tier FastAPI modular monolith with automated tenant_id query scoping and SQLAlchemy event audit interception.",
        "Mathematical geofencing and 512-dimensional facial embedding matching powered by PostgreSQL pgvector.",
        "AES-256-GCM field-level encryption for sensitive bank account and tax identity persistence.",
        "Asynchronous Celery + Redis task queues for scheduled monthly payroll runs and statutory ledger generation.",
        "Protected by 141 automated tests (82 backend Pytest + 59 frontend Vitest) and Nginx multi-stage Docker orchestration."
      ],
      architecture: "FastAPI 0.115+ • React 19 • TypeScript • PostgreSQL 16 • pgvector • Redis • Celery • Nginx • Docker",
      tags: ["FastAPI", "React 19", "TypeScript", "PostgreSQL", "pgvector", "Celery", "AES-256-GCM"],
      githubUrl: "https://github.com/gunasekhar-7/HRMS_clone",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "stair-structure-aware-rag",
      title: "STAIR: Structure-Aware Retriever & RAG Benchmark",
      subtitle: "Vectorless ToC Navigation & Prefix-Trie Constrained Decoding",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "100% Hit@1 // 0.00% Hallucination",
      metricLabel: "HIT@1 LEAF RETRIEVAL ACCURACY",
      metricScore: "100.0%",
      metricProgress: 100,
      summary: "Vectorless alternative to chunked RAG using hierarchical Table-of-Contents navigation and LeafTrie constrained decoding with zero section-ID hallucination.",
      description: "Implements and empirically benchmarks Structure-Aware Retrieval (STAIR) against traditional fixed-window BM25 chunked RAG. Parses PDF document outlines via PyMuPDF into intact leaf sections, fine-tunes Llama-3.2-3B with Unsloth QLoRA, and applies Prefix Trie logits masking so generated section references are mathematically guaranteed to exist.",
      highlights: [
        "Achieved 100.0% Hit@1 leaf retrieval accuracy on held-out validation QA vs. 60.0% for 500-char BM25 chunked RAG.",
        "LeafTrie prefix-tree constrained decoder guarantees 0.00% section ID hallucination and 100% context boundary preservation.",
        "Eliminates vector database indexing overhead while maintaining ~12 ms neural and <1.0 ms semantic retrieval latency.",
        "Fine-tuned Llama-3.2-3B with 4-bit QLoRA (r=16, alpha=32) on synthetic QA pairs generated via Groq Llama-3.3-70B.",
        "Interactive Streamlit dashboard comparing STAIR vs. chunked baselines side-by-side."
      ],
      architecture: "Python 3.11+ • PyTorch • Transformers • Unsloth QLoRA • LeafTrie Decoder • PyMuPDF • BM25 • Streamlit",
      tags: ["Python", "QLoRA", "Llama-3.2", "Constrained Decoding", "Vectorless RAG", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Structure-Aware-Retriever-RAG-Comparison-Dashboard",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "tool-calling-order-agent",
      title: "Tool-Calling Order Support Agent",
      subtitle: "LangGraph StateGraph with Durable HITL Approval & Policy Guardrails",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "100% pass^3 // 67.3ms p50",
      metricLabel: "GRADED SCENARIO TASK SUCCESS (75 TRIALS)",
      metricScore: "100.0%",
      metricProgress: 100,
      summary: "Stateful support agent using LangGraph interrupt() human-in-the-loop approval, server-side policy enforcement, and atomic PostgreSQL idempotency.",
      description: "Solves unsafe autonomous writes in conversational agents by routing state-changing tool calls through a staging write node and LangGraph interrupt() pause. Server-side authorization enforces session-scoped customer ownership, and POST /approvals consumes staged actions with SELECT FOR UPDATE, constant-time preview hash verification, and receipt-based grounding.",
      highlights: [
        "Durable human-in-the-loop write boundary: stages pending_actions with argument hashes and pauses via LangGraph interrupt().",
        "Atomic SELECT FOR UPDATE approval execution with idempotency keys preventing duplicate tickets on retries (409 on hash mismatch).",
        "Server-side policy guardrails, bounded rate limiting, and grounding verification against actual tool receipts.",
        "Achieved 100.0% pass^1 (75/75) and 100.0% pass^3 (25/25) across graded HTTP/SSE scenarios with 67.3 ms p50 turn latency.",
        "Load-tested across 20 concurrent sessions (100 messages, 0 errors) with FastAPI SSE streaming and Streamlit approval cards."
      ],
      architecture: "Python • FastAPI (SSE) • LangGraph StateGraph • PostgreSQL • Pydantic • Streamlit • Docker",
      tags: ["LangGraph", "FastAPI", "PostgreSQL", "Human-in-the-Loop", "SSE", "Tool Calling"],
      githubUrl: "https://github.com/gunasekhar-7/Tool-Calling-Conversational-AI-Agent",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "aletheia-xai-governance",
      title: "Aletheia: Explainable AI & Model Governance",
      subtitle: "SHA-256 Model Registry, Strict SHAP Additivity Gate & Calibration Ledger",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "119 Tests // <=1e-6 SHAP Gate",
      metricLabel: "HERMETIC TEST SUITE & TYPE CHECKS",
      metricScore: "100%",
      metricProgress: 100,
      summary: "ML governance platform registering versioned artifacts, enforcing mathematical SHAP additivity fidelity, auditing outcome calibration, and logging immutable trails.",
      description: "Built around a non-negotiable governance invariant: an explanation that does not reconstruct the model's own output is never published. Registers artifacts with SHA-256 digests, runs single and batch scoring with subject pseudonymization, verifies Linear/Tree/Kernel SHAP additivity within 1e-6 tolerance, and tracks Brier scores and calibration gaps against late-arriving labels.",
      highlights: [
        "Strict SHAP additivity gate (|base + sum(phi_i) - output| <= 1e-6); unfaithful attributions raise ExplanationFidelityError.",
        "Content-addressed explanation caching keyed by (artifact_sha256, sorted_features, explainer_type) eliminating redundant CPU work.",
        "Late-arriving label ingestion computing empirical accuracy, precision, recall, F1, Brier score, and calibration gap.",
        "Immutable governance audit ledger tracking model creation, version registration, and label events with SHA-256 subject pseudonymization.",
        "~3,200 lines of Python across 43 source files with 119 passing hermetic tests, strict mypy, clean ruff, and 3-page Streamlit UI."
      ],
      architecture: "Python • FastAPI • SHAP (Linear/Tree/Kernel) • SQLAlchemy • Streamlit • Mypy • Ruff • Docker",
      tags: ["Python", "FastAPI", "SHAP", "Model Governance", "SQLAlchemy", "Streamlit", "Mypy"],
      githubUrl: "https://github.com/gunasekhar-7/Explainable-AI-Dashboard",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "fraud-shield-rt",
      title: "FRAUD-SHIELD RT: Real-Time Fraud Detection",
      subtitle: "Chronological IEEE-CIS Scoring, Velocity Features & TreeSHAP Inspector",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "0.5498 PR-AUC // 0.9030 ROC-AUC",
      metricLabel: "PRECISION AT TOP 1% REVIEW VOLUME",
      metricScore: "88.32%",
      metricProgress: 90,
      summary: "Real-time transaction fraud scoring service on IEEE-CIS with causal account velocity features, LightGBM champion, cost-optimal thresholds, and TreeSHAP.",
      description: "Evaluated on a strict chronological hold-out of the last 20% of IEEE-CIS transactions (118,108 rows, 3.441% fraud rate) to prevent temporal leakage. Combines 130 gain-selected features with card1|addr1 causal velocity state, tri-band APPROVE/MANUAL_REVIEW/DECLINE routing, local TreeSHAP explanations, and an operator dashboard.",
      highlights: [
        "LightGBM champion achieved 0.5498 PR-AUC (6.1x unsupervised baseline) and 0.9030 ROC-AUC on 118,108 chronological test rows.",
        "At a 1% review volume budget, catches 25.7% of all fraud with 88.3% precision and low calibration error (0.0109 ECE, 0.0223 Brier).",
        "Causal account proxy (card1|addr1 across 39,974 groups) computing 1h/24h velocity counts, 24h spend, and inter-transaction deltas.",
        "Cost-optimal decision bands (<0.075 APPROVE, 0.075-0.150 MANUAL_REVIEW, >=0.150 DECLINE) with live TreeSHAP reason attributions.",
        "FastAPI service with API auth, rate limiting, Streamlit operator replay dashboard, Docker, and 66 passing CI tests."
      ],
      architecture: "Python 3.11+ • LightGBM 4.7 • XGBoost • TreeSHAP • FastAPI • Streamlit • Docker • GitHub Actions",
      tags: ["Python", "LightGBM", "TreeSHAP", "FastAPI", "Fraud Detection", "Docker"],
      githubUrl: "https://github.com/gunasekhar-7/Real-Time-Transaction-Fraud-Detection",
      caseStudyAvailable: true,
      featured: true
    },
    {
      id: "logpulse-anomaly-guard",
      title: "LogPulse AnomalyGuard: Log Anomaly & Incident Platform",
      subtitle: "Drain3 Online Template Mining + Isolation Forest + PyTorch DeepLog LSTM",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "70,748 EPS // 87/87 Tests",
      metricLabel: "HYBRID ENSEMBLE ANOMALY RECALL (HDFS)",
      metricScore: "97.06%",
      metricProgress: 97,
      summary: "Enterprise log anomaly detection and incident correlation platform combining Drain3 template mining, PyTorch DeepLog LSTM, and Isolation Forest.",
      description: "Parses unstructured infrastructure logs (BGL/HDFS) online via Drain3 prefix trees and feeds both volumetric statistical features and ordered execution sequences into a Hybrid ML Ensemble. Adds factual context evidence isolation, 300s sliding-window alert deduplication, and 600s spatio-temporal incident correlation.",
      highlights: [
        "Zero-copy Python log ingestion sustaining 70,748 EPS on BGL logs and 36,853 EPS on HDFS logs.",
        "Hybrid Ensemble (Isolation Forest + PyTorch 2-layer DeepLog LSTM) reaching 97.06% recall on strict zero-leakage block_id splits.",
        "Factual context evidence isolator pinpointing exact anomalous template IDs and trigger log lines without LLM hallucination.",
        "Deterministic alert deduplication (300s cooldown) and spatio-temporal multi-host incident clustering (600s window).",
        "Async FastAPI + PostgreSQL 16 + Prometheus /metrics + Streamlit triage board protected by 87/87 passing automated tests."
      ],
      architecture: "Python 3.11 • Drain3 • PyTorch (DeepLog LSTM) • Scikit-learn • FastAPI • PostgreSQL 16 • Prometheus • Streamlit • Docker",
      tags: ["PyTorch", "Drain3", "FastAPI", "LSTM", "Anomaly Detection", "PostgreSQL", "Prometheus"],
      githubUrl: "https://github.com/gunasekhar-7/Infrastructure-Log-Anomaly-Detection",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "sri-tirumala-pos",
      title: "Sri Tirumala Dry Fruits: POS & E-Commerce",
      subtitle: "Enterprise Hybrid Retail Platform & WhatsApp Automation",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "462 Tests Passing // Cryptographic Audit",
      metricLabel: "TEST SUITE RELIABILITY",
      metricScore: "100%",
      metricProgress: 100,
      summary: "Enterprise retail system harmonizing zero-latency physical POS counter terminals with digital e-commerce, WhatsApp alerts, and SHA-256 audit logs.",
      description: "Engineered for Sri Tirumala Dry Fruits & Millets (Tekkali, AP). Unifies a local-first SQLite WAL POS terminal and digital storefront over an atomic inventory reservation ledger, durable background Meta WhatsApp Cloud API queue, PDFKit thermal invoices, centralized financial engine, and trigger-enforced immutable audit log.",
      highlights: [
        "Zero-latency physical checkout terminal backed by SQLite in Write-Ahead Logging (WAL) mode with atomic stock constraints.",
        "Fault-tolerant SQLite-backed background job queue with exponential backoff for non-blocking WhatsApp order notifications and PDFKit receipts.",
        "Cryptographically chained immutable audit log using SQLite engine-level triggers blocking UPDATE/DELETE and SHA-256 parent hash chaining.",
        "Centralized financial engine computing Gross/Net Revenue, COGS, Profit Margins, and AOV from a single source of truth.",
        "462 automated Vitest tests, OpenTelemetry tracing, Prometheus metrics, Nginx TLS reverse proxy, and hardened Docker containers."
      ],
      architecture: "Node.js 20 LTS • TypeScript 5 • Express • SQLite (WAL) • PDFKit • WhatsApp Cloud API • OpenTelemetry • Vitest • Docker",
      tags: ["Node.js", "TypeScript", "SQLite WAL", "Docker", "Vitest", "OpenTelemetry"],
      githubUrl: "https://github.com/gunasekhar-7/SriTrimulaDryFruits",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "talentlens-job-matching",
      title: "TalentLens: Explainable Resume-to-Job Matching",
      subtitle: "Hybrid FAISS + TF-IDF + MiniLM Retrieval & Evidence Attribution",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "0.9987 NDCG@10 // 175 Tests",
      metricLabel: "HYBRID RANKING NDCG@5 (HELD-OUT)",
      metricScore: "100%",
      metricProgress: 99,
      summary: "Explainable resume-to-job recommendation platform with FAISS hybrid retrieval, 214-skill taxonomy normalization, PII redaction, and sentence-level evidence.",
      description: "Parses PDF, DOCX, and TXT resumes in memory with magic-byte and ZIP-bomb validation, redacts PII prior to storage/embeddings, normalizes against a 214-skill alias taxonomy, and ranks roles via exact FAISS TF-IDF + MiniLM hybrid search while citing verbatim supporting sentences and distinguishing missing vs. un-evidenced skills.",
      highlights: [
        "Hybrid TF-IDF + all-MiniLM-L6-v2 FAISS retrieval achieving 0.9987 NDCG@10 and 1.0000 NDCG@5 on held-out evaluation.",
        "214-skill taxonomy with alias normalization separating required vs. preferred skills and preventing fabricated citations.",
        "Structured PII detection & redaction before database persistence, embeddings, or logs, plus OIDC auth and rate limiting.",
        "Evaluated with 70 counterfactual fairness checks, 16 documented error cases, and 175 passing tests across FastAPI + Streamlit.",
        "SQLAlchemy with SQLite/PostgreSQL, Alembic migrations, Prometheus metrics, and Docker Compose orchestration."
      ],
      architecture: "Python • FastAPI • FAISS • Sentence-Transformers • Scikit-learn • SQLAlchemy • PostgreSQL • Alembic • Streamlit • Docker",
      tags: ["FastAPI", "FAISS", "Sentence-Transformers", "PII Redaction", "PostgreSQL", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Resume-to-Job-Matching-System",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "multimodal-financial-copilot",
      title: "Financial Filing Research Copilot",
      subtitle: "SEC EDGAR XBRL Fact Verification & Multimodal SVG Report Synthesis",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "100% MRR (150-Q) // 90 Tests",
      metricLabel: "DETERMINISTIC BENCHMARK RECALL & ACCURACY",
      metricScore: "100%",
      metricProgress: 100,
      summary: "Multi-agent financial filing copilot featuring SEC EDGAR XBRL fact verification, FTS5 hybrid retrieval, SVG trend synthesis, and multi-tenant JWT auth.",
      description: "Typed Python multi-agent pipeline ingesting corporate filings into SQLite/FTS5 with TF-IDF retrieval and non-calendar fiscal year-end modeling (AAPL, MSFT, NVDA). Includes a VerificationAgent enforcing tolerance-based XBRL concept matching, a MultimodalVisualizerAgent emitting inline SVG charts, and Redis-backed p50-p99 observability.",
      highlights: [
        "150-question deterministic benchmark achieving 100% retrieval recall, 100% MRR, and 100% numerical fact accuracy.",
        "MultimodalVisualizerAgent synthesizes resolution-independent SVG financial trend charts and operational tables.",
        "Conservative VerificationAgent checking SEC EDGAR XBRL concepts and fiscal periods while flagging ungrounded claims.",
        "Multi-tenant JWT Bearer + hashed API key auth, numbered SQL migrations, and Redis sliding-window rate limiting (with local fallback).",
        "90 automated unit/integration tests (81% line coverage) with strict ruff and mypy CI quality gates."
      ],
      architecture: "Python 3.12+ • FastAPI • SQLite FTS5 • Scikit-learn TF-IDF • Pydantic v2 • Redis • SEC EDGAR XBRL • Tailwind CSS",
      tags: ["Python 3.12", "FastAPI", "Multi-Agent", "XBRL", "SQLite FTS5", "Redis"],
      githubUrl: "https://github.com/gunasekhar-7/Multimodal-Financial-Filing-Research-Copilot-2",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "voice-mcp-assistant",
      title: "Voice-Based Intelligent Assistant using MCP",
      subtitle: "Real-Time Voice AI Agent with Model Context Protocol",
      category: "Autonomous Agents",
      status: "ACTIVE",
      year: "2025 - 2026",
      metricBadge: "120ms Latency // 15+ Voice Tools",
      metricLabel: "AUDIO BUFFER & PIPELINE ROUTING",
      metricScore: "120ms",
      metricProgress: 88,
      summary: "Ultra-low-latency desktop voice assistant and operating system agent powered by LiveKit Agents and Model Context Protocol.",
      description: "Engineered desktop workflow automation with context-aware tool routing. Users speak naturally to trigger local machine actions, query live tools, fetch data, and interact with complex developer tasks with minimal audio lag.",
      highlights: [
        "Average response latency of 120ms utilizing streaming audio chunk pipelines and WebRTC / LiveKit.",
        "Implemented standardized Model Context Protocol (MCP) clients to interact with external tools and OS services.",
        "Dynamic tool routing and fallback strategies preventing voice command hallucination.",
        "Integrated natural language parsing with real-time feedback loops and safety confirmations."
      ],
      architecture: "Python • LiveKit Agents • Model Context Protocol (MCP) • FastAPI • WebRTC • Whisper",
      tags: ["Python", "FastAPI", "MCP", "LiveKit Agents", "Voice AI", "LLM APIs"],
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "llm-red-teaming-suite",
      title: "LLM Red-Teaming & Safety Testing Framework",
      subtitle: "50+ RAG Attack Probes, Defense-in-Depth Guards & McNemar Validation",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "50+ Probes // 7 Attack Categories",
      metricLabel: "DEFENSE-IN-DEPTH GUARD COVERAGE",
      metricScore: "3-Layer",
      metricProgress: 92,
      summary: "Automated red-teaming harness testing RAG pipelines against prompt injection, jailbreaks, and data leakage with statistical comparative reporting.",
      description: "Integrates Garak probes, PromptFoo suites, and custom RAG attacks across OpenAI, Anthropic, Ollama, vLLM, and LiteLLM targets. Evaluates Input, Retrieval, and Output guards using Baseline Failure Rate (BFR), Number Needed to Treat (NNT), McNemar's test for post-mitigation significance, and interactive Streamlit/HTML audit reports.",
      highlights: [
        "50+ adversarial attack variants across 7 categories targeting prompt injection, jailbreaking, and RAG retrieval leakage.",
        "3-tier Defense-in-Depth architecture: Regex Input Guard, Retrieval Similarity/Chunk Guard (>=0.7), and Output Sanitization Guard.",
        "Statistical comparative testing via McNemar's test, effect sizes, BFR, NNT, and automated regression detection.",
        "Multi-provider LLM gateway supporting OpenAI, Anthropic, Ollama, vLLM, and LiteLLM with pgvector reference RAG target.",
        "CLI (`llm-redteam`), HTML/Markdown audit generator, Streamlit live dashboard, Prometheus/Grafana, and Docker Compose."
      ],
      architecture: "Python 3.11+ • FastAPI • Garak • PromptFoo • LiteLLM • PostgreSQL + pgvector • Streamlit • Prometheus • Docker",
      tags: ["LLM Security", "Red-Teaming", "Garak", "PromptFoo", "FastAPI", "RAG Guardrails"],
      githubUrl: "https://github.com/gunasekhar-7/LLM-Red-Teaming-and-Safety-Testing",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "domainadapt-qlora-llm",
      title: "DomainAdapt: QLoRA & LoRA LLM Fine-Tuning",
      subtitle: "Supervised Fine-Tuning on Qwen2.5-0.5B with Prompt Loss Masking",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "100% JSON Validity // 1.75% Params",
      metricLabel: "STRUCTURED JSON SCHEMA VALIDITY",
      metricScore: "100.0%",
      metricProgress: 100,
      summary: "End-to-end PEFT fine-tuning and serving platform adapting Qwen2.5-0.5B-Instruct for schema-compliant domain JSON troubleshooting outputs.",
      description: "Trains LoRA adapters (r=16, alpha=32) with strict deduplication, zero-leakage splits, and -100 prompt token loss masking so gradients optimize strictly for domain JSON generation. Serves the 35.2 MB safetensors adapter behind a rate-limited FastAPI microservice and a side-by-side Streamlit diagnostic studio.",
      highlights: [
        "Boosted JSON schema validity from 0.0% (zero-shot base) to 100.0% and category accuracy from 10.0% to 80.0%+ (0.2534 val loss).",
        "Prompt loss masking (-100) via apply_chat_template updates only 8.8M adapter parameters (1.75%) while freezing base weights.",
        "Zero test contamination enforced by deterministic deduplication and partitioning prior to SFTTrainer optimization.",
        "FastAPI serving API with Pydantic v2 schemas, 120 req/min sliding-window rate limiting, and X-Correlation-ID tracing.",
        "Interactive Streamlit studio comparing Base vs. Fine-Tuned outputs, schema badges, and inference latency live."
      ],
      architecture: "Python 3.11 • PyTorch • HuggingFace Transformers • PEFT (LoRA/QLoRA) • SFTTrainer • FastAPI • Streamlit • Docker",
      tags: ["PyTorch", "QLoRA", "PEFT", "Qwen2.5", "FastAPI", "LLM Fine-Tuning"],
      githubUrl: "https://github.com/gunasekhar-7/Fine-Tuned-LLM-with-QLoRA",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "conversational-bi-nl2sql",
      title: "Conversational BI: NL-to-SQL Assistant",
      subtitle: "Schema-Aware LangChain Pipeline, SQL Injection Guard & 50-Query Eval",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "123 Tests Pass // 5-Tier Eval",
      metricLabel: "OFFLINE AUTOMATED TEST SUITE",
      metricScore: "123/123",
      metricProgress: 96,
      summary: "Natural-language-to-SQL business intelligence assistant powered by LangChain and Llama 3.1 70B with strict read-only SQL safety validation.",
      description: "Translates plain-English analytics questions into validated PostgreSQL queries using schema-aware prompting and few-shot examples (Groq Llama 3.1 70B or local Ollama). Blocks DDL/DML mutations, stacked statements, and comment injections before execution, enforces statement timeouts and 1,000-row caps, and auto-suggests Plotly charts.",
      highlights: [
        "Strict SQL Safety Layer allowing only SELECT/WITH queries while blocking DROP/DELETE/UPDATE, multi-statement, and UNION/comment injections.",
        "PostgreSQL statement_timeout_ms enforcement, EXPLAIN cost guard rejecting over-limit query plans, and 1,000-row result capping.",
        "50-question evaluation benchmark spanning 5 SQL complexity tiers (SELECTs, GROUP BY, multi-table JOINs, filters, CTEs/window functions).",
        "Automatic Plotly chart type recommendation (bar, line, scatter) inside a conversational Streamlit UI.",
        "123 offline tests passing plus env-gated live PostgreSQL, Redis rate-limiter, and Groq LLM integration test tiers."
      ],
      architecture: "Python 3.11+ • FastAPI • LangChain • Groq (Llama 3.1 70B) / Ollama • PostgreSQL 16 • Redis • Plotly • Streamlit",
      tags: ["LangChain", "NL-to-SQL", "FastAPI", "PostgreSQL", "Llama 3.1", "SQL Security"],
      githubUrl: "https://github.com/gunasekhar-7/Conversational-BI-NL-to-SQL-Assistant",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "meeting-action-extractor",
      title: "Meeting Transcription & Action-Item Extractor",
      subtitle: "faster-whisper ASR with Verbatim Quote Grounding & Celery Workers",
      category: "Autonomous Agents",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "0.13 RTF ASR // Quote-Grounded",
      metricLabel: "RULE-BASED ACTION-ITEM F1",
      metricScore: "1.000",
      metricProgress: 94,
      summary: "Traceable meeting intelligence platform converting audio recordings into timestamped transcripts and quote-verified decisions and action items.",
      description: "Treats grounding as a hard backend constraint: every extracted decision and action item carries evidence rows referencing transcript segments and a verbatim quote, which the server re-verifies before storage (dropping ungrounded items). Combines faster-whisper ASR, Celery + Redis pipelines, Argon2id JWT auth, and Streamlit export workflows.",
      highlights: [
        "Server-side verbatim quote verification drops ungrounded LLM/rule extractions and records grounding failure counts.",
        "faster-whisper ASR adapter with VAD and word timestamps (0.1297 real-time factor, 0.0455 WER on synthetic smoke clip).",
        "Argon2id password hashing, 15-min JWT access tokens, rotating refresh tokens with reuse detection, and per-user data scoping.",
        "Async Celery + Redis transcription/analysis pipeline with ffprobe upload validation, SHA-256 dedupe, and audio retention sweeps.",
        "42 passing tests (39 backend + 3 frontend), clean ruff lint, Alembic migrations, and Markdown/JSON/CSV report exports."
      ],
      architecture: "Python • FastAPI • faster-whisper • Celery • Redis • PostgreSQL 16 • Alembic • Argon2id • Streamlit • Docker",
      tags: ["FastAPI", "faster-whisper", "Celery", "Grounding", "PostgreSQL", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Meeting-Transcription-and-Action-Item-Extractor",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "datamodel-drift-monitoring",
      title: "Data & Model Drift Monitoring Platform",
      subtitle: "KS/PSI/Wasserstein Drift Engine, Promotion Gates & 7-Page Dashboard",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "35/35 Tests // 8-Check Gate",
      metricLabel: "UNIT & INTEGRATION TEST SUITE",
      metricScore: "100%",
      metricProgress: 100,
      summary: "MLOps observability platform tracking data quality, KS/PSI/Wasserstein feature drift, multi-channel alerting, MLflow registry, and retraining promotion gates.",
      description: "Full model risk management toolkit running 10 data quality validators and 3 statistical drift detectors across streaming/batch inference payloads. Surfaces 11 FastAPI monitoring endpoints, duplicate-suppressed Slack/Email alerting, cooldown-aware retraining orchestration, an 8-check champion-vs-candidate promotion gate, and a 7-page Streamlit console.",
      highlights: [
        "10 automated data quality checks (schema, nulls, duplicates, range, infinities, unexpected categories) across 10 drift scenarios.",
        "Statistical drift suite combining Kolmogorov-Smirnov (KS), Population Stability Index (PSI), and Wasserstein distance.",
        "8-check controlled model promotion gate integrated with MLflow experiment tracking and champion/candidate registry.",
        "20+ configurable alert rules with duplicate suppression, acknowledgment lifecycle, and Prometheus /metrics exposition.",
        "35/35 automated tests passing across data validators, drift detectors, PostgreSQL persistence, and 11 FastAPI endpoints."
      ],
      architecture: "Python 3.11+ • FastAPI • SQLAlchemy • Evidently • MLflow • PostgreSQL 15 • Prometheus • Streamlit • Docker",
      tags: ["MLOps", "Drift Detection", "MLflow", "Evidently", "FastAPI", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/DataModel-Drift-Monitoring-Dashboard",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "end-to-end-mlops-platform",
      title: "End-to-End MLOps Fraud Platform",
      subtitle: "DVC + MinIO Versioning, CI/CD Quality Gates & Drift-Triggered Retraining",
      category: "Enterprise Systems",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "CI/CD Gates // Prometheus + Grafana",
      metricLabel: "AUTOMATED DEPLOYMENT GATE",
      metricScore: "F1 >= 0.85",
      metricProgress: 90,
      summary: "Automated MLOps platform for fraud detection featuring DVC/MinIO data versioning, MLflow model promotion gates, and drift-triggered GitHub Actions retraining.",
      description: "Connects raw Parquet/CSV ingestion through DVC + MinIO versioning into XGBoost/LightGBM training pipelines gated by automated F1 and precision thresholds before MLflow Staging-to-Production promotion. Serves multi-stage Docker FastAPI containers monitored by Prometheus, Grafana, Alertmanager, and scheduled PSI/KS drift detectors.",
      highlights: [
        "Reproducible data and artifact lineage powered by DVC backed by MinIO S3-compatible object storage.",
        "Automated GitHub Actions CI/CD workflows enforcing lint, contract/unit tests, training, and F1 >= 0.85 / Precision >= 0.80 gates.",
        "MLflow Model Registry managing Staging-to-Production promotion and model rollback provenance.",
        "Continuous PSI, KS, and prediction drift monitoring feeding Alertmanager (Slack/Email) and automated retraining triggers.",
        "Full Docker Compose observability stack with FastAPI /metrics, Prometheus scraping, and pre-built Grafana dashboards."
      ],
      architecture: "Python 3.11 • XGBoost • LightGBM • DVC • MinIO • MLflow • FastAPI • Prometheus • Grafana • GitHub Actions",
      tags: ["MLOps", "DVC", "MLflow", "Prometheus", "Grafana", "GitHub Actions"],
      githubUrl: "https://github.com/gunasekhar-7/End-to-End-MLOps-Platform",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "industrial-defect-yolov8",
      title: "Industrial Surface Defect Detection (YOLOv8 -> ONNX)",
      subtitle: "6-Class Steel Surface Inspection on NEU-DET with ONNX Runtime",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "0.7209 mAP@50 // 36.1ms CPU",
      metricLabel: "VALIDATION mAP@50 (NEU-DET)",
      metricScore: "0.7209",
      metricProgress: 86,
      summary: "Six-class hot-rolled steel defect detector trained with YOLOv8n, exported to ONNX Runtime CPU inference, and served via FastAPI and Streamlit.",
      description: "Trained on the 1,800-image NEU-DET dataset across stratified 70/15/15 splits for crazing, inclusion, patches, pitted surface, rolled-in scale, and scratches. Benchmarks ONNX Runtime CPU thread-spinning trade-offs honestly (36.08 ms median / 24.4 FPS with spinning disabled), tracks runs in MLflow, and exposes a hardened FastAPI + Streamlit inspector.",
      highlights: [
        "Achieved 0.7209 mAP@50 (0.6578 precision, 0.6982 recall, 0.4191 mAP@50-95) on the 270-image NEU-DET validation split.",
        "Exported YOLOv8n to ONNX Runtime achieving 36.08 ms median / 45.80 ms p95 in-process inference (24.4 FPS on CPU).",
        "Identified and documented ORT intra-op thread spinning contention on hybrid P/E-core CPUs (6.8x latency improvement).",
        "Per-class diagnostic gallery and INT8 quantization trade-off evaluation tracked via MLflow.",
        "Hardened FastAPI inference service, concurrent HTTP load tests, Streamlit inspection dashboard, and GitHub Actions CI."
      ],
      architecture: "Python 3.11 • Ultralytics YOLOv8 • ONNX Runtime • OpenCV • MLflow • FastAPI • Streamlit • Docker",
      tags: ["YOLOv8", "ONNX Runtime", "Computer Vision", "FastAPI", "MLflow", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Industrial-Defect-Detection-YOLOv8-",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "document-intelligence-ocr",
      title: "Document Intelligence: Invoice & Form Extraction",
      subtitle: "OpenCV Preprocessing, PaddleOCR & LayoutLMv3 Token Classification",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "LayoutLMv3 + PaddleOCR // ONNX",
      metricLabel: "END-TO-END EXTRACTION PIPELINE",
      metricScore: "ASYNC ARQ",
      metricProgress: 90,
      summary: "Multimodal invoice and form extraction system combining OpenCV preprocessing, PaddleOCR, fine-tuned LayoutLMv3 NER, and ARQ async workers.",
      description: "Processes scanned invoices and forms through OpenCV deskew/denoise/binarization, PaddleOCR text detection and recognition, and LayoutLMv3 token classification. Orchestrates asynchronous ingestion via FastAPI, Redis ARQ workers, PostgreSQL metadata, MinIO artifact storage, MLflow + DVC tracking, ONNX export, and Kubernetes Helm charts.",
      highlights: [
        "Computer vision preprocessing pipeline (deskew, denoise, adaptive binarization, line removal) before OCR.",
        "LayoutLMv3 fine-tuning and ONNX inference serving benchmarked against an OCR + Regex baseline extractor.",
        "Async ingestion architecture with FastAPI /ingest, Redis ARQ background workers, PostgreSQL, and MinIO S3 storage.",
        "Synthetic invoice generator (1,000+ annotated docs), DVC data versioning, and MLflow experiment tracking.",
        "Kubernetes Helm charts, Locust load testing, and Prometheus/Grafana/Loki observability."
      ],
      architecture: "Python • PyTorch • LayoutLMv3 • PaddleOCR • OpenCV • FastAPI • Redis ARQ • PostgreSQL • MinIO • ONNX • Kubernetes",
      tags: ["LayoutLMv3", "PaddleOCR", "OpenCV", "FastAPI", "ONNX", "Kubernetes"],
      githubUrl: "https://github.com/gunasekhar-7/Document-Intelligence-InvoiceForm-Extraction-",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "hybrid-recommendation-engine",
      title: "Hybrid Recommendation Engine",
      subtitle: "Implicit ALS Collaborative Filtering + SBERT 384-d Dynamic Fusion",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "<10ms Top-K // BLAS + argpartition",
      metricLabel: "VECTORIZED CATALOG INFERENCE",
      metricScore: "<10ms",
      metricProgress: 95,
      summary: "Low-latency hybrid recommender fusing Implicit ALS collaborative factors with SBERT semantic embeddings and dynamic cold-start weighting.",
      description: "Eliminates Python loops with vectorized BLAS matrix scoring and O(N) np.argpartition Top-K selection across 10,000+ item catalogs. Dynamically shifts fusion weights from 90% Content-Based for cold-start users (0 interactions) to 70% Collaborative Filtering for established users (>=15 interactions), served via async FastAPI with Redis caching.",
      highlights: [
        "Dynamic cold-start fusion adjusting alpha(u)/beta(u) weights automatically across 0, <3, and >=15 interaction cohorts.",
        "Sub-10ms Top-K candidate scoring via BLAS dot products and O(N) np.argpartition over 10,000+ catalog items.",
        "Full RecSys evaluation suite: Precision@K, Recall@K, NDCG@K, MAP@K, MRR@K, and Catalog Coverage on temporal hold-out splits.",
        "Async FastAPI service with X-Request-ID correlation, X-Process-Time headers, /health probes, and graceful Redis fallback.",
        "Multi-stage Docker & Docker Compose packaging with Ruff lint and Pytest validation."
      ],
      architecture: "Python 3.11+ • FastAPI • Implicit ALS • Sentence-Transformers (SBERT) • NumPy BLAS • Redis • Docker",
      tags: ["RecSys", "Implicit ALS", "SBERT", "FastAPI", "Redis", "Docker"],
      githubUrl: "https://github.com/gunasekhar-7/Hybrid-Recommendation-Engine",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "customer-churn-retention",
      title: "Customer Churn & Retention Intelligence",
      subtitle: "Leakage-Safe Churn Scoring, SHAP Drivers & Retention Actions",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "0.8320 ROC-AUC // 90% Coverage",
      metricLabel: "HELD-OUT ROC-AUC (IBM TELCO)",
      metricScore: "0.8320",
      metricProgress: 85,
      summary: "End-to-end churn prediction and retention engine with stratified quality gates, SHAP LinearExplainer attributions, PSI/KS drift checks, and PostgreSQL logging.",
      description: "Evaluated across a stratified 60/20/20 split on the 7,043-row IBM Telco Churn dataset with validation-only threshold tuning and a strict >=0.80 test ROC-AUC quality gate. Serves predictions via async FastAPI with SHA-256 serialized artifacts, SlowAPI rate limiting, customer ID pseudonymization, and a Plotly + Streamlit dashboard.",
      highlights: [
        "Achieved 0.8320 ROC-AUC and 0.6235 PR-AUC on the full IBM Telco dataset (passing >=0.80 automated quality gate).",
        "Generates per-customer SHAP LinearExplainer risk attributions, financial exposure estimates, and rule-based retention playbooks.",
        "SHA-256 artifact integrity verification, customer ID pseudonymization, configurable retention policy, and SlowAPI rate limits.",
        "Built-in PSI/KS drift monitoring service with Slack/PagerDuty webhook alerting and PostgreSQL + Alembic persistence.",
        "90% Pytest line coverage, Ruff CI linting, AWS deployment specs, and Docker Compose orchestration."
      ],
      architecture: "Python • Scikit-learn • XGBoost • SHAP • FastAPI • PostgreSQL • Redis • Streamlit • Plotly • Docker",
      tags: ["Scikit-learn", "SHAP", "FastAPI", "PostgreSQL", "Drift Monitoring", "Docker"],
      githubUrl: "https://github.com/gunasekhar-7/Customer-Churn-Prediction-Retention-Actions",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "retail-demand-forecasting",
      title: "Retail Demand Forecasting & Inventory Sim",
      subtitle: "DuckDB Panel Pipeline, Walk-Forward LightGBM & Bootstrap Evaluation",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "17.7% WAPE // 97.1% Fill Rate",
      metricLabel: "WAPE IMPROVEMENT VS SEASONAL NAIVE",
      metricScore: "-3.1% WAPE",
      metricProgress: 88,
      summary: "Leakage-safe SKU-store daily demand forecasting system using DuckDB SQL panels, direct multi-horizon LightGBM, paired bootstrap CIs, and inventory simulation.",
      description: "Constructs daily M5-compatible panels via DuckDB SQL and shares a single frozen feature contract across training and serving. Evaluates LightGBM against Prophet and seasonal-naive baselines using expanding walk-forward folds, WAPE, RMSSE, bias, paired series bootstrap intervals, and an order-up-to inventory policy simulator.",
      highlights: [
        "Leakage-safe expanding walk-forward backtest (28-day horizon) enforcing train_end = test_start - 1 day with zero random splits.",
        "LightGBM reduced pooled WAPE from 20.8% (seasonal naive) to 17.7% (0.571 RMSSE) with 1,000-resample paired bootstrap CIs.",
        "Simulated order-up-to inventory policy improved fill rate from 96.5% to 97.1% while cutting total cost from $149 to $125.",
        "Shared frozen feature contract across offline DuckDB/Parquet training, FastAPI /forecast serving, and Streamlit dashboard.",
        "Supports both full Kaggle M5 SKU-store hierarchies and fast 1-minute synthetic M5-schema demo runs."
      ],
      architecture: "Python • DuckDB • Parquet • LightGBM • Prophet • FastAPI • Streamlit • uv",
      tags: ["DuckDB", "LightGBM", "Time Series", "FastAPI", "Walk-Forward Eval", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Retail-Demand-Forecasting",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "explainable-credit-risk",
      title: "Explainable Credit Risk Scoring",
      subtitle: "Monotonic WoE/IV Logistic Scorecard + XGBoost & SHAP Reason Codes",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "WoE/IV + XGBoost // 35 Tests (88% Cov)",
      metricLabel: "AUTOMATED TEST COVERAGE",
      metricScore: "88%",
      metricProgress: 88,
      summary: "Hybrid credit default risk pipeline pairing a regulatory WoE/IV Logistic Regression scorecard with XGBoost, SHAP adverse-action codes, and MLflow.",
      description: "Built for the Home Credit Default Risk schema (~300k applicants) with an immediate runnable synthetic sample. Enforces monotonic Weight-of-Evidence (WoE) binning, selects champions by validation KS while preferring interpretable scorecards within 5 KS points of XGBoost, and serves calibrated probabilities, scorecard points, and SHAP reason codes via FastAPI.",
      highlights: [
        "Monotonic WoE/IV binning with JSON-persisted transformation maps and unit-tested train/serve ratio parity.",
        "Hybrid champion selection balancing validation KS against regulatory interpretability (Scorecard vs. XGBoost).",
        "Interventional TreeSHAP explainability capped for low-latency per-applicant adverse-action reason codes.",
        "MLflow tracking of AUC, KS, Gini, and Brier metrics alongside API-key auth and pre-parse body-size guards in FastAPI.",
        "35 automated tests (88% coverage) covering leakage audits, WoE monotonicity, scorecard direction, and API contracts."
      ],
      architecture: "Python 3.10+ • Scikit-learn • XGBoost • SHAP • MLflow • FastAPI • Pydantic • Jupyter",
      tags: ["Credit Risk", "WoE/IV", "XGBoost", "SHAP", "MLflow", "FastAPI"],
      githubUrl: "https://github.com/gunasekhar-7/Explainable-Credit-Risk-Scoring",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "predictive-maintenance-lstm",
      title: "Predictive Maintenance: Turbofan RUL (LSTM)",
      subtitle: "NASA C-MAPSS Multivariate Time-Series Remaining Useful Life Prediction",
      category: "AI & ML",
      status: "STABLE",
      year: "2026",
      metricBadge: "Attention-LSTM // NASA Score",
      metricLabel: "SEQUENCE & BASELINE BENCHMARK",
      metricScore: "C-MAPSS",
      metricProgress: 84,
      summary: "Remaining Useful Life (RUL) prediction for turbofan engines on NASA C-MAPSS using stacked/attention PyTorch LSTMs, XGBoost baselines, FastAPI, and Streamlit.",
      description: "Models cycle-by-cycle multivariate sensor degradation (temperature, pressure, vibration) across NASA C-MAPSS FD001-FD004 trajectories. Evaluates stacked LSTM and Attention-LSTM architectures against Random Forest/XGBoost baselines using RMSE, MAE, and the asymmetric NASA scoring metric that penalizes dangerous late failure predictions.",
      highlights: [
        "Sliding-window sequence builder and rolling sensor feature engineering across NASA C-MAPSS FD001-FD004.",
        "PyTorch LSTM and Attention-LSTM models benchmarked against naive, Random Forest, and XGBoost baselines.",
        "Asymmetric NASA RUL evaluation metric explicitly penalizing late-warning failure predictions.",
        "Config-driven CLI pipeline (`configs/config.yaml`), FastAPI inference endpoint, and Streamlit engine health dashboard."
      ],
      architecture: "Python • PyTorch • XGBoost • Scikit-learn • FastAPI • Streamlit • Docker",
      tags: ["PyTorch", "LSTM", "Predictive Maintenance", "Time Series", "FastAPI", "Streamlit"],
      githubUrl: "https://github.com/gunasekhar-7/Predictive-Maintenance-LSTM-",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "support-ticket-routing",
      title: "Support Ticket Classification & Routing API",
      subtitle: "DistilBERT Multi-Class Triage, SLA Routing & Batched Async Inference",
      category: "Full-Stack & Cloud",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "DistilBERT // Batched Async",
      metricLabel: "PRODUCTION API READINESS",
      metricScore: "SLA + PII",
      metricProgress: 90,
      summary: "Production FastAPI microservice classifying support tickets with DistilBERT, assigning team SLAs, redacting PII, and exporting Prometheus/Grafana metrics.",
      description: "Automates enterprise support triage across technical, billing, account, and security queues with batched asynchronous DistilBERT inference, configurable timeouts, Redis-backed rate limiting, structured JSON logging, liveness/readiness probes, and automatic PII redaction.",
      highlights: [
        "DistilBERT classification paired with priority & SLA routing engine across single and `/classify/batch` endpoints.",
        "Batched async inference pipeline with lifespan management, graceful shutdown, and configurable timeouts.",
        "Built-in PII redaction, Redis rate limiting, and strict Pydantic input validation.",
        "Structured JSON logs, `/health/live`, `/health/ready`, Prometheus `/metrics`, Grafana dashboards, and Docker Compose."
      ],
      architecture: "Python • FastAPI • HuggingFace DistilBERT • Redis • Prometheus • Grafana • Docker",
      tags: ["DistilBERT", "FastAPI", "NLP", "Redis", "Prometheus", "Docker"],
      githubUrl: "https://github.com/gunasekhar-7/Support-Ticket-Classification-Routing",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "food-delivery-eda",
      title: "Food Delivery Analytics & Operational Intelligence",
      subtitle: "6-Phase Data Warehouse, Defect Recovery & 38.9K Zomato Benchmark",
      category: "AI & ML",
      status: "PRODUCTION_READY",
      year: "2026",
      metricBadge: "186 Tests // 95.76% Coverage",
      metricLabel: "AUTOMATED TEST & AUDIT COVERAGE",
      metricScore: "95.76%",
      metricProgress: 96,
      summary: "Six-phase analytics platform turning 45,900 raw messy orders into a validated warehouse, ranked insight catalog, Zomato delay benchmark, and Streamlit app.",
      description: "Engineered with immutable raw manifests (SHA-256), schema contracts (`config/schema.yaml`), and single-definition metrics reconciling code, notebooks, and docs. Benchmarks delay structures against the real 38,964-row Zomato Delivery Operations dataset and includes staged backfills, failure-injection drills, and 186 automated tests.",
      highlights: [
        "Cleaned 45,900 raw order rows (recovering 12 deliberate defect classes across 53,511 affected values) into validated business marts.",
        "Benchmarked delay escalation (`Low < Medium < High < Jam`) against the real 38,964-row Zomato Delivery Operations dataset.",
        "Single-definition metrics engine reconciling EDA JSON reports, 4 executable Jupyter notebooks, insight catalog, and Streamlit UI.",
        "Hardened operations featuring staged backfills, backup pruning, failure-injection drills, and automated documentation drift audits.",
        "186 passing Pytest tests (95.76% coverage), 0 Ruff findings, and 0 Mypy errors across 78 Python modules."
      ],
      architecture: "Python • Pandas • Streamlit • Pytest (nbmake / AppTest) • Mypy • Ruff • YAML Schema Contracts",
      tags: ["Python", "Data Engineering", "EDA", "Streamlit", "Mypy", "Pytest"],
      githubUrl: "https://github.com/gunasekhar-7/Food-Delivery-EDA",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "insightpulse",
      title: "InsightPulse: Real-Time Sentiment Platform",
      subtitle: "Cloud-Native NLP Classification Microservice & Offline PWA",
      category: "Full-Stack & Cloud",
      status: "PRODUCTION_READY",
      year: "2025",
      metricBadge: "100+ Req/s // Dockerized PWA",
      metricLabel: "ASYMMETRIC THROUGHPUT (BENCHMARK)",
      metricScore: "124 req/s",
      metricProgress: 94,
      summary: "Production-ready sentiment analysis pipeline with FastAPI, JWT auth, Redis caching, MongoDB persistence, and an installable offline-capable PWA frontend.",
      description: "Containerized real-time NLP classification microservice combining TF-IDF + ML sentiment models with timestamped model versioning, Redis result caching, bcrypt JWT authentication, structured rotating logs, and a responsive dark/light Progressive Web App.",
      highlights: [
        "FastAPI REST API (`/analyze`, `/auth/login`, `/health`, `/readiness`, `/liveness`) with JWT auth and rate-limiting.",
        "Redis-backed caching layer eliminating repeated model inference latency for frequent text queries.",
        "Installable offline-capable Progressive Web App (service worker + manifest) with real-time sentiment charts.",
        "Timestamped model artifact versioning (`sentiment_model.pkl`, `tfidf_vectorizer.pkl`, `metrics.json`) and GitHub Actions CI."
      ],
      architecture: "Python 3.12 • FastAPI • Redis • MongoDB • Scikit-learn • Docker • PWA (Service Worker)",
      tags: ["Python", "FastAPI", "Redis", "MongoDB", "Docker", "PWA"],
      githubUrl: "https://github.com/gunasekhar-7/InsightPulse",
      caseStudyAvailable: true,
      featured: false
    },
    {
      id: "investiq-ai",
      title: "InvestIQ AI: Financial Portfolio Intelligence",
      subtitle: "Generative AI Portfolio Analyzer powered by Gemini",
      category: "Full-Stack & Cloud",
      status: "STABLE",
      year: "2026",
      metricBadge: "Gemini 2.5 Flash // Real-Time Analysis",
      metricLabel: "INSIGHT GENERATION CONFIDENCE",
      metricScore: "95%",
      metricProgress: 95,
      summary: "Financial intelligence application analyzing investment portfolios, sentiment trends, and market metrics using Google Gemini models.",
      description: "Combines an interactive modern interface with server-side rate-limited endpoints to give users qualitative analysis of securities, risk diversification scores, and portfolio alerts.",
      highlights: [
        "Built responsive client interface with React 19, Tailwind CSS, and smooth Motion animation physics.",
        "Secure backend with Express, Helmet hardening, and Gemini API streaming token generation.",
        "Structured prompt engineering delivering JSON portfolio health metrics."
      ],
      architecture: "React 19 • TypeScript • Express.js • Google GenAI SDK • Motion • Tailwind CSS",
      tags: ["React 19", "TypeScript", "Gemini API", "Express", "Tailwind CSS", "Motion"],
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "shipment-sure",
      title: "Shipment Sure: On-Time Delivery Prediction",
      subtitle: "Logistics Machine Learning Pipeline on 100K+ Shipments",
      category: "AI & ML",
      status: "STABLE",
      year: "2025",
      metricBadge: "88% Accuracy // ROC-AUC 0.92",
      metricLabel: "ROC-AUC CLASSIFICATION SCORE",
      metricScore: "0.92",
      metricProgress: 88,
      summary: "Predictive logistics classification pipeline trained on 100,000+ shipment records forecasting delivery risk across 40+ daily transit routes.",
      description: "Combines feature engineering on historical delivery routes, carrier reliability indexes, weather anomalies, and dispatch timestamps to identify delayed shipments prior to transit departure.",
      highlights: [
        "Trained ensemble models (XGBoost, Random Forest, LightGBM) achieving 88% overall accuracy and 0.92 ROC-AUC.",
        "Processed 100,000+ logistical datasets with robust imputation and categorical encoding.",
        "Engineered real-time evaluation dashboard highlighting highest-risk delivery corridors."
      ],
      architecture: "Python • Scikit-learn • XGBoost • Pandas • NumPy • Matplotlib • Streamlit",
      tags: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Logistics ML"],
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "resume-screening-agent",
      title: "AI Resume Screening & Ranking Agent",
      subtitle: "Semantic HR Candidate Evaluation, Voice JD & PDF Reporting",
      category: "Autonomous Agents",
      status: "STABLE",
      year: "2025",
      metricBadge: "MiniLM-L6-v2 // Voice JD Input",
      metricLabel: "SEMANTIC MATCHING & BATCH RANKING",
      metricScore: "92%",
      metricProgress: 92,
      summary: "HR-tech application automating batch resume parsing, semantic embedding matching against job descriptions, voice JD dictation, and PDF/email reporting.",
      description: "Accelerates recruitment triage by extracting skills, education, and experience from PDF/DOCX/TXT resumes using spaCy (`en_core_web_lg`), PyMuPDF, and `docx2txt`, then scoring candidates against job descriptions with `MiniLM-L6-v2` embeddings and exporting styled PDF scorecards via `fpdf`.",
      highlights: [
        "Batch resume processing pipeline extracting structured entities with spaCy, PyMuPDF, and docx2txt.",
        "Microphone voice input (`SpeechRecognition`, `sounddevice`) allowing recruiters to dictate job descriptions directly.",
        "Automated CSV/PDF scorecard generation (`fpdf`), email dispatch (`yagmail`), and SQLite session history."
      ],
      architecture: "Python • spaCy (en_core_web_lg) • MiniLM-L6-v2 • PyMuPDF • Streamlit • SQLite • fpdf",
      tags: ["Python", "spaCy", "Sentence-Transformers", "Streamlit", "SQLite"],
      githubUrl: "https://github.com/gunasekhar-7/ai-resume-screening",
      caseStudyAvailable: false,
      featured: false
    },
    {
      id: "diamond-price-model",
      title: "Diamond Price Predictive Modeling",
      subtitle: "Machine Learning Regression Internship at Blackbuck (IIDT)",
      category: "AI & ML",
      status: "COMPLETED",
      year: "2024",
      metricBadge: "0.91 R² Variance // 50K+ Records",
      metricLabel: "REGRESSION FIT COEFFICIENT",
      metricScore: "0.91 R²",
      metricProgress: 91,
      summary: "High-variance diamond valuation model trained on 50,000+ records achieving 0.91 R² and reducing preprocessing latency by 20%.",
      description: "Developed during the Machine Learning Internship at Blackbuck (IIDT). Included comprehensive exploratory data analysis, outlier pruning, multi-collinearity checks, and fine-tuned regression architectures.",
      highlights: [
        "Trained Random Forest and Gradient Boosted regressors on 50,000+ multidimensional diamond specimens.",
        "Achieved exceptional 0.91 R² predictive correlation on unseen evaluation holdouts.",
        "Optimized feature engineering pipeline, reducing end-to-end data transformation latency by 20%."
      ],
      architecture: "Python • Scikit-learn • Pandas • NumPy • Seaborn • Matplotlib",
      tags: ["Python", "Scikit-learn", "Random Forest", "Pandas", "NumPy", "EDA"],
      caseStudyAvailable: true,
      featured: false
    }
  ],

  timeline: [
    {
      id: "exp-1",
      role: "Machine Learning Intern",
      organization: "Blackbuck (IIDT)",
      period: "May 2024 – Jul 2024",
      type: "PROFESSIONAL EXPERIENCE",
      metrics: "R² = 0.91 // -20% Pipeline Latency",
      achievements: [
        "Trained Random Forest regression model on 50,000+ records achieving R² = 0.91 for high-variance valuation accuracy.",
        "Re-engineered data preprocessing and feature transformation pipelines, reducing latency by 20% across live production workflows.",
        "Conducted multi-variable correlation analysis, principal component diagnostics, and model checkpointing."
      ],
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Git", "EDA"],
      icon: "work"
    },
    {
      id: "exp-2",
      role: "B.Tech in Artificial Intelligence & Data Science",
      organization: "Sagi Ramakrishnam Raju Engineering College (SRKR), Bhimavaram",
      period: "Nov 2022 – May 2026",
      type: "UNDERGRADUATE STUDIES",
      metrics: "CGPA: 7.75 / 10.0",
      achievements: [
        "Specializing in Advanced Machine Learning, Natural Language Processing, Distributed Systems, and Database Architectures.",
        "Active member of Technical Coding Clubs; solved 136+ algorithmic problems across dynamic programming, graphs, and greedy paradigms.",
        "Lead architect on multiple end-to-end applied engineering projects including Enterprise RAG and Compliant HRMS SaaS."
      ],
      technologies: ["AI & Data Science", "DSA", "Distributed Systems", "FastAPI", "Database Design"],
      icon: "school"
    },
    {
      id: "exp-3",
      role: "Intermediate (MPC)",
      organization: "Viswa Jyothi Junior College, Tekkali",
      period: "Aug 2020 – May 2022",
      type: "SECONDARY EDUCATION",
      metrics: "CGPA: 7.5 / 10.0",
      achievements: [
        "Strong foundation in Mathematics, Physics, and Chemistry.",
        "Developed analytical problem-solving skills and algorithmic thinking early in academic trajectory."
      ],
      technologies: ["Calculus", "Linear Algebra", "Physics", "Analytical Problem Solving"],
      icon: "school"
    }
  ],

  skills: [
    {
      title: "Core Languages",
      icon: "code",
      color: "cyan",
      tagline: "CORE_RUNTIME // 5 ENGINES",
      skills: [
        { name: "Python", highlight: true },
        { name: "TypeScript", highlight: true },
        { name: "Java", highlight: false },
        { name: "SQL", highlight: true },
        { name: "JavaScript", highlight: false },
        { name: "C", highlight: false },
        { name: "C++", highlight: false }
      ]
    },
    {
      title: "Backend & Systems",
      icon: "hub",
      color: "indigo",
      tagline: "HIGH-CONCURRENCY ARCH",
      skills: [
        { name: "FastAPI", highlight: true },
        { name: "Node.js / Express", highlight: true },
        { name: "Model Context Protocol (MCP)", highlight: true },
        { name: "REST & WebSockets", highlight: false },
        { name: "Microservice Design", highlight: true },
        { name: "Statutory Payroll Engines", highlight: false },
        { name: "Celery & Task Queues", highlight: false }
      ]
    },
    {
      title: "AI, ML & NLP",
      icon: "psychology",
      color: "cyan",
      tagline: "INFERENCE & VECTOR OPT",
      skills: [
        { name: "Hybrid RAG (pgvector + FTS)", highlight: true },
        { name: "LangGraph & Tool Agents", highlight: true },
        { name: "Cross-Encoder & QLoRA PEFT", highlight: true },
        { name: "PyTorch, YOLOv8 & ONNX", highlight: true },
        { name: "Scikit-learn, LightGBM & XGBoost", highlight: true },
        { name: "SHAP Explainability & Drift", highlight: true },
        { name: "Sentence Transformers & FAISS", highlight: false }
      ]
    },
    {
      title: "Databases & DevOps",
      icon: "deployed_code",
      color: "indigo",
      tagline: "CONTAINERS & CI/CD",
      skills: [
        { name: "Docker & Containerization", highlight: true },
        { name: "PostgreSQL & pgvector", highlight: true },
        { name: "Redis Caching", highlight: true },
        { name: "SQLite (WAL / FTS5) & DuckDB", highlight: false },
        { name: "MLflow, DVC & Prometheus", highlight: true },
        { name: "Git & GitHub Actions CI/CD", highlight: true },
        { name: "Kubernetes (Helm)", highlight: false }
      ]
    }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "136+ Algorithmic Challenges",
      issuer: "LeetCode Platform",
      description: "Solved comprehensive problem sets across arrays, dynamic programming, two pointers, and graph traversals.",
      icon: "terminal",
      badge: "DSA // VERIFIED"
    },
    {
      id: "cert-2",
      title: "Deloitte Data Analytics Simulation",
      issuer: "Forage / Deloitte",
      description: "Virtual simulation focused on forensic data analysis, business metric telemetry, and predictive modeling.",
      icon: "insights",
      badge: "ANALYTICS // ACCREDITED"
    },
    {
      id: "cert-3",
      title: "AI Fundamentals Certification",
      issuer: "Infosys Springboard",
      description: "Comprehensive multi-modular accreditation covering deep learning principles, neural networks, and AI ethics.",
      icon: "verified",
      badge: "AI/ML // CERTIFIED"
    }
  ]
};

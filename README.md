# 🧠 BrainBox AI — Enterprise AI Platform

BrainBox AI is a state-of-the-art, secure, and domain-isolated Enterprise AI Platform built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. Powered by the official **Google GenAI SDK** (`gemini-2.5-flash`), BrainBox features a dual-mode client architecture, real-time trust evaluation metrics, interactive RAG pipeline visualization, and military-grade client-side encryption.

---

## ✨ Features

### 1. Dual-Mode Architecture
- **🌍 Public View:** A simplified open interface designed for general users and team leads. Actively restricted to specific regulations (such as college guides) with warnings and redirects for off-topic queries.
- **🔒 Private Workspace (Admin):** Authorized access via secure code entry. Enables full control over LLM parameters, database plug-and-play connections, customized dataset uploads, and security settings.

### 2. Multi-Dimensional Trust Matrix
Every response is scored and evaluated in real-time before delivery to ensure grounding and prevent hallucinations:
* **Accuracy Score & Hallucination Rate**
* **Source Reliability & Context Relevance**
* **Response Confidence & Coherence Index**
* Calculated using the dynamic scoring formula:
  $$T(r) = \frac{\Sigma(w_i \times s_i)}{n} - \lambda \times H(r)$$

### 3. Interactive RAG Pipeline Visualization
An interactive step-by-step guide explaining the RAG (Retrieval-Augmented Generation) process:
1. **User Query:** Intent classification and entity parsing.
2. **Knowledge Retrieval:** Vector database similarity search (using HNSW).
3. **Context Augmentation:** Cross-encoder ranking and deduplication.
4. **Response Generation:** Grounded model output with source attribution.

### 4. Advanced Security Suite
- **🔐 AES-256-GCM Data Encryption:** Encrypts chat histories in browser localStorage using keys derived through PBKDF2 (100K iterations) via the Web Crypto API.
- **📋 Access Logging (Audit Trail):** Keeps a rolling audit log of up to 500 significant user actions (login/out, chat sends, file uploads, configuration edits, rate limits) for SOC2/HIPAA compliance.
- **⏱️ Token Bucket Rate Limiting:** Enforces client-side rate limits matching Gemini's free tier (15 requests/minute) to gracefully manage API requests.
- **🔀 Cross-Sector Data Isolation:** Keeps data strictly isolated by sector (Healthcare, Insurance/Banking, Goods & Logistics) using unique storage keys.

---

## 🛠️ Technology Stack

* **Core Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack) & [React](https://react.dev/)
* **AI Model Engine:** [Google GenAI SDK](https://github.com/google/generative-ai-js) (`gemini-2.5-flash`)
* **Database & Auth:** [Supabase](https://supabase.com/)
* **Styling:** CSS & [Tailwind CSS](https://tailwindcss.com/)
* **Security:** Web Crypto API (AES-256-GCM, PBKDF2)
* **Markdown Rendering:** `react-markdown` & `remark-gfm`

---

## 🚀 Getting Started

### 📦 Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 🔧 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Lokivers/brainbox.git
   cd brainbox
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory by copying the example:
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your API keys and configuration:
   ```env
   # Google Gemini API Key
   GEMINI_API_KEY=your_gemini_api_key_here

   # Private Workspace Access Code
   NEXT_PUBLIC_PRIVATE_ACCESS_CODE=brainbox2026

   # Supabase Database Integration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📁 Project Structure

```
brainbox/
├── public/                # Static assets & icons
├── src/
│   ├── app/
│   │   ├── api/chat/      # Gemini GenAI API route handler
│   │   ├── private/       # Private admin panel workspace
│   │   ├── public/        # Public workspace access
│   │   ├── layout.tsx     # Global layout
│   │   └── page.tsx       # Landing page (GlitchSphere & RAG visualization)
│   ├── components/
│   │   ├── ChatInterface  # Core chat engine, voice inputs & sidebar history
│   │   ├── ConfigPanel    # Security toggles, database urls & model select
│   │   ├── RagPipeline    # Interactive RAG flow component
│   │   └── TrustMatrix    # Real-time Trust score visualization
│   ├── lib/
│   │   ├── security.ts    # AES encryption, rate limiting, and audit logs
│   │   ├── sectors.ts     # Pre-configured domains (Healthcare, Banking, etc.)
│   │   └── supabase.ts    # Supabase connection configuration
│   └── styles/            # Theme designs & Tailwind presets
├── package.json
└── tsconfig.json
```

---

## 📄 License

This project is open-source and available under the MIT License.

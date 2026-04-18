# 🚀 AI Medical Research Assistant (Curalink Hackathon)

> A retrieval-first AI system that prioritizes research-backed reasoning over generic LLM responses.

---

## 🧠 Overview

This project is a full-stack **AI-powered Medical Research Assistant** built using the MERN stack and an open-source LLM (Ollama).  
It acts as a **health research companion** that retrieves real-world medical data, analyzes it, and generates structured, context-aware insights.

Unlike traditional chatbots, this system focuses on:
- Deep retrieval
- Accurate ranking
- Context-aware reasoning

---

## ✨ Key Features

- 🔍 **Smart Query Understanding**
  - Expands queries using disease context
  - Supports structured + natural input

- 📚 **Multi-Source Research Retrieval**
  - OpenAlex → Research papers  
  - PubMed → Medical publications  
  - ClinicalTrials.gov → Clinical trials  

- 🧠 **Custom LLM Reasoning**
  - Uses local LLM via Ollama (Phi / LLaMA)
  - Generates structured, non-hallucinated responses

- ⚡ **Intelligent Ranking System**
  - Retrieves large datasets (50–300 results)
  - Filters and ranks based on:
    - Relevance
    - Recency
    - Source credibility

- 💬 **Context-Aware Conversations**
  - Stores user context
  - Supports follow-up queries

- ⚡ **Caching System**
  - Reduces API calls
  - Improves performance

- 🗂️ **Database Integration**
  - MongoDB Atlas for:
    - Chat history
    - Context tracking
    - Cached results

---

## 🏗️ Tech Stack

### Frontend
- React (TypeScript)
- Tailwind CSS
- Zustand

### Backend
- Node.js + Express
- MongoDB (Atlas)

### AI & Data Sources
- OpenAlex API
- PubMed API
- ClinicalTrials API
- Ollama (Local LLM)

---

## 🔄 System Architecture
User Input
↓
Context Parser (Disease + Intent)
↓
Query Expansion Engine
↓
Multi-Source Retrieval
↓
Candidate Pool (50–300 results)
↓
Filtering + Ranking
↓
Context Builder (Top results)
↓
Custom LLM Reasoning (Ollama)
↓
Structured Response
↓
Frontend Display



---

## 📸 Features Demonstrated

- Latest treatment insights  
- Clinical trial discovery  
- Research paper aggregation  
- AI-generated structured responses  

---

## ⚠️ Deployment Limitation (IMPORTANT)

❗ This project is **not fully deployable in a traditional cloud environment**.

### Reason:

- The system uses **Ollama (local LLM)** which:
  - Runs on **local hardware (CPU/GPU)**
  - Requires **large model files (1–5GB)**
  - Cannot be hosted easily on free cloud platforms

### Current Setup:

- Backend + LLM run locally
- Frontend connects to local API

### Possible Solutions:

- Use hosted LLM (if allowed)
- Use GPU cloud (AWS / GCP)
- Use smaller lightweight models

---

## ⚡ Highlights

- Fault-tolerant pipeline using `Promise.allSettled`
- Retrieval-first architecture (not chatbot-first)
- Real-world research integration
- Scalable backend design

---

## 🚀 Future Improvements

- Vector database (embeddings)
- ML-based ranking
- Authentication system
- UI improvements (charts, graphs, dark mode)
- Hybrid LLM (local + cloud)

---


---

## 🧪 Example Queries

- Latest treatment for lung cancer  
- Clinical trials for diabetes  
- Recent studies on heart disease  

---

## 👨‍💻 Author

Yash Gaonkar

---

## 🏆 Hackathon Note

Built for the **Curalink AI Medical Research Assistant Hackathon**, focusing on:
- AI pipeline design
- Retrieval accuracy
- Real-world data integration

---

## ⭐ Final Thought

This project demonstrates how modern AI systems should work:

**Retrieval → Reasoning → Response**

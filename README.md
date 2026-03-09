# Enterprise GenAI Business Insights Assistant

A high-performance, enterprise-grade Retrieval Augmented Generation (RAG) system built with **FastAPI**, **React**, and **Groq Cloud API**. This application allows users to upload documents, scrape websites, and interact with the data through a real-time streaming chat interface.

## 🚀 Features

-   **High-Speed RAG:** Near-instantaneous responses (< 2s) powered by **Groq Cloud** (`llama-3.1-8b-instant`).
-   **Streaming Chat:** Real-time, token-by-token response streaming via Server-Sent Events (SSE).
-   **Document Processing:** Upload and index PDFs/text files for semantic search using **FAISS** and **Sentence Transformers**.
-   **Web Scraping:** Scrape and index website content directly into the knowledge base using **Selenium**.
-   **Qualitative Evaluation:** Advanced "LLM-as-a-Judge" dashboard providing metrics on **Relevance**, **Faithfulness**, and **Completeness**.
-   **Docker Ready:** Fully containerized setup for easy deployment.

## 🛠️ Architecture

-   **Frontend:** React (Vite) + Vanilla CSS (Premium Dark Theme).
-   **Backend:** Python (FastAPI) + Uvicorn.
-   **Vector Database:** FAISS (Facebook AI Similarity Search).
-   **Large Language Model:** Llama 3.1 via Groq API.
-   **Deployment:** Docker & Docker Compose.

## 📦 Getting Started

### Prerequisites

-   [Docker](https://www.docker.com/products/docker-desktop/) installed on your machine.
-   [Groq API Key](https://console.groq.com/keys).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Prix09/enterprise_genai_knowledge_assistant.git
    cd enterprise_genai_knowledge_assistant
    ```

2.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your Groq API key:
    ```env
    GROQ_API_KEY=your_groq_api_key_here
    ```

3.  **Deploy with Docker:**
    Run the following command to build and start both frontend and backend:
    ```bash
    docker compose up --build -d
    ```

4.  **Access the Application:**
    -   Frontend: [http://localhost:3000](http://localhost:3000)
    -   Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## 📊 Evaluation Metrics

The application includes a specialized evaluation dashboard where you can grade the model's performance on three semantic categories:
-   **Relevance:** How related the answer is to the reference.
-   **Faithfulness:** How factually consistent the answer is with the reference.
-   **Completeness:** How thorough the answer is in addressing the core points.

## 📄 License

Internal Project - All Rights Reserved.

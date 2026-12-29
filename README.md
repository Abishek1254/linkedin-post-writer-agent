# LinkedIn Post Writer Agent

An AI-powered LinkedIn content generation agent built using **TypeScript, LangGraph, LangChain, and Groq**. It follows a Writer–Critic architecture to generate, evaluate, and iteratively refine LinkedIn posts through a structured feedback loop.

## Features

- **AI-Powered Generation:** Creates engaging LinkedIn posts from user-provided topics.
- **Writer–Critic Architecture:** Separates content generation and quality evaluation into two specialized nodes.
- **Iterative Refinement:** Uses critic feedback to improve generated posts, with up to two revision cycles.
- **Quality Evaluation:** Evaluates posts on hook strength, clarity, specificity, readability, CTA, and writing constraints.
- **Interactive CLI:** Allows users to generate posts and request modifications through the terminal.
- **Consistent Writing Style:** Focuses on conversational tone, beginner-friendly language, practical examples, and clean formatting.

## Architecture

The project uses **LangGraph** to orchestrate a two-node workflow with conditional transitions.

```mermaid
flowchart TD
    A([User Input]) --> B[Writer Agent]
    B --> C[Critic Agent]
    C --> D{Revision Limit Reached?}
    D -->|No| B
    D -->|Yes| E([Final LinkedIn Post])
```

**Workflow Components:**

- **Writer Agent:** Generates LinkedIn posts based on predefined writing guidelines and user instructions.
- **Critic Agent:** Evaluates generated posts and provides actionable improvement suggestions.
- **LangGraph:** Manages shared state, node execution, and conditional workflow transitions.
- **Groq LLM:** Powers content generation and quality evaluation.

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Primary programming language |
| Bun | Runtime and package manager |
| LangGraph | Agent orchestration |
| LangChain | LLM integration |
| Groq | LLM inference |
| GPT-OSS-120B | Language model |
| dotenv | Environment configuration |

## Project Structure

```text
linkedin-post-writer-agent/
├── src/
│   ├── graph.ts       # Writer-Critic workflow
│   ├── model.ts       # Groq model configuration
│   └── state.ts       # Shared graph state
├── .env.example
├── index.ts           # CLI and application entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/Abishek1254/linkedin-post-writer-agent.git
cd linkedin-post-writer-agent
```

**2. Install dependencies**

```bash
bun install
```

**3. Configure environment variables**

Create a `.env` file using `.env.example` and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

Get your API key from [Groq Console](https://console.groq.com/).

**4. Run the application**

```bash
bun run dev
```

## Usage

Interact with the agent directly through the terminal.

```text
YOU: Write a LinkedIn post about my journey
learning Data Structures and Algorithms.

AGENT: [Generated LinkedIn post]

YOU: Make the hook more engaging and add
a practical example.

AGENT: [Revised LinkedIn post]
```

## Future Enhancements

- [ ] Multiple writing styles and audience preferences.
- [ ] Persistent conversation memory.
- [ ] Multiple post variations.
- [ ] Web-based user interface.
- [ ] Automated quality scoring and testing.
- [ ] LinkedIn publishing integration.

## Author

**Abishek Salaria**

B.Tech Information Technology | NIT Srinagar

- GitHub: [@Abishek1254](https://github.com/Abishek1254)
- LinkedIn: [Abishek Salaria](https://www.linkedin.com/in/abishek-salaria/)

---

If you find this project useful, consider giving it a ⭐!

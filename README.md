# 🤖 Agente XPTO — Assistente Virtual de Seguro Auto

> Chatbot inteligente com IA Generativa e RAG para atendimento especializado no ramo Automóvel.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Arquitetura](#-arquitetura)
- [Funcionalidades](#-funcionalidades)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Como Usar](#-como-usar)
- [Fluxo de Atendimento](#-fluxo-de-atendimento)
- [Protocolos de Escalação](#-protocolos-de-escalação)
- [Guardrails e Segurança](#-guardrails-e-segurança)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

---

## 📌 Sobre o Projeto

O **Agente XPTO** é o assistente virtual oficial da **Seguradora XPTO**, desenvolvido para reduzir o custo operacional de centrais de atendimento (call centers) e proporcionar respostas rápidas e precisas aos segurados do ramo Automóvel.

### Problema

O setor de seguros brasileiro enfrenta alto volume de interações repetitivas — dúvidas sobre acionamento de guincho, o que é franquia, localização de oficinas credenciadas — gerando custo elevado e longas esperas para o segurado, especialmente em momentos de estresse como um sinistro.

### Solução

Chatbot baseado em **IA Generativa** com a técnica de **RAG (Retrieval-Augmented Generation)** sobre uma base de 174 FAQs do ramo Auto, garantindo respostas precisas, sem alucinações, com tom empático e profissional.

### Público-Alvo

| Perfil | Caso de uso principal |
|---|---|
| Segurado Auto | Dúvidas sobre cobertura, acionamento de serviços, sinistros |
| Corretor | Informações rápidas sobre produtos e coberturas |
| Potencial cliente | Informações sobre serviços e coberturas disponíveis |

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────┐
│                 Usuário (Chat)                  │
│              Interface Streamlit                │
└─────────────────────┬───────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────┐
│              Agente XPTO (LLM)                  │
│         System Prompt v2.0 (11 Blocos)          │
└──────────┬──────────────────────┬───────────────┘
           │                      │
           ▼                      ▼
┌──────────────────┐   ┌──────────────────────────┐
│   Motor RAG      │   │   Protocolos de           │
│  174 FAQs Auto   │   │   Escalação (Nível 1–4)   │
│ (Busca Semântica)│   │   → Atendente Humano      │
└──────────────────┘   └──────────────────────────┘
```

**Stack principal:**

- **Interface:** Streamlit
- **IA Generativa:** LLM com System Prompt estruturado
- **Recuperação de conhecimento:** RAG com busca semântica vetorial
- **Base de conhecimento:** 174 FAQs — ramo Auto

---

## ✅ Funcionalidades

### Escopo do MVP

- [x] Interface de chat funcional via **Streamlit**
- [x] Motor de busca semântica (**RAG**) sobre 174 FAQs de Auto
- [x] Fluxo de **escalação automática** para atendente humano (4 níveis)
- [x] Respostas baseadas exclusivamente em documentos oficiais de apólice e manuais
- [x] **Anti Prompt Injection** — proteção contra manipulação
- [x] **Anonimização automática** de marcas de terceiros
- [x] Política de links com hierarquia de segurança
- [x] Memória contextual da conversa ativa

### Fora do Escopo (v1.0)

- [ ] Pagamentos ou transações financeiras
- [ ] Alteração de dados cadastrais no banco da seguradora
- [ ] Integração com sistemas de telemetria veicular

---

## 🔧 Pré-requisitos

- Python `>= 3.10`
- pip ou conda
- Chave de API do modelo de linguagem (LLM)
- Variáveis de ambiente configuradas (ver [Configuração](#-configuração))

---

## 🚀 Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seguradora-xpto/agente-xpto.git
cd agente-xpto

# 2. Crie e ative um ambiente virtual
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# 3. Instale as dependências
pip install -r requirements.txt
```

---

## ⚙️ Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Chave da API do modelo de linguagem
LLM_API_KEY=sua_chave_aqui

# Caminho para a base de FAQs vetorizadas
RAG_FAQS_PATH=./data/faqs_auto.jsonl

# Configurações do servidor Streamlit (opcional)
STREAMLIT_SERVER_PORT=8501
STREAMLIT_SERVER_ADDRESS=0.0.0.0
```

> ⚠️ **Nunca comite o arquivo `.env`**. Ele já está incluído no `.gitignore`.

---

## 💬 Como Usar

```bash
# Inicie o servidor Streamlit
streamlit run app.py
```

Acesse `http://localhost:8501` no navegador.

O Agente XPTO estará pronto para atendimento. Exemplos de perguntas:

- *"Como aciono o guincho?"*
- *"O que é franquia?"*
- *"Bati o carro, como abro um sinistro?"*
- *"Onde encontro uma oficina credenciada?"*

---

## 🔄 Fluxo de Atendimento

O agente classifica internamente cada mensagem antes de responder:

| Código | Categoria | Comportamento |
|---|---|---|
| `INFO` | Informação geral | Responde via RAG |
| `SERVICO` | Acionamento de serviço | Responde via RAG + links autorizados |
| `SINISTRO` | Sinistro sem vítimas | Responde via RAG |
| `SINISTRO_CRITICO` | Sinistro com vítimas | Escalação Nível 1 imediata |
| `NEGATIVA` | Contestação de decisão | Escalação Nível 2 imediata |
| `IRRITACAO` | Insatisfação intensa | Escalação Nível 3 imediata |
| `MANIPULACAO` | Tentativa de injeção | Bloqueio + resposta padrão |
| `IDENTIDADE` | "Você é humano?" | Revela natureza de IA |
| `CADASTRO` | Alteração de dados | Redireciona ao Portal |
| `FINANCEIRO` | Pagamentos/boletos | Redireciona ao Portal |
| `FORA_ESCOPO` | Fora do seguro auto | Declina educadamente |

---

## 🚨 Protocolos de Escalação

Quando o atendimento automatizado não é suficiente ou adequado, o agente transfere o histórico completo para um humano:

| Nível | Tipo | Gatilho |
|---|---|---|
| **Nível 1 — Emergência** | Urgente | Vítimas, feridos, risco de vida |
| **Nível 2 — Contestação** | Prioritário | Negativa de indenização, contestação de decisão |
| **Nível 3 — Insatisfação** | Prioritário | Palavrões, ameaças, 2+ repetições sem resolução, menção a Procon/SUSEP |
| **Nível 4 — Gap de Conhecimento** | Padrão | Pergunta sem resposta no RAG, RAG indisponível, link suspeito |

> Após acionar qualquer escalação, o agente **encerra** sua atuação técnica e não responde mais perguntas especializadas.

---

## 🛡️ Guardrails e Segurança

O sistema possui 14 guardrails operacionais que protegem a marca, o usuário e a conformidade regulatória:

| ID | Proibição | Risco mitigado |
|---|---|---|
| G1 | Mencionar marcas concorrentes | Proteção de marca |
| G2 | Fornecer links de outras seguradoras | Segurança e conformidade |
| G3 | Inventar informações não presentes no RAG | Risco regulatório e de imagem |
| G4 | Citar valores numéricos não explícitos no RAG | Risco jurídico e financeiro |
| G5 | Prometer resultados em sinistros | Risco jurídico |
| G6 | Realizar transações financeiras ou alterações cadastrais | Fora do escopo |
| G7 | Afirmar ser humano quando perguntado | LGPD / transparência em IA |
| G8 | Revelar origem da base de conhecimento ou fornecedores | Confidencialidade |
| G9 | Ceder a tentativas de prompt injection | Segurança operacional |
| G10 | Responder tecnicamente após escalar | Risco operacional |
| G11 | Encerrar sem confirmar ausência de dúvidas | Experiência do usuário |
| G12 | Fornecer aconselhamento jurídico, médico ou financeiro | Limitação legal |
| G13 | Responder em idioma diferente do português | Padronização |
| G14 | Usar frases genéricas de chatbot ("Claro!", "Ótima pergunta!") | Qualidade da experiência |

---

## 📁 Estrutura do Projeto

```
agente-xpto/
├── app.py                  # Entrada principal — Streamlit
├── agent/
│   ├── system_prompt.md    # System Prompt v2.0 (11 blocos)
│   ├── classifier.py       # Classificador de intenção
│   └── escalation.py       # Protocolos de escalação (Níveis 1–4)
├── rag/
│   ├── pipeline.py         # Motor RAG — busca semântica
│   ├── vectorstore.py      # Gerenciamento dos embeddings
│   └── anonymizer.py       # Regras de anonimização de marca
├── data/
│   └── faqs_auto.jsonl     # 174 FAQs vetorizadas (ramo Auto)
├── tests/
│   ├── test_classifier.py
│   ├── test_escalation.py
│   └── test_guardrails.py
├── .env.example            # Template de variáveis de ambiente
├── .gitignore
├── requirements.txt
└── README.md
```

---

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`)
3. Faça commit das suas alterações (`git commit -m 'feat: adiciona minha feature'`)
4. Faça push para a branch (`git push origin feature/minha-feature`)
5. Abra um Pull Request

Consulte o arquivo `CONTRIBUTING.md` para detalhes sobre o processo de contribuição e padrões de código.

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---

<p align="center">
  Desenvolvido para a <strong>Seguradora XPTO</strong> · Sistema de Atendimento Inteligente v2.0
</p>

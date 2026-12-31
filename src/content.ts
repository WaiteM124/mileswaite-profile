export interface WorkLink {
  label: string;
  href: string;
}

export interface WorkItem {
  kicker?: string;
  title: string;
  summary: string;
  context?: string;
  link?: WorkLink;
  links?: WorkLink[];
}

export interface ContactLink {
  text: string;
  href: string;
}

export interface WritingItem {
  kicker?: string;
  title: string;
  summary: string;
  date: string;
  href: string;
}

export interface Affiliation {
  prefix: string;
  name: string;
  href: string;
}

export interface ProfileContent {
  name: string;
  role: string;
  affiliation: Affiliation;
  introduction: string;
  engineeringHeading: string;
  engineering: string[];
  workHeading: string;
  work: WorkItem[];
  writingsHeading: string;
  writings: WritingItem[];
  contactHeading: string;
  contact: ContactLink[];
}

export const profile: ProfileContent = {
  name: 'Miles Waite',
  role: 'Principal AI Engineer & Systems Architect',
  affiliation: {
    prefix: 'Director, ',
    name: 'Setec AI Ltd',
    href: 'https://setecai.co.uk',
  },
  introduction:
    'Building governed, evaluation-driven AI systems that reason over live enterprise data and take real actions under auditable human control.',
  engineeringHeading: 'Engineering context',
  engineering: [
    'Twenty years of enterprise risk architecture and real-time systems now extend into current production AI work.',
    'Floating maxima under opacity is a conceptual stress-testing approach.',
    'Robust systems resist stress. Antifragile systems use evidence from stress and failure to strengthen evaluations, controls, and recovery paths through human engineering. Opacity means incomplete knowledge of future conditions rather than hidden system behaviour.',
  ],
  workHeading: 'Selected work',
  work: [
    {
      kicker: 'Flagship project',
      title: 'Autonomous Enterprise Decision Intelligence Platform',
      summary:
        'A multi-agent platform for investigating complex enterprise decisions. Specialist agents analyse independent business domains, critically review findings, and synthesise evidence into a structured recommendation for human decision-makers.',
      link: {
        label: 'Read the architecture and design case study',
        href: '/work/decision-intelligence/',
      },
    },
    {
      title: 'Self-Learning AP Automation',
      summary:
        'Non-PO invoices arrive without a purchase order to anchor their coding. The system retrieves similar historically coded lines, then uses specialist agents to assess the entity, VAT treatment, and cost centre. A separate reasoning step reviews agent disagreements before routing each line to automatic posting or human review. Agent flags can escalate a decision, but never override a human.',
      context:
        'Evaluation context: The system was evaluated on 11,118 real invoice lines from the LA Checkbook dataset. It achieved a 71.5% automation rate at 99.47% accuracy. Automation refers to work routed to automatic posting rather than manual review; the objective is dependable automation with explicit controls, not maximum automation at any cost.',
      link: {
        label: 'Repository',
        href: 'https://github.com/WaiteM124/ap-automation-public',
      },
    },
    {
      title: 'Domain-Specific AP Fine-Tuning & CPU ONNX Serving',
      summary:
        'Fine-tuned a 33M-parameter open embedding model (BAAI/bge-small-en-v1.5) with hard-negative contrastive learning on Checkbook L.A. AP invoice lines in roughly 4 minutes (£0 in training compute — training compute only, excluding engineering time, infrastructure, and operations). Exported to ONNX (2.09e-7 max absolute difference versus PyTorch) for in-process CPU serving at 3.86 ms single-item latency (2.1× faster than PyTorch), replacing hosted embedding calls while preserving the governed decision engine and tamper-evident audit trail. Registered in Model Lab (lab.3441fcbf219a27bd) and verified with a stored live retrieval evaluation visible in Grafana telemetry. First stage of a four-model AP fine-tuning stack: ONNX embedder, ONNX cross-encoder reranker, QLoRA 7B AP coder, and re-trained LightGBM scorers.',
      context:
        'Evaluation context: Evaluated on the Checkbook L.A. Jan–Feb 2026 development split (4,449 invoice lines; sealed post-June holdout untouched). Hard-negative fine-tuning lifted kNN weighted Top-1 retrieval from 80.85% to 83.01% (+2.16 pp), Recall@10 to 95.71%, and MRR@10 to 0.8750. Stored live Model Lab retrieval evaluation (9a616f0ad5add9b6bec90833dfcf5b74) passed with zero measured drift (max PSI 0.0).',
      links: [
        {
          label: 'Evaluation report',
          href: 'https://evals.mileswaite.net/projects/ap-gl-embedding-finetuning/',
        },
        {
          label: 'LinkedIn article',
          href: 'https://www.linkedin.com/pulse/fine-tuning-gl-embedding-model-0-training-compute-serving-waite-xr2le/',
        },
      ],
    },
    {
      title: 'Microsoft Azure Cloud-Agnostic Deployment — Governed Enterprise Agentic AI',
      summary:
        'Cloud-agnostic Azure deployment of the governed enterprise agentic AI platform. Modular Terraform in infra/azure/ provisions Microsoft Entra ID fail-closed JWT and RBAC, Azure Key Vault RBAC, and GitHub Actions OIDC. ADR-0064 records the architecture decision. A live Azure Container Apps stack in UK South runs the Console UI, middleware, ONNX and LightGBM scoring on scale-to-zero CPU (£0 GPU inference, about 106 ms per line), Qdrant, ClamAV, and Azure Database for PostgreSQL (pgvector and pgcrypto, 35 tables). The database supports the governed decision engine and the tamper-evident audit trail.',
      context:
        'Architecture context: The live UK South deployment covers the console and the core middleware, scoring, and PostgreSQL stack. Two internal TCP wiring updates remain queued: ragbot to Qdrant, and ingestion to ClamAV. Full end-to-end ingestion and ragbot verification is not claimed yet.',
    },
    {
      title: 'Governed ERP Automation',
      summary:
        'The platform lets employees query and operate a live ERP through natural-language Slack conversations. It supports AP/AR workflows including invoices, receipts, payments, journals, and credit notes. It can also chain multiple tool calls to investigate questions such as why invoices remain outstanding or calculate a customer’s net financial position.',
      context:
        'Architecture context: The 90+ tools are discrete ERP operations exposed to the agent — not 90+ autonomous agents. Consequential writes pass through middleware enforcing approval queues, idempotency, and audit logging. Humans approve controlled actions before execution, while distributed tracing connects each conversation, tool execution, and downstream API call for diagnosis and accountability.',
      link: {
        label: 'Related repository',
        href: 'https://github.com/WaiteM124/governed-agent-toolkit',
      },
    },
    {
      title: 'Enterprise RAG Assistant',
      summary:
        'The assistant gives consultants natural-language access to organisational knowledge without manually searching across documents. It combines keyword and semantic retrieval to find relevant material, then generates grounded answers. Separate tenant-specific collections keep each organisation’s data isolated.',
      context:
        'Evaluation context: The assistant serves 200+ active users across two tenants, with sub-three-second median latency. Its 9.1/10 score is the average result on a purpose-built 500+ question golden dataset, evaluated with RAGAS and validated through human review — not a score from a generic public benchmark. Releases are gated against the dataset, with low-scoring cases reviewed before changes are accepted.',
      link: {
        label: 'Reference implementation',
        href: 'https://github.com/WaiteM124/miles-rag',
      },
    },
    {
      title: 'Azure AI Search Hybrid RAG Adapter',
      summary:
        'Cloud-agnostic Python and Terraform hybrid RAG retrieval adapter that lets Qdrant-backed RAG pipelines switch onto Microsoft Azure AI Search through configuration (RAG_VECTOR_BACKEND=qdrant|azure_ai_search) without rewriting chunking, embeddings, prompt logic, or evaluation gates. Azure retrieval combines BM25 lexical search with HNSW vector search, with an optional semantic ranker. Both backends implement a shared typed RetrievalBackend protocol: AzureAISearchAdapter and a parity QdrantAdapter.',
      context:
        'Architecture context: Tenant isolation fails closed. tenant_id must match an allowlist, and OData filters quote and escape values rather than interpolating raw input. Remote endpoints must use HTTPS. Production authentication prefers Managed Identity (DefaultAzureCredential); API keys are a local and development fallback. Each query emits a tamper-evident SHA-256 hash, latency, hit count, and backend name. The opt-in Terraform module in infra/terraform/modules/ai_search/ defaults to UK South Free F0 at £0/month; Basic is about £56.21/month at UK South list prices. A deterministic offline evaluation gate reports Recall@5, MRR@10, and measured latency, and fails if Recall@5 or MRR@10 regress against a committed baseline. ADR-0001 records the decision. Repository CI covers lint-and-test, eval-gate, Terraform fmt-validate, pip-audit, and CodeQL.',
      link: {
        label: 'Repository',
        href: 'https://github.com/WaiteM124/azure-ai-search-rag-adapter',
      },
    },
    {
      title: 'Document Classification & Routing Pipeline',
      summary:
        'The pipeline classifies documents and routes each item for handling. Production runs on AWS with encrypted S3 intake, SQS queueing, and ECS workers. Native text is extracted directly; only scanned documents are sent to Amazon Textract OCR. Low-confidence or high-risk documents are routed to human review, and verified labels are fed back for evaluation and retraining. An idempotent REST API integrates with a downstream case system. Tracing and evaluations in Langfuse are PII-redacted. A public companion demo and repository replicate the production approach and results.',
      context:
        'Evaluation context: On a locked holdout set the pipeline achieved 0.946 macro F1 across 12 document categories. Calibrated confidence and per-class thresholds cut calibration error (ECE) from 0.79 to 0.09. 51% of documents were auto-routed at 100% accuracy on the locked holdout set.',
      links: [
        {
          label: 'Live demo',
          href: 'https://doc-classification-poc.vercel.app',
        },
        {
          label: 'Repository',
          href: 'https://github.com/WaiteM124/doc-classification-poc',
        },
      ],
    },
    {
      title: 'setec-evals — Statistical Acceptance Testing',
      summary:
        'An MIT-licensed Python package for statistical acceptance testing of LLM and agentic proofs of concept. It reports accuracy against a gold set with 95% Wilson confidence intervals, sample-size planning, pass/fail/inconclusive acceptance gates, per-subset metrics, an exact McNemar test for comparing two runs, and plain-English sign-off reports. Results can optionally be published as native Langfuse scores. The core uses only the Python standard library.',
      context:
        'Evaluation context: A result of 7/7 correct gives a 95% interval of 64.6% to 100%, so a perfect small-sample result is not by itself sign-off evidence.',
      links: [
        {
          label: 'Repository',
          href: 'https://github.com/WaiteM124/setec-evals',
        },
        {
          label: 'Evaluation write-up',
          href: 'https://evals.mileswaite.net',
        },
        {
          label: 'LinkedIn post',
          href: 'https://www.linkedin.com/feed/update/urn:li:activity:7544356039702253568/',
        },
      ],
    },
  ],
  writingsHeading: 'Writings',
  writings: [
    {
      title: 'RAG Platform: Retrieval Under Production Constraints',
      summary:
        'A public, multi-collection RAG platform built to show what changes when retrieval-augmented generation has to run as a production service, with a budget, an attacker model, a release gate and licensing obligations.',
      date: '23 November 2026',
      href: '/writings/rag-platform/',
    },
    {
      title: 'Antifragile Software: Designing Systems That Improve Through Failure',
      summary:
        "Taleb's antifragility has a precise mathematical meaning. Almost no software meets it. Engineering organisations can, and that is where the term earns its place.",
      date: '20 November 2026',
      href: '/writings/antifragile-software/',
    },
    {
      title: 'Emergence in Multi-Agent AI: Can Intelligence Arise from Interaction?',
      summary:
        'Interaction between language-model agents really does produce collective behaviour that no single agent was given. That is the reason decision systems should constrain it, not the reason to trust it.',
      date: '20 November 2026',
      href: '/writings/emergence-in-multi-agent-ai/',
    },
  ],
  contactHeading: 'Contact',
  contact: [
    { text: 'waite.miles@proton.me', href: 'mailto:waite.miles@proton.me' },
    { text: 'LinkedIn', href: 'https://www.linkedin.com/in/miles-waite-46628a3b2/' },
    { text: 'GitHub', href: 'https://github.com/Milesy1' },
  ],
};

"""
Building LLMs from Scratch LMS Course Catalog (43 Video Lectures, Study Notes,
43 Post-Video Comprehension Quizzes, Practice Bank, Capstone Lab & Proctored Exam).
Built from verified playlist PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu.
"""
from functools import lru_cache
from typing import Any, Dict, List, Optional

from .course_catalog_shared import (
    QuizSpecTuple,
    build_course_catalog,
    filter_quiz_bank_from_catalog,
    find_lesson_in_catalog,
    select_exam_questions_from_catalog,
)


LLM_PLAYLIST_ID = "PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu"
LLM_PLAYLIST_URL = f"https://www.youtube.com/playlist?list={LLM_PLAYLIST_ID}"
LLM_COURSE_ID = "course-ctf-llm-43"
LLM_COURSE_TITLE = "Building LLMs from Scratch — 43-Lecture GPT Architecture & Fine-Tuning LMS"
LLM_INSTRUCTOR = "Vizuara • Curated Coding Task Factory LMS"
LLM_THUMBNAIL_URL = "/thumbnails/llm-ctf-course-thumbnail.svg"

LLM_MODULES: List[Dict[str, Any]] = [
    {
        "id": "llm-mod-1",
        "order": 1,
        "title": "LLM Foundations & Transformer Intuition",
        "description": "Understand next-token prediction, decoder-only Transformer scaling, pre-training vs fine-tuning stages, and how GPT-3 style autoregressive language models operate end-to-end.",
        "learning_objectives": [
            "Explain autoregressive next-token probability modeling over large corpora",
            "Contrast unsupervised pre-training on raw text against downstream task fine-tuning",
            "Map the three core stages of building an LLM from scratch: data & architecture, pre-training, and fine-tuning",
        ],
        "key_topics": ["LLM Basics", "Pretraining vs Finetuning", "Transformers", "GPT-3 Architecture"],
        "prerequisite_module_ids": [],
        "range": (1, 6),
    },
    {
        "id": "llm-mod-2",
        "order": 2,
        "title": "Tokenization, DataLoaders & Positional Embeddings",
        "description": "Build regex tokenizers in Python, implement Byte Pair Encoding (BPE), generate sliding-window input-target pairs in PyTorch DataLoaders, and combine token + positional embedding vectors.",
        "learning_objectives": [
            "Tokenize raw text into subword IDs using Byte Pair Encoding without out-of-vocabulary failures",
            "Construct sliding-window (input, shifted target) tensors using Dataset & DataLoader",
            "Combine learned token embeddings with absolute positional embeddings into model inputs",
        ],
        "key_topics": ["Regex Tokenizer", "Byte Pair Encoding", "Sliding Window DataLoader", "Token & Positional Embeddings"],
        "prerequisite_module_ids": ["llm-mod-1"],
        "range": (7, 12),
    },
    {
        "id": "llm-mod-3",
        "order": 3,
        "title": "Attention Mechanisms from Scratch",
        "description": "Derive and code attention step-by-step in PyTorch: weight-free simplified self-attention, trainable Query/Key/Value projections, causal upper-triangular masking, and parallel Multi-Head Attention.",
        "learning_objectives": [
            "Compute context vectors from dot-product attention weights across sequence tokens",
            "Implement scaled dot-product self-attention with learnable W_q, W_k, and W_v projections",
            "Enforce autoregressive causality via masked softmax and split projections across multiple heads",
        ],
        "key_topics": ["Simplified Attention", "Q/K/V Matrices", "Causal Masking", "Multi-Head Attention"],
        "prerequisite_module_ids": ["llm-mod-2"],
        "range": (13, 18),
    },
    {
        "id": "llm-mod-4",
        "order": 4,
        "title": "GPT-2 Architecture & Transformer Blocks",
        "description": "Assemble every structural component of a 124M-parameter GPT-2 model: Pre-LayerNorm, GELU feed-forward networks, residual shortcut connections, TransformerBlock stacking, and greedy token decoding.",
        "learning_objectives": [
            "Normalize activations along embedding dimensions using learnable scale and shift LayerNorm",
            "Implement smooth GELU activations and residual skip connections to stabilize deep gradients",
            "Wire stacked TransformerBlocks into a complete 124M GPTModel generating next tokens",
        ],
        "key_topics": ["LayerNorm", "GELU Activation", "Shortcut Connections", "124M GPT-2 Model"],
        "prerequisite_module_ids": ["llm-mod-3"],
        "range": (19, 25),
    },
    {
        "id": "llm-mod-5",
        "order": 5,
        "title": "Pre-Training Loop, Decoding & GPT-2 Weights",
        "description": "Measure cross-entropy loss and perplexity on book text, write the complete PyTorch pre-training loop, control creativity with temperature scaling and top-k sampling, and load official OpenAI GPT-2 checkpoints.",
        "learning_objectives": [
            "Compute token-level cross-entropy loss and track training vs validation perplexity",
            "Implement the AdamW pre-training loop with gradient updates and periodic text generation checks",
            "Apply temperature scaling and top-k filtering, and map OpenAI GPT-2 weights onto custom modules",
        ],
        "key_topics": ["Cross-Entropy Loss", "Pre-training Loop", "Temperature & Top-k", "OpenAI GPT-2 Weights"],
        "prerequisite_module_ids": ["llm-mod-4"],
        "range": (26, 32),
    },
    {
        "id": "llm-mod-6",
        "order": 6,
        "title": "Classification & Instruction Fine-Tuning",
        "description": "Adapt pre-trained GPT-2 for supervised spam classification and Alpaca-style instruction following using custom collate padding, ignore_index=-100 loss masking, training loops, and local LLM-as-a-judge evaluation via Ollama.",
        "learning_objectives": [
            "Replace the language-modeling head and fine-tune final transformer blocks for binary classification",
            "Format Alpaca instruction prompts and build custom DataLoader collate functions with -100 target masks",
            "Evaluate fine-tuned instruction responses automatically using a local Ollama judge model",
        ],
        "key_topics": ["Classification Fine-Tuning", "Alpaca Prompt Format", "Custom Collate & -100 Mask", "Ollama Evaluation"],
        "prerequisite_module_ids": ["llm-mod-5"],
        "range": (33, 43),
    },
]

LLM_CAPSTONE_PROJECTS: List[Dict[str, Any]] = [
    {
        "id": "llm-cap-1",
        "module_id": "llm-mod-2",
        "title": "Capstone 1: BPE Sliding-Window DataLoader & Embedding Pipeline",
        "difficulty": "Intermediate",
        "estimated_hours": 5,
        "summary": "Build a PyTorch Dataset and DataLoader that chunks tokenized corpus IDs with configurable stride and context length, returning aligned (input, target) pairs ready for token + positional embedding lookup.",
        "deliverables": [
            "GPTDataset class slicing sliding windows with max_length and stride over token IDs",
            "Shifted next-token targets y[i] = tokens[i+1 : i+max_length+1]",
            "Combined embedding forward pass summing token_emb(x) + pos_emb(arange(T))",
        ],
        "starter_template": "import torch\nfrom torch.utils.data import Dataset\n\nclass GPTDataset(Dataset):\n    def __init__(self, token_ids, max_length=256, stride=128):\n        self.input_ids = []\n        self.target_ids = []\n        for i in range(0, len(token_ids) - max_length, stride):\n            self.input_ids.append(torch.tensor(token_ids[i:i + max_length]))\n            self.target_ids.append(torch.tensor(token_ids[i + 1:i + max_length + 1]))\n\n    def __len__(self):\n        return len(self.input_ids)\n\n    def __getitem__(self, idx):\n        return self.input_ids[idx], self.target_ids[idx]\n",
        "rubric": [
            {"criterion": "Sliding-Window Alignment & Target Shift", "max_points": 30},
            {"criterion": "Token + Positional Embedding Shapes", "max_points": 30},
            {"criterion": "Stride Coverage & Batch Drop-Last Hygiene", "max_points": 20},
            {"criterion": "Clean Modular PyTorch Code", "max_points": 20},
        ],
    },
    {
        "id": "llm-cap-2",
        "module_id": "llm-mod-4",
        "title": "Capstone 2: Causal Multi-Head Attention & 124M GPT-2 Transformer Block",
        "difficulty": "Advanced",
        "estimated_hours": 7,
        "summary": "Implement a vectorized PyTorch MultiHeadAttention module with causal upper-triangular masking, Pre-LayerNorm, GELU feed-forward network, and residual shortcuts matching GPT-2 Small (124M).",
        "deliverables": [
            "MultiHeadAttention projecting d_in -> (num_heads, head_dim) with causal mask buffer",
            "LayerNorm + GELU FeedForward module matching 4x hidden expansion",
            "TransformerBlock with pre-norm residual connections preserving (B, T, d_model)",
        ],
        "starter_template": "import torch\nimport torch.nn as nn\n\nclass CausalMHA(nn.Module):\n    def __init__(self, d_model=768, num_heads=12, context_len=1024, dropout=0.1):\n        super().__init__()\n        assert d_model % num_heads == 0\n        self.num_heads = num_heads\n        self.head_dim = d_model // num_heads\n        self.W_qkv = nn.Linear(d_model, 3 * d_model, bias=False)\n        self.out_proj = nn.Linear(d_model, d_model)\n        self.register_buffer('mask', torch.triu(torch.ones(context_len, context_len), diagonal=1).bool())\n",
        "rubric": [
            {"criterion": "Scaled Dot-Product & Causal Mask Correctness", "max_points": 35},
            {"criterion": "Multi-Head Tensor Reshape & Transpose Safety", "max_points": 25},
            {"criterion": "Pre-Norm Residual & GELU FeedForward Design", "max_points": 25},
            {"criterion": "Parameter Count & Shape Verification", "max_points": 15},
        ],
    },
    {
        "id": "llm-cap-3",
        "module_id": "llm-mod-6",
        "title": "Capstone 3: Alpaca Instruction Fine-Tuning Collate & Decoding Suite",
        "difficulty": "Advanced",
        "estimated_hours": 7,
        "summary": "Construct an end-to-end instruction fine-tuning data collator with dynamic batch padding, ignore_index=-100 masking on padding/prompt tokens, and temperature + top-k response generation.",
        "deliverables": [
            "Alpaca prompt formatter mapping instruction, input, and response fields",
            "Custom collate_fn padding batches and masking trailing pad tokens with -100",
            "Top-k + temperature sampling loop producing fluent instruction responses",
        ],
        "starter_template": "import torch\n\ndef custom_collate(batch, pad_token_id=50256, ignore_index=-100):\n    max_len = max(len(seq) + 1 for seq in batch)\n    inputs_lst, targets_lst = [], []\n    for seq in batch:\n        padded = seq + [pad_token_id] * (max_len - len(seq))\n        inputs = torch.tensor(padded[:-1])\n        targets = torch.tensor(padded[1:])\n        mask = targets == pad_token_id\n        indices = torch.nonzero(mask).squeeze()\n        if indices.numel() > 1:\n            targets[indices[1:]] = ignore_index\n        inputs_lst.append(inputs)\n        targets_lst.append(targets)\n    return torch.stack(inputs_lst), torch.stack(targets_lst)\n",
        "rubric": [
            {"criterion": "Dynamic Batch Padding & -100 Loss Masking", "max_points": 35},
            {"criterion": "Alpaca Prompt Formatting Fidelity", "max_points": 25},
            {"criterion": "Temperature & Top-k Decoding Stability", "max_points": 25},
            {"criterion": "Evaluation Metrics & Ollama Rubric Design", "max_points": 15},
        ],
    },
]

LLM_LESSON_QUIZ_SPECS: Dict[int, QuizSpecTuple] = {
    1: (
        "Why does building a Large Language Model from scratch in PyTorch provide deeper engineering mastery than calling hosted APIs alone?",
        [
            "It exposes every tensor transformation—tokenization, attention masking, normalization, loss calculation, and weight loading—so you can debug, optimize, and adapt models reliably",
            "It avoids needing linear algebra, gradients, or matrix multiplication",
            "It compiles models directly into static HTML without GPUs or CPUs",
            "It replaces all neural weights with fixed regular expressions",
        ],
        0,
        "End-to-End LLM Stack: $\\text{Tokens} \\rightarrow \\text{Embeddings} \\rightarrow \\text{Transformer Blocks} \\rightarrow \\text{Logits } P(x_t \\mid x_{<t})$",
        "Implementing every component from scratch turns black-box Transformer abstractions into concrete, inspectable Python modules.",
        "# Autoregressive objective: predict next token probability distribution\nlogits = model(input_ids)  # shape: (batch, seq_len, vocab_size)",
    ),
    2: (
        "What fundamental training objective turns a raw text corpus into a fluent Large Language Model?",
        [
            "Autoregressive next-token prediction: estimating the conditional probability of token $x_t$ given all preceding context tokens $x_{<t}$",
            "Clustering static CSV rows using Euclidean K-Means centroids",
            "Sorting dictionary keys alphabetically without context order",
            "Memorizing only single-word translations without sequence position",
        ],
        0,
        "Autoregressive Factorization: $P(x_1, \\dots, x_T) = \\prod_{t=1}^{T} P_\\theta(x_t \\mid x_1, \\dots, x_{t-1})$",
        "Predicting the next token at scale forces the network to internalize syntax, world knowledge, and reasoning patterns.",
        "def next_token_probs(logits):\n    return torch.softmax(logits[:, -1, :], dim=-1)",
    ),
    3: (
        "How do Pre-training and Fine-tuning differ in data requirements and objective when building an LLM?",
        [
            "Pre-training learns broad language structure from massive unlabeled text via next-token prediction, whereas fine-tuning adapts those weights on smaller labeled classification or instruction datasets",
            "Pre-training uses only 50 labeled rows while fine-tuning scrapes the entire internet",
            "Fine-tuning deletes all pre-trained weights and resets parameters to zero",
            "Pre-training skips gradient descent completely",
        ],
        0,
        "Two-Phase Paradigm: $\\theta_{\\text{pre}} \\xrightarrow{\\text{unlabeled corpus}} \\theta_{\\text{base}} \\xrightarrow{\\text{labeled tasks}} \\theta_{\\text{fine-tuned}}$",
        "Pre-training builds general representations at high compute cost; fine-tuning steers those representations efficiently toward specialized behavior.",
        "stage_1 = {'data': 'unlabeled_web_books', 'goal': 'next_token_prediction'}\nstage_2 = {'data': 'instruction_pairs', 'goal': 'task_alignment'}",
    ),
    4: (
        "What architectural breakthrough allowed Transformers to replace sequential RNNs for large-scale language modeling?",
        [
            "Self-attention processes all sequence tokens in parallel while directly modeling pairwise dependencies regardless of distance",
            "Transformers process one word per second on a single thread without matrix math",
            "Transformers eliminate all learnable weight matrices",
            "Transformers restrict context windows to two characters",
        ],
        0,
        "Parallel Sequence Mixing: $\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$",
        "Unlike recurrent hidden states that bottleneck long sequences, self-attention connects distant tokens in $O(1)$ path length and parallelizes cleanly on GPUs.",
        "# Parallel matrix multiplication across all T tokens simultaneously\nscores = queries @ keys.transpose(-2, -1)",
    ),
    5: (
        "Which architectural family does GPT-3 belong to, and how does it differ from encoder-decoder models like the original translation Transformer?",
        [
            "GPT-3 is a decoder-only Transformer that stacks causal masked self-attention blocks to generate tokens left-to-right",
            "GPT-3 is an encoder-only model restricted to masked fill-in-the-blank classification",
            "GPT-3 uses convolutional image kernels instead of attention heads",
            "GPT-3 requires separate cross-attention encoders for every word",
        ],
        0,
        "Decoder-Only GPT Family: Causal Self-Attention + MLP Blocks $\\times L$ layers (no encoder cross-attention)",
        "Dropping the encoder and using causal masks lets a unified decoder stack handle pre-training, zero-shot prompting, and few-shot completion.",
        "gpt3_specs = {'architecture': 'decoder_only', 'layers': 96, 'd_model': 12288, 'heads': 96}",
    ),
    6: (
        "What is the canonical 3-stage roadmap for building an LLM from scratch in this course?",
        [
            "Stage 1: Data prep, attention & GPT architecture -> Stage 2: Pre-training & weight loading -> Stage 3: Classification & instruction fine-tuning",
            "Stage 1: Deploy to production -> Stage 2: Delete tokenizer -> Stage 3: Collect raw text",
            "Stage 1: Train Ollama -> Stage 2: Write regex HTML -> Stage 3: Skip pre-training",
            "Only Stage 1 is required because randomly initialized weights solve spam classification",
        ],
        0,
        "3-Stage Build Pipeline: $\\text{Architecture & Data} \\rightarrow \\text{Pre-Training Foundation} \\rightarrow \\text{Task Fine-Tuning}$",
        "Each stage builds directly on the previous one: clean tokenized batches feed the GPT architecture, which is pre-trained and then specialized.",
        "ROADMAP = ['1_data_and_gpt_architecture', '2_pretraining_and_weights', '3_finetuning_and_eval']",
    ),
    7: (
        "When coding a custom regex-based LLM tokenizer from scratch, why add special tokens like `<|unk|>` and `<|endoftext|>`?",
        [
            "To represent unseen vocabulary words cleanly without crashing and to mark hard boundaries between unrelated documents during training",
            "To double the GPU memory usage of every embedding vector",
            "To convert Python integers into floating-point images",
            "To remove all punctuation and spaces permanently",
        ],
        0,
        "Vocabulary Guard: $V_{\\text{ext}} = V_{\\text{corpus}} \\cup \\{\\texttt{<|unk|>}, \\texttt{<|endoftext|>}\\}$",
        "Special control tokens prevent `KeyError` lookups on unknown words and tell the model not to bleed context across separate texts.",
        "def encode_token(tok, vocab):\n    return vocab.get(tok, vocab['<|unk|>'])",
    ),
    8: (
        "How does Byte Pair Encoding (BPE) handle rare or unseen words without needing an `<|unk|>` fallback token?",
        [
            "BPE iteratively merges frequent adjacent byte/character pairs into subword units, falling back smoothly down to individual characters or bytes",
            "BPE truncates every unknown word to an empty string",
            "BPE replaces unknown words with random floating-point timestamps",
            "BPE requires every possible word in every language to exist as a whole word",
        ],
        0,
        "Subword Compression: Base Byte Alphabet $(256) \\xrightarrow{\\text{greedy pair merges}} \\text{Vocab } (50{,}257)$",
        "Because every word can always be decomposed into known subwords or bytes, GPT-2's BPE tokenizer (`tiktoken`) achieves zero out-of-vocabulary failures.",
        "import tiktoken\nenc = tiktoken.get_encoding('gpt2')\nids = enc.encode('unfamiliarization', allowed_special={'<|endoftext|>'})",
    ),
    9: (
        "In a sliding-window PyTorch `DataLoader` for autoregressive pre-training, how is target tensor `y` constructed relative to input tensor `x`?",
        [
            "`y` is the exact same token slice shifted right by one position (`tokens[i+1 : i+max_len+1]`)",
            "`y` is the reversed list of `x` tokens",
            "`y` contains only the single last word of the entire book",
            "`y` is filled with random Gaussian noise",
        ],
        0,
        "Parallel Shifted Supervision: $y_t = x_{t+1} \\quad \\forall t \\in \\{0, \\dots, T-1\\}$",
        "Shifting by one token turns a single sequence of length $T$ into $T$ simultaneous next-token training examples per window.",
        "x = token_ids[i : i + context_len]\ny = token_ids[i + 1 : i + context_len + 1]",
    ),
    10: (
        "What does an `nn.Embedding(vocab_size, emb_dim)` layer actually perform during a forward pass?",
        [
            "It acts as an efficient lookup table returning the trainable `emb_dim`-dimensional row vector corresponding to each integer token ID",
            "It runs a 12-layer convolutional network over ASCII strings",
            "It sorts token IDs in ascending order before returning counts",
            "It computes exact string edit distances between words",
        ],
        0,
        "Embedding Lookup: $e_i = W_E[\\text{id}_i] = \\text{one\\_hot}(\\text{id}_i) W_E \\in \\mathbb{R}^{d}$",
        "Indexing into the embedding weight matrix is mathematically equivalent to one-hot matrix multiplication without allocating sparse one-hot vectors.",
        "tok_emb = nn.Embedding(num_embeddings=50257, embedding_dim=768)\nvectors = tok_emb(torch.tensor([15496, 995]))",
    ),
    11: (
        "Why must Positional Embeddings be added to Token Embeddings before entering self-attention blocks?",
        [
            "Pure self-attention is permutation-equivariant and has no built-in notion of word order, so positional vectors encode where each token sits in the sequence",
            "Positional embeddings remove all semantic meaning from identical words",
            "Without positional embeddings, PyTorch refuses to multiply matrices",
            "Positional embeddings reduce vocabulary size to 10 tokens",
        ],
        0,
        "Order-Aware Input: $H^{(0)}_t = W_E[x_t] + W_P[t], \\quad t \\in \\{0, \\dots, T-1\\}$",
        "Adding position-specific vectors ensures that 'dog bites man' and 'man bites dog' produce distinct internal representations.",
        "pos_ids = torch.arange(seq_len, device=x.device)\ninp_embeds = tok_emb(x) + pos_emb(pos_ids)",
    ),
    12: (
        "When assembling the full LLM data preprocessing pipeline, what happens when `stride` equals `max_length` vs when `stride < max_length`?",
        [
            "Setting `stride == max_length` creates non-overlapping windows with minimal redundancy, while smaller strides create overlapping windows that expose more boundary contexts",
            "`stride == max_length` deletes half of the vocabulary from the tokenizer",
            "`stride < max_length` disables batching in PyTorch DataLoader",
            "Both settings produce identical batches on every dataset",
        ],
        0,
        "Window Coverage: $\\text{Overlap} = \\max(0, L - S)$ where $L=\\text{max\\_length},\\; S=\\text{stride}$",
        "Matching stride to context length prevents duplicate tokens across adjacent chunks and lowers overfitting risk on smaller corpora.",
        "loader = DataLoader(dataset, batch_size=8, shuffle=True, drop_last=True)",
    ),
    13: (
        "What core problem does the Attention Mechanism solve compared to fixed-size RNN hidden-state bottlenecks?",
        [
            "It dynamically computes relevance weights between every pair of tokens so each output aggregates tailored context directly from all relevant earlier tokens",
            "It compresses an entire 10,000-word document into a single scalar integer",
            "It ignores every word except the immediately preceding token",
            "It replaces learned representations with static TF-IDF dictionaries",
        ],
        0,
        "Context Aggregation: $z_i = \\sum_{j} \\alpha_{ij} x_j, \\quad \\sum_j \\alpha_{ij} = 1$",
        "Dynamic attention weighting lets words resolve pronouns, long-range agreements, and technical references accurately across context.",
        "attn_weights = torch.softmax(scores, dim=-1)\ncontext_vec = attn_weights @ values",
    ),
    14: (
        "In the simplified weight-free self-attention implementation, how are attention weights $\\alpha_{ij}$ computed for query token $x^{(i)}$?",
        [
            "Take dot products $x^{(i)} \\cdot x^{(j)}$ against all tokens in the sequence and normalize across keys with `softmax`",
            "Subtract $x^{(i)}$ from $x^{(j)}$ and take the absolute maximum",
            "Multiply all token vectors together element-wise",
            "Assign uniform constant $1/N$ without comparing token similarity",
        ],
        0,
        "Simplified Self-Attention: $\\omega_{ij} = x_i^\\top x_j, \\quad \\alpha_{ij} = \\frac{e^{\\omega_{ij}}}{\\sum_k e^{\\omega_{ik}}}$",
        "Dot products measure directional alignment between token embeddings, and softmax turns raw scores into a normalized probability distribution.",
        "attn_scores = inputs @ inputs.T\nattn_weights = torch.softmax(attn_scores, dim=-1)\ncontext = attn_weights @ inputs",
    ),
    15: (
        "Why do trainable Query ($W_q$), Key ($W_k$), and Value ($W_v$) matrices transform inputs in Scaled Dot-Product Self-Attention, and why divide by $\\sqrt{d_k}$?",
        [
            "$W_q, W_k, W_v$ learn specialized roles for searching, indexing, and payload extraction, while dividing by $\\sqrt{d_k}$ keeps dot-product variance near 1 so softmax gradients do not vanish",
            "Dividing by $\\sqrt{d_k}$ converts negative logits into zero",
            "$W_q, W_k, W_v$ are frozen random constants never updated by backprop",
            "Scaling by $\\sqrt{d_k}$ forces all attention weights to equal 0.5",
        ],
        0,
        "Scaled QKV Attention: $\\text{Attn}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$",
        "Without $1/\\sqrt{d_k}$ scaling, dot-product variance grows linearly with $d_k$, pushing softmax into flat saturated regions with tiny gradients.",
        "d_k = keys.shape[-1]\nattn_scores = (queries @ keys.transpose(-2, -1)) / (d_k ** 0.5)",
    ),
    16: (
        "How does Causal Self-Attention prevent token $t$ from cheating by looking at future tokens $t+1, \\dots, T$ during training?",
        [
            "By filling the upper-triangular entries above the main diagonal of `attn_scores` with `-inf` prior to `softmax`, making future attention weights exactly `0.0`",
            "By zeroing out future weights after softmax without renormalizing rows",
            "By deleting the upper triangle of the embedding matrix",
            "By training only on single-word inputs of length 1",
        ],
        0,
        "Causal Masking: $M_{ij} = -\\infty \\; (j > i) \\implies \\text{softmax}(S + M)_{ij} = 0 \\; \\forall j > i$",
        "Masking with `-inf` before softmax guarantees both zero future leakage and properly normalized weights summing to 1 over past/current tokens.",
        "mask = torch.triu(torch.ones(T, T), diagonal=1).bool()\nscores = scores.masked_fill(mask, float('-inf'))\nweights = torch.softmax(scores, dim=-1)",
    ),
    17: (
        "What is the primary motivation for splitting attention into multiple heads instead of running one single large attention layer?",
        [
            "Multiple heads attend to distinct semantic and syntactic relationships (e.g., coreference, local grammar, long-range dependencies) simultaneously in separate subspaces",
            "Multiple heads force every head to learn identical duplicate matrices",
            "Multi-head attention removes the need for causal masking",
            "Multi-head attention eliminates output projection matrices",
        ],
        0,
        "Multi-Head Subspaces: $\\text{MHA}(X) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h) W_O$",
        "Just as CNNs learn multiple convolutional filters per layer, multiple attention heads capture complementary token interactions concurrently.",
        "# Concatenating h heads of dimension d_head = d_out // num_heads\ncontext = context.transpose(1, 2).contiguous().view(b, t, self.d_out)",
    ),
    18: (
        "In an efficient batched Multi-Head Attention implementation, what tensor reshape-and-transpose sequence turns `(b, T, d_out)` into `(b, num_heads, T, head_dim)`?",
        [
            "`.view(b, T, num_heads, head_dim).transpose(1, 2)` so matrix multiplication batches cleanly over `(b, num_heads)` in parallel",
            "`.view(T, b, head_dim, num_heads).squeeze(0)`",
            "`.flatten().unsqueeze(-1)` before running a Python for-loop over tokens",
            "`.transpose(0, 2)` without splitting `d_out`",
        ],
        0,
        "Vectorized Head Split: $(B, T, h \\cdot d_h) \\xrightarrow{\\text{view}} (B, T, h, d_h) \\xrightarrow{\\text{transpose}(1,2)} (B, h, T, d_h)$",
        "Grouping `(B, h)` as leading batch dimensions lets a single batched `@` matmul compute all heads simultaneously on GPU.",
        "q = self.W_q(x).view(b, t, self.num_heads, self.head_dim).transpose(1, 2)",
    ),
    19: (
        "From a bird's-eye view, which ordered sequence of modules forms a complete GPT-style LLM?",
        [
            "Token + Positional Embeddings -> Dropout -> $N$ stacked TransformerBlocks -> Final LayerNorm -> Linear `out_head` projecting to `vocab_size`",
            "Linear `out_head` -> Raw ASCII strings -> K-Means -> Softmax",
            "Single LayerNorm -> Single GELU -> Embedding lookup",
            "Tokenizer -> SQL Database -> Bidirectional Encoder without Causal Mask",
        ],
        0,
        "GPT Macro Pipeline: $X \\rightarrow \\text{Embed} \\rightarrow [\\text{TransformerBlock}]^{\\times L} \\rightarrow \\text{LN}_f \\rightarrow W_{\\text{head}} \\in \\mathbb{R}^{d \\times V}$",
        "Every GPT variant (124M, 355M, 774M, 1.5B) follows this exact repeating TransformerBlock backbone scaled by depth and width.",
        "gpt2_small_cfg = {'vocab_size': 50257, 'context_length': 1024, 'emb_dim': 768, 'n_heads': 12, 'n_layers': 12}",
    ),
    20: (
        "Why do Transformer architectures use Layer Normalization across the embedding dimension rather than Batch Normalization across the batch dimension?",
        [
            "LayerNorm normalizes each token's feature vector independently of batch size and variable sequence padding, keeping statistics stable even at batch size 1",
            "LayerNorm requires batch sizes of at least 1,024 samples per step",
            "LayerNorm deletes the mean and variance across all sequences and replaces them with zeros",
            "BatchNorm cannot run in PyTorch on floating-point tensors",
        ],
        0,
        "Layer Normalization: $\\text{LN}(x) = \\gamma \\odot \\frac{x - \\mu}{\\sqrt{\\sigma^2 + \\epsilon}} + \\beta$",
        "Normalizing along `dim=-1` makes sequence models invariant to batch size changes during training and single-prompt autoregressive inference.",
        "mean = x.mean(dim=-1, keepdim=True)\nvar = x.var(dim=-1, keepdim=True, unbiased=False)\nnorm_x = (x - mean) / torch.sqrt(var + 1e-5)",
    ),
    21: (
        "What advantage does the GELU (Gaussian Error Linear Unit) activation function offer over hard ReLU inside GPT feed-forward blocks?",
        [
            "GELU is smooth everywhere and permits small negative values rather than hard-zeroing all $x < 0$, improving gradient flow in deep Transformers",
            "GELU outputs strictly binary 0 or 1 integers",
            "GELU forces all positive activations to become negative",
            "GELU replaces matrix multiplications inside attention heads",
        ],
        0,
        "GPT-2 GELU Approx: $\\text{GELU}(x) \\approx 0.5x\\left(1 + \\tanh\\left(\\sqrt{\\frac{2}{\\pi}}(x + 0.044715 x^3)\\right)\\right)$",
        "Smooth differentiability near zero avoids dead ReLU neurons and yields stronger optimization dynamics in large language models.",
        "def gelu(x):\n    return 0.5 * x * (1.0 + torch.tanh(torch.sqrt(torch.tensor(2.0 / torch.pi)) * (x + 0.044715 * torch.pow(x, 3))))",
    ),
    22: (
        "How do residual shortcut connections (`x = x + sublayer(x)`) solve training instability in deep 12-to-96-layer LLMs?",
        [
            "They create an unimpeded gradient highway directly from later layers back to earlier layers, preventing vanishing gradients during backpropagation",
            "They skip computing the forward pass of attention layers completely",
            "They double the embedding dimension after every layer",
            "They replace AdamW optimization with random search",
        ],
        0,
        "Residual Gradient Path: $\\frac{\\partial \\mathcal{L}}{\\partial x_l} = \\frac{\\partial \\mathcal{L}}{\\partial x_{l+1}}\\left(I + \\frac{\\partial F_l}{\\partial x_l}\\right)$",
        "Because the identity term $I$ preserves gradient magnitude across depth, deep Transformer stacks remain trainable without vanishing signals.",
        "# Pre-Norm residual connection pattern\nx = x + self.drop_shortcut(self.att(self.norm1(x)))",
    ),
    23: (
        "Inside a GPT-2 Pre-Norm `TransformerBlock`, in what order are `LayerNorm`, `MultiHeadAttention`, `FeedForward` (4x expansion), and residual additions wired?",
        [
            "`x = x + Drop(MHA(LN1(x)))` followed by `x = x + Drop(FFN(LN2(x)))` where FFN expands `emb_dim -> 4 * emb_dim -> emb_dim`",
            "Apply FFN before token embeddings and skip LayerNorm completely",
            "Apply `softmax` over the FFN output before adding the shortcut",
            "Compress `emb_dim` down to 1 inside the FFN hidden layer",
        ],
        0,
        "Pre-Norm Transformer Block: $x' = x + \\text{MHA}(\\text{LN}_1(x)), \\quad y = x' + \\text{FFN}(\\text{LN}_2(x'))$",
        "The 4x expansion in the MLP sublayer gives the model rich per-token nonlinear capacity after Multi-Head Attention mixes cross-token context.",
        "class FeedForward(nn.Module):\n    def __init__(self, d):\n        super().__init__()\n        self.layers = nn.Sequential(nn.Linear(d, 4 * d), GELU(), nn.Linear(4 * d, d))",
    ),
    24: (
        "How many transformer layers, attention heads, and embedding dimensions characterize the 124M-parameter GPT-2 Small architecture?",
        [
            "12 Transformer blocks, 12 attention heads, 768 embedding dimensions, 1024 context length, and 50,257 BPE vocabulary tokens",
            "2 Transformer blocks, 1 head, 64 embedding dimensions, and 100 tokens",
            "96 Transformer blocks, 96 heads, and 12,288 embedding dimensions",
            "24 convolutional layers and 1,000 ImageNet classes",
        ],
        0,
        "GPT-2 124M Config: $L=12,\\; h=12,\\; d=768,\\; T_{\\max}=1024,\\; |V|=50{,}257$",
        "Note that GPT-2 shares (ties) weights between token embeddings and the output projection (`~124M` total vs `~163M` untied).",
        "total_params = sum(p.numel() for p in model.parameters())",
    ),
    25: (
        "During greedy next-token generation (`generate_text_simple`), how is each newly predicted token fed into the next iteration?",
        [
            "Slice the last `context_size` tokens, take `logits[:, -1, :]`, select `argmax(dim=-1, keepdim=True)`, and concatenate it onto `idx` along `dim=1`",
            "Reset `idx` to an empty tensor after every generated token",
            "Pass all future tokens simultaneously without updating `idx`",
            "Select `argmin` over the vocabulary logits",
        ],
        0,
        "Greedy Autoregressive Loop: $x_{t+1} = \\arg\\max_{v \\in V} \\text{logits}_{t}[v], \\quad x \\leftarrow [x; x_{t+1}]$",
        "Cropping `idx[:, -context_size:]` ensures the sequence never exceeds the model's positional embedding limit during long generations.",
        "idx_cond = idx[:, -context_size:]\nnext_id = torch.argmax(model(idx_cond)[:, -1, :], dim=-1, keepdim=True)\nidx = torch.cat((idx, next_id), dim=1)",
    ),
    26: (
        "How are model logits of shape `(batch, seq_len, vocab_size)` prepared for `torch.nn.functional.cross_entropy`, and how does Perplexity relate to this loss?",
        [
            "Flatten logits to `(batch * seq_len, vocab_size)` and targets to `(batch * seq_len,)`; perplexity is $\\exp(\\text{loss})$, measuring effective vocabulary uncertainty",
            "Average logits across vocabulary dimension before computing MSE",
            "Perplexity equals $\\log(\\text{loss})$ and grows higher as models improve",
            "Cross-entropy requires converting logits into string characters first",
        ],
        0,
        "LLM Loss & Perplexity: $\\mathcal{L} = -\\frac{1}{N}\\sum \\log P(y_i \\mid x_{\\le i}), \\quad \\text{PPL} = e^{\\mathcal{L}}$",
        "Lower cross-entropy (and lower perplexity) indicates the model assigns higher probability to the true next tokens.",
        "loss = torch.nn.functional.cross_entropy(logits.flatten(0, 1), targets.flatten())\nperplexity = torch.exp(loss)",
    ),
    27: (
        "When evaluating an untrained vs pre-training LLM on real book data (such as *The Verdict*), why split the corpus into separate training and validation loaders?",
        [
            "To detect overfitting early—if validation loss rises while training loss keeps falling, the small corpus is being memorized rather than generalizing",
            "Because PyTorch forbids computing cross-entropy on training batches",
            "To permanently discard 90% of the vocabulary tokens",
            "To double the sequence context length automatically",
        ],
        0,
        "Generalization Monitor: Track $\\mathcal{L}_{\\text{train}}$ vs $\\mathcal{L}_{\\text{val}}$ under `model.eval()` + `torch.no_grad()`",
        "Periodic validation checks confirm whether weight updates improve unseen text modeling rather than pure memorization.",
        "model.eval()\nwith torch.no_grad():\n    val_loss = calc_loss_loader(val_loader, model, device)",
    ),
    28: (
        "Inside the PyTorch pre-training loop, what exact three-call sequence updates weights on every mini-batch?",
        [
            "`optimizer.zero_grad()` -> `loss.backward()` -> `optimizer.step()` (paired with `model.train()`)",
            "`loss.backward()` -> `model.eval()` -> `optimizer.zero_grad()`",
            "`optimizer.step()` -> `torch.no_grad()` -> `loss.backward()`",
            "Only `loss.item()` without calling `backward()`",
        ],
        0,
        "PyTorch Optimization Step: $\\text{Clear Grads} \\rightarrow \\nabla_\\theta \\mathcal{L} \\rightarrow \\theta \\leftarrow \\text{AdamW}(\\theta, \\nabla_\\theta \\mathcal{L})$",
        "Zeroing gradients before `loss.backward()` prevents unintended gradient accumulation across independent mini-batches.",
        "optimizer.zero_grad()\nloss = calc_loss_batch(input_batch, target_batch, model, device)\nloss.backward()\noptimizer.step()",
    ),
    29: (
        "How does Temperature Scaling (`logits / T`) reshape the next-token probability distribution prior to `multinomial` sampling?",
        [
            "$T < 1$ sharpens peaks toward deterministic high-probability tokens, while $T > 1$ flattens the distribution to increase diversity and creativity",
            "$T < 1$ makes every token in the vocabulary equally likely",
            "$T > 1$ forces deterministic `argmax` selection",
            "Temperature scaling modifies the model weights permanently on disk",
        ],
        0,
        "Temperature Softmax: $P_T(v) = \\frac{\\exp(z_v / T)}{\\sum_{u} \\exp(z_u / T)}$",
        "Combining temperature scaling with `torch.multinomial` breaks repetitive greedy loops while preserving controllable randomness.",
        "scaled_logits = logits / temperature\nprobs = torch.softmax(scaled_logits, dim=-1)\nnext_id = torch.multinomial(probs, num_samples=1)",
    ),
    30: (
        "Why combine Top-$k$ sampling with temperature scaling instead of sampling from all 50,257 vocabulary tokens directly?",
        [
            "Masking all logits outside the top-$k$ candidates to `-inf` prevents rare low-probability tail tokens from derailing coherence",
            "Top-$k$ sampling deletes the top $k$ best tokens and picks from the worst tail",
            "Top-$k$ sets $k=0$ so no tokens can ever be sampled",
            "Top-$k$ replaces attention masks with constant ones",
        ],
        0,
        "Top-$k$ Truncation: Keep largest $k$ logits; set $z_v = -\\infty$ for $z_v < z_{(k)}$ before softmax",
        "Restricting the sampling pool to the $k$ most plausible tokens balances creative variety against factual/syntactic coherence.",
        "top_logits, _ = torch.topk(logits, top_k)\nmin_val = top_logits[:, -1:]\nlogits = torch.where(logits < min_val, torch.tensor(float('-inf')), logits)",
    ),
    31: (
        "What is the recommended PyTorch pattern for checkpointing and resuming LLM model + AdamW optimizer state?",
        [
            "Save `{'model_state_dict': model.state_dict(), 'optimizer_state_dict': optimizer.state_dict()}` via `torch.save` and restore via `load_state_dict`",
            "Serialize only the raw Python docstring of the class",
            "Save only the last predicted word string into a `.txt` file",
            "Pickle the entire CUDA driver binary",
        ],
        0,
        "Checkpoint Contract: Persist both $\\theta$ (`model_state_dict`) and AdamW moments $m_t, v_t$ (`optimizer_state_dict`)",
        "Saving AdamW's adaptive momentum buffers alongside model weights avoids training instability spikes when resuming long runs.",
        "torch.save({'model_state_dict': model.state_dict(), 'optimizer_state_dict': optimizer.state_dict()}, 'model_and_optimizer.pth')",
    ),
    32: (
        "When loading OpenAI's official GPT-2 weights into our custom `GPTModel` from scratch, what subtle shape adjustment is needed for linear layers?",
        [
            "OpenAI's TensorFlow weights store Conv1D/Dense matrices as `(in_features, out_features)`, whereas PyTorch `nn.Linear` expects transposed `(out_features, in_features)` weights",
            "OpenAI weights must be multiplied by zero before loading",
            "PyTorch `nn.Linear` uses 5D tensors for weights",
            "Token embeddings must be truncated to 10 tokens",
        ],
        0,
        "Framework Weight Alignment: $W_{\\text{PyTorch}} = W_{\\text{TF}}^\\top$ plus splitting fused `c_attn` into $W_q, W_k, W_v$",
        "Transposing linear weights and splitting OpenAI's concatenated `c_attn` tensor lets our scratch model inherit full pre-trained fluency immediately.",
        "# Split fused QKV projection along the last axis and transpose for nn.Linear\nq_w, k_w, v_w = np.split(params['blocks'][b]['attn']['c_attn']['w'], 3, axis=-1)",
    ),
    33: (
        "What are the two most common paradigms for fine-tuning a pre-trained foundational LLM?",
        [
            "Classification fine-tuning (adapting the model to predict fixed task labels like spam/ham) and Instruction fine-tuning (teaching it to follow diverse user instructions)",
            "Tokenizer deletion and weight randomization",
            "Image segmentation and audio compression only",
            "Hardware soldering and BIOS flashing",
        ],
        0,
        "Fine-Tuning Branches: $\\text{Base GPT} \\rightarrow \\{\\text{Task Classifier Head},\\; \\text{Instruction Assistant}\\}$",
        "Classification locks output logits to $C$ task classes, while instruction fine-tuning retains the full vocabulary head to generate open-ended helpful answers.",
        "finetune_modes = {'classification': 'N_classes_head', 'instruction': 'full_vocab_lm_head'}",
    ),
    34: (
        "When preparing a spam classification `DataLoader` over SMS messages of varying lengths, how do we batch sequences cleanly into rectangular tensors?",
        [
            "Pad shorter token sequences up to `max_length` (using `<|endoftext|>` ID `50256`) and balance class counts before splitting train/val/test",
            "Drop every message longer than 1 character",
            "Concatenate all SMS labels into one giant sentence without separators",
            "Shuffle labels independently from their text messages",
        ],
        0,
        "Balanced Classification Prep: Undersample majority class $\\rightarrow$ Pad sequences to $L_{\\max}$ with `50256`",
        "Balancing skewed spam datasets prevents trivial majority-class bias, while uniform padding enables fast batched forward passes.",
        "encoded = encoded[:max_len] + [pad_token_id] * max(0, max_len - len(encoded))",
    ),
    35: (
        "How do we adapt GPT-2's architecture for binary spam classification without retraining the entire backbone from scratch?",
        [
            "Freeze early layers, replace `out_head` (`768 -> 50257`) with `nn.Linear(768, 2)`, and unfreeze the final `TransformerBlock`, `final_norm`, and new classification head",
            "Freeze the output head and randomize all 12 attention blocks",
            "Remove causal masking and LayerNorm completely",
            "Change vocabulary size to 2 tokens in the tokenizer",
        ],
        0,
        "Transfer Head Swap: $\\text{out\\_head}: \\mathbb{R}^{d} \\to \\mathbb{R}^{2}$ + unfreeze last block & `final_norm`",
        "Selective unfreezing lets the final layers adapt high-level semantic features to the classification boundary with minimal compute.",
        "for p in model.parameters(): p.requires_grad = False\nmodel.out_head = nn.Linear(768, 2)\nfor p in model.trf_blocks[-1].parameters(): p.requires_grad = True",
    ),
    36: (
        "In a causal GPT classification model, why extract `logits[:, -1, :]` (the last non-padding token representation) as the input to the classification loss?",
        [
            "Because of causal masking, the final token is the only position that has attended to all preceding tokens in the sequence",
            "Because earlier tokens do not have embeddings",
            "Because `logits[:, 0, :]` contains the future answer from the dataset",
            "Because PyTorch only allows indexing `-1` on 3D tensors",
        ],
        0,
        "Causal Summary Vector: $h_T$ attends over $\\{x_1, \\dots, x_T\\} \\implies \\hat{y} = \\text{softmax}(W_{\\text{cls}} h_T)$",
        "Under causal attention, the rightmost position aggregates full sequence context, making it ideal for sequence-level classification.",
        "logits = model(input_batch)[:, -1, :]  # shape: (batch_size, num_classes)\nloss = torch.nn.functional.cross_entropy(logits, target_batch)",
    ),
    37: (
        "What structure does the Alpaca prompt template use to format datasets for Instruction Fine-tuning?",
        [
            "Structured sections (`### Instruction:`, optional `### Input:`, and `### Response:`) so the LLM cleanly separates task directives from target answers",
            "Comma-separated raw integers without headers",
            "Binary PNG pixels encoded in base64",
            "SQL `CREATE TABLE` statements around every word",
        ],
        0,
        "Alpaca Template: `Below is an instruction... ### Instruction: ... ### Input: ... ### Response: ...`",
        "Consistent prompt delimiters teach the base model when to stop reading user context and begin generating the assistant response.",
        "def format_input(entry):\n    base = f\"Below is an instruction that describes a task.\\n\\n### Instruction:\\n{entry['instruction']}\"\n    return base + (f\"\\n\\n### Input:\\n{entry['input']}\" if entry['input'] else '')",
    ),
    38: (
        "In instruction fine-tuning batch collation, why replace trailing padding token targets with `ignore_index=-100` (while keeping the very first EOS token)?",
        [
            "PyTorch's `cross_entropy(..., ignore_index=-100)` skips masked padding positions so the model learns when to emit one `<|endoftext|>` stop token without wasting loss on repeated pad tokens",
            "`-100` forces the model to output negative token IDs at inference time",
            "Replacing targets with `-100` disables backpropagation on real response words",
            "PyTorch crashes unless all targets are negative",
        ],
        0,
        "Loss Masking: Keep first `EOS` target (`50256`); mask extra pads with `-100` ($\\mathcal{L}_{\\text{ignore}}=-100$)",
        "Keeping one end-of-sequence target teaches the model to stop cleanly, while `-100` ignores variable-length padding noise.",
        "mask = targets == pad_token_id\nindices = torch.nonzero(mask).squeeze()\nif indices.numel() > 1:\n    targets[indices[1:]] = -100",
    ),
    39: (
        "Why wrap `custom_collate_fn` with `functools.partial(..., allowed_max_length=1024, device=device)` when creating instruction `DataLoader`s?",
        [
            "To bake in device placement and context-length truncation cleanly while keeping PyTorch's single-argument `collate_fn(batch)` signature",
            "To disable multi-batch iteration in PyTorch",
            "To convert every dataset split into an empty list",
            "To remove padding dynamically at evaluation time",
        ],
        0,
        "Dynamic Batch Padding: Pad only to $\\min(\\max_{\\text{batch}} |s|, L_{\\max})$ per batch instead of always 1,024",
        "Per-batch dynamic padding avoids wasted compute on short instruction pairs while capping outliers at the model's 1,024-token limit.",
        "from functools import partial\ncollate_fn = partial(custom_collate_fn, device=device, allowed_max_length=1024)",
    ),
    40: (
        "Why start instruction fine-tuning from a larger pre-trained checkpoint (such as GPT-2 Medium 355M) rather than GPT-2 124M or random weights?",
        [
            "Instruction following requires broad world knowledge and nuanced reasoning already encoded in larger pre-trained weights before alignment begins",
            "GPT-2 355M requires zero tokenization or embeddings",
            "Smaller models cannot compute cross-entropy loss",
            "Randomly initialized weights follow Alpaca prompts immediately without training",
        ],
        0,
        "Capacity Scaling: $355\\text{M}$ ($24$ layers, $d=1024$, $16$ heads) dramatically outperforms $124\\text{M}$ on instruction following",
        "Instruction fine-tuning aligns existing latent knowledge rather than teaching language from scratch, so stronger base checkpoints yield much better responses.",
        "BASE_CONFIG = {'vocab_size': 50257, 'context_length': 1024, 'emb_dim': 1024, 'n_layers': 24, 'n_heads': 16}",
    ),
    41: (
        "During the instruction fine-tuning training loop, why compute initial train/val loss before Epoch 1 and track losses over just 1–2 epochs with AdamW?",
        [
            "Comparing pre-training vs post-epoch losses quantifies alignment gain while limiting epochs prevents catastrophic forgetting or overfitting on ~1,100 instruction pairs",
            "Running 1,000 epochs guarantees zero hallucination on unseen prompts",
            "Initial loss measurement resets all pre-trained OpenAI weights to zero",
            "AdamW skips updating the output projection layer",
        ],
        0,
        "Low-Epoch Alignment: Small LR (`5e-5`), Weight Decay (`0.1`), 2 Epochs preserve base fluency while adopting response style",
        "Over-training on small instruction datasets degrades general fluency; concise controlled updates produce sharp, instruction-aligned outputs.",
        "optimizer = torch.optim.AdamW(model.parameters(), lr=5e-5, weight_decay=0.1)",
    ),
    42: (
        "How does automated LLM-as-a-judge evaluation via a local Ollama model (e.g. Llama 3) score fine-tuned responses?",
        [
            "It sends the instruction, reference answer, and fine-tuned model output to an open-weight local judge model via Ollama's HTTP API to assign a 0–100 rubric score",
            "It counts only the number of spaces in the generated text",
            "It checks whether the response matches byte-for-byte with SHA-256 hashes",
            "It requires uploading private weights to a paid browser extension",
        ],
        0,
        "Local LLM-as-a-Judge: `POST http://localhost:11434/api/chat` grades `(instruction, reference, model_output) -> score`",
        "Semantic judge grading scales evaluation across hundreds of test instructions where exact string match fails to capture valid paraphrasing.",
        "payload = {'model': 'llama3', 'messages': [{'role': 'user', 'content': judge_prompt}], 'stream': False}",
    ),
    43: (
        "In the complete end-to-end summary of building LLMs from scratch, which triad connects data, architecture, and adaptation into a working assistant?",
        [
            "BPE Tokenization & Embeddings -> Causal Multi-Head Transformer Pre-Training -> Supervised Classification & Alpaca Instruction Fine-Tuning",
            "Static HTML Parsing -> SQL Joins -> Random Forest Classification",
            "BatchNorm Images -> CNN Pooling -> Greedy K-Means",
            "Manual Regex Rules -> No Training Loop -> Unmasked Future Tokens",
        ],
        0,
        "Complete LLM Synthesis: $\\text{BPE + DataLoader} \\rightarrow \\text{Causal MHA GPT-2} \\rightarrow \\text{Pretrain + SFT + Judge Eval}$",
        "Mastering all three pillars equips you to build, inspect, pre-train, fine-tune, and benchmark custom language models from first principles.",
        "# Full lifecycle verified from raw text to evaluated assistant\npipeline = ['bpe_tokenize', 'causal_mha_gpt', 'pretrain_loss', 'sft_alpaca', 'ollama_eval']",
    ),
}

LLM_FINAL_EXAM_ORDERS: List[int] = [
    2, 3, 4, 6, 7, 8, 9, 11, 14, 15,
    16, 18, 20, 21, 22, 24, 26, 28, 29, 30,
    32, 35, 36, 38, 42,
]


@lru_cache(maxsize=1)
def get_llm_course_catalog() -> Dict[str, Any]:
    return build_course_catalog(
        course_id=LLM_COURSE_ID,
        course_title=LLM_COURSE_TITLE,
        playlist_id=LLM_PLAYLIST_ID,
        playlist_url=LLM_PLAYLIST_URL,
        instructor=LLM_INSTRUCTOR,
        thumbnail_url=LLM_THUMBNAIL_URL,
        playlist_filename="llm_playlist_data.json",
        modules=LLM_MODULES,
        quiz_specs=LLM_LESSON_QUIZ_SPECS,
        id_prefix="llm",
        curriculum_label="Building LLMs from Scratch Academy",
        capstone_projects=LLM_CAPSTONE_PROJECTS,
        concept_heading="Transformer Math & PyTorch Architecture",
        takeaway_guidance="Verify tensor shapes (B, T, d_model), causal mask boundaries, and loss ignore_index=-100 alignment at every stage.",
    )


def get_llm_lesson_by_id(lesson_id: str) -> Optional[Dict[str, Any]]:
    return find_lesson_in_catalog(get_llm_course_catalog(), lesson_id)


def get_llm_quiz_bank(include_answers: bool = False) -> List[Dict[str, Any]]:
    return filter_quiz_bank_from_catalog(get_llm_course_catalog(), include_answers=include_answers)


def get_llm_final_exam_questions(include_answers: bool = False) -> List[Dict[str, Any]]:
    return select_exam_questions_from_catalog(
        get_llm_course_catalog(),
        LLM_FINAL_EXAM_ORDERS,
        include_answers=include_answers,
    )

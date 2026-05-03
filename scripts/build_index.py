"""
================================================================
UTAS Academic Hub — PDF Indexer (RAG Preprocessor)
File: scripts/build_index.py

PURPOSE:
    Reads all PDF files in ../policy,regulations/
    Extracts text, splits into chunks, builds a searchable JSON index.
    Output: ../data/knowledge_base.json

HOW TO RUN:
    pip install pdfplumber
    python scripts/build_index.py

WHEN TO RE-RUN:
    Whenever you add a new PDF to the policy,regulations/ folder.
================================================================
"""

import json
import os
import re
import sys

try:
    import pdfplumber
except ImportError:
    print("❌ Run: pip install pdfplumber")
    sys.exit(1)

# ── CONFIG ──────────────────────────────────────────────────
PDF_DIR   = os.path.join(os.path.dirname(__file__), "..", "policy,regulations")
OUT_FILE  = os.path.join(os.path.dirname(__file__), "..", "data", "knowledge_base.json")
CHUNK_SIZE    = 600   # characters per chunk
CHUNK_OVERLAP = 120   # overlap between chunks (so no info is cut at the edge)
MIN_CHUNK     = 80    # ignore chunks shorter than this (usually garbage)
# ────────────────────────────────────────────────────────────

def clean(text):
    """Remove weird characters, collapse whitespace."""
    text = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', '', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r'[ \t]{2,}', ' ', text)
    return text.strip()

def split_chunks(text, size=CHUNK_SIZE, overlap=CHUNK_OVERLAP):
    """Split text into overlapping chunks."""
    chunks = []
    start = 0
    while start < len(text):
        end = start + size
        chunk = text[start:end].strip()
        if len(chunk) >= MIN_CHUNK:
            chunks.append(chunk)
        start += size - overlap
    return chunks

def detect_lang(text):
    """Rough language detection."""
    arabic_chars = sum(1 for c in text if '\u0600' <= c <= '\u06ff')
    ratio = arabic_chars / max(len(text), 1)
    if ratio > 0.4:
        return "ar"
    elif ratio > 0.1:
        return "bilingual"
    return "en"

def process_pdfs():
    if not os.path.isdir(PDF_DIR):
        print(f"❌ Folder not found: {PDF_DIR}")
        sys.exit(1)

    pdfs = [f for f in os.listdir(PDF_DIR) if f.lower().endswith(".pdf")]
    if not pdfs:
        print("❌ No PDF files found.")
        sys.exit(1)

    all_chunks = []
    chunk_id   = 0
    errors     = []

    for filename in sorted(pdfs):
        path = os.path.join(PDF_DIR, filename)
        print(f"📄 Processing: {filename}")
        try:
            with pdfplumber.open(path) as pdf:
                full_text = ""
                for i, page in enumerate(pdf.pages):
                    t = page.extract_text()
                    if t:
                        full_text += f"\n[صفحة {i+1}]\n" + t

            full_text = clean(full_text)
            if len(full_text) < MIN_CHUNK:
                print(f"   ⚠️  Skipping (no text extracted)")
                continue

            lang   = detect_lang(full_text)
            chunks = split_chunks(full_text)

            for chunk in chunks:
                all_chunks.append({
                    "id":     chunk_id,
                    "source": filename,
                    "lang":   lang,
                    "text":   chunk
                })
                chunk_id += 1

            print(f"   ✅ {len(chunks)} chunks | lang={lang}")

        except Exception as e:
            errors.append(filename)
            print(f"   ❌ Error: {e}")

    # Build output
    output = {
        "version":     "1.0",
        "built_at":    __import__('datetime').datetime.now().isoformat(),
        "total_chunks": len(all_chunks),
        "sources":     list(set(c["source"] for c in all_chunks)),
        "chunks":      all_chunks
    }

    os.makedirs(os.path.dirname(OUT_FILE), exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print(f"\n✅ Done! {len(all_chunks)} chunks from {len(pdfs) - len(errors)} files")
    print(f"📦 Saved to: {OUT_FILE}")
    if errors:
        print(f"⚠️  Failed files: {errors}")

if __name__ == "__main__":
    process_pdfs()

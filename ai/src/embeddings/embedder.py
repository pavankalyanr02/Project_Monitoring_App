import numpy as np
class Embedder:
    """Lazy sentence-transformers wrapper; no model is downloaded until used."""
    def __init__(self, model_name: str = "all-MiniLM-L6-v2", model=None): self.model_name, self.model = model_name, model
    def embed(self, texts: list[str]) -> np.ndarray:
        if self.model is None:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer(self.model_name)
        return np.asarray(self.model.encode(texts, normalize_embeddings=True, batch_size=128, show_progress_bar=False), dtype="float32")

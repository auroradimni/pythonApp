import io
import base64
import fastapi
import fastapi.middleware.cors
from pydantic import BaseModel
from pypdf import PdfReader

app = fastapi.FastAPI()

app.add_middleware(
    fastapi.middleware.cors.CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ExtractRequest(BaseModel):
    pdf_base64: str

@app.get("/")
async def root():
    return {"message": "PDF Chat API", "docs": "/docs"}


@app.get("/")
async def root():
    return {"message": "PDF Chat API", "docs": "/docs"}


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/extract")
async def extract_pdf(request: ExtractRequest) -> dict[str, str | int]:
    """Extract text content from a PDF file."""
    # Decode base64 PDF
    pdf_bytes = base64.b64decode(request.pdf_base64)
    
    # Open PDF with pypdf
    pdf_stream = io.BytesIO(pdf_bytes)
    reader = PdfReader(pdf_stream)
    
    # Extract text from all pages
    text_content = []
    for page_num, page in enumerate(reader.pages):
        text = page.extract_text()
        if text and text.strip():
            text_content.append(f"--- Page {page_num + 1} ---\n{text}")
    
    full_text = "\n\n".join(text_content)
    num_pages = len(reader.pages)
    
    return {
        "text": full_text,
        "pages": num_pages,
        "characters": len(full_text)
    }

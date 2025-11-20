# SmartBarangay Auto-Fill - AI Agent Instructions

## Project Overview
Minimal AI-powered document processing app for Philippine barangay forms. Auto-fills PDF forms by extracting data from ID documents using Alibaba Cloud's Qwen AI models.

**Architecture**: FastAPI backend + React SPA (no authentication, no database)

## Development Workflow

### Backend (FastAPI)
```powershell
cd backend
.\.venv\Scripts\activate.bat
python -m uvicorn app.main:app --reload --port 8000
```

### Frontend (React + Vite)
```powershell
cd frontend
npm run dev  # Runs on port 5173
```

**Critical**: Backend runs on port 8000, frontend on 5173. CORS is wide-open (`allow_origins=["*"]`) for development.

## Key Architecture Patterns

### 1. Service Layer Pattern
All business logic lives in `backend/app/services/`:
- `ai_service.py`: Qwen VL integration (uses OpenAI-compatible API)
- `pdf_form_service.py`: PDF manipulation with PyPDFForm
- `pdf_mapping_service.py`: Maps extracted AI data to PDF form fields

**Example**: AI extraction flow:
```python
# 1. Call ai_service to extract from ID
fields = await extract_fields_from_document(document_path)  
# 2. Map to form schema
mapped = await map_extracted_data_to_form_fields(fields, form_fields)
# 3. Fill PDF
output = fill_pdf_form(template_path, mapped)
```

### 2. Qwen API Integration (OpenAI-Compatible)
Uses OpenAI client with custom base URL:
```python
client = OpenAI(
    api_key=settings.QWEN_API_KEY,
    base_url="https://dashscope-intl.aliyuncs.com/compatible-mode/v1"
)
# Models: qwen-vl-max (vision), qwen-plus (LLM)
```

**Image handling**: Supports both URLs and local files (base64-encoded). See `ai_service.py:encode_image_to_base64()`.

### 3. API Structure
Single router in `api/v1/test.py`:
- `/api/test/pdf/auto-fill`: Main auto-fill endpoint (multipart form data)
- `/api/test/pdf/download/{filename}`: Download filled PDF

**Versioning**: All routes prefixed with `/api`.

### 4. Configuration Pattern
Environment variables loaded via `pydantic-settings`:
```python
# backend/app/core/config.py
QWEN_API_KEY, QWEN_API_ENDPOINT
```

**Frontend env**: `VITE_API_BASE_URL` for API endpoint (defaults to `http://localhost:8000/api`).

## Critical Conventions

### PDF Form Handling
- PyPDFForm requires exact field name matching
- Use `get_pdf_form_fields()` to discover fillable fields before mapping
- Field validation in `validate_and_prepare_field_data()` identifies missing required fields

### Frontend
- Single-page React app (no routing)
- Axios for API calls
- Tailwind CSS for styling

## Testing/Debugging
- Test data in `backend/test_data/` (sample IDs, JSON fixtures)
- Test endpoint at `/api/test/pdf/auto-fill`
- Use `test_pdf.py` for local PDF form testing

## Common Pitfalls
1. **Qwen API failures**: Check `QWEN_API_KEY` is set. Model expects low temperature (0.15) for consistent extraction.
2. **PDF field mapping**: AI-extracted field names (e.g., `full_name`) may not match PDF field names (e.g., `name_field`). Use `pdf_mapping_service.py` for translation.
3. **File paths**: Use absolute paths for PDF/image processing. Windows paths work fine with Python's `pathlib`.


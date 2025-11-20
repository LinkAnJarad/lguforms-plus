# 🇵🇭 SmartBarangay Auto-Fill

AI-powered barangay form auto-filling application using Alibaba Cloud's Qwen Vision & Language Models.

## ✨ Features

- **Document Data Extraction**: Upload ID cards, birth certificates, or other documents to extract structured information using Qwen VL (vision-language model)
- **Intelligent Field Mapping**: AI automatically maps extracted data to PDF form fields using Qwen LLM
- **Auto-Fill PDF Forms**: Automatically populate barangay forms (clearance, certificates, etc.) with extracted data
- **Manual Override**: Fill in any missing fields manually before downloading
- **Download Filled PDFs**: Get your completed forms instantly

## 🏗️ Architecture

### Backend (FastAPI)
- **AI Extraction**: Qwen VL Max for document OCR and data extraction
- **Field Mapping**: Qwen Plus for intelligent field-to-form mapping
- **PDF Processing**: PyPDFForm for filling PDF forms
- **API**: RESTful endpoints for auto-fill workflow

### Frontend (React + TypeScript)
- **Single-Page App**: Simple, focused UI for form auto-filling
- **File Uploads**: Support for PDF forms and document images
- **Real-time Results**: Display extracted data, mappings, and filled fields
- **Responsive Design**: Tailwind CSS for modern, mobile-friendly interface

## 🚀 Quick Start

### Prerequisites
- Python 3.10+


## 📖 How to Use

1. **Open the app** at `http://localhost:5173`
2. **Upload PDF Form**: Select a fillable PDF form template (e.g., barangay clearance form)
3. **Upload Document**: Select an ID card, birth certificate, or other document image
4. **Click Auto-Fill**: The AI will:
   - Extract data from your document
   - Map fields to the PDF form
   - Auto-fill the form with available data
5. **Fill Missing Fields**: Manually enter any data that couldn't be extracted
6. **Download PDF**: Get your completed form

## 🛠️ API Endpoints

### `POST /api/test/pdf/auto-fill`
Auto-fill a PDF form from a document image.

**Request:**
- `pdf_form`: PDF form file (multipart/form-data)
- `document`: Document image file (multipart/form-data)

**Response:**
```json
{
  "filled_pdf_path": "path/to/filled.pdf",
  "extracted_data": {
    "full_name": "Juan Dela Cruz",
    "date_of_birth": "1990-01-15",
    ...
  },
  "mappings": [...],
  "filled_fields": {...},
  "missing_fields": ["purpose", "valid_until"],
  "message": "PDF filled with 8 fields. 2 fields need manual input."
}
```

### `GET /api/test/pdf/download/{filename}`
Download a filled PDF file.

## 🧠 AI Models Used

- **qwen-vl-max**: Vision-language model for document data extraction
- **qwen-plus**: Advanced LLM for intelligent field mapping

## 📁 Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI app entry point
│   ├── core/
│   │   └── config.py        # Environment configuration
│   ├── services/
│   │   ├── ai_service.py    # Qwen AI integration
│   │   ├── pdf_form_service.py       # PDF manipulation
│   │   └── pdf_mapping_service.py    # Field mapping logic
│   └── api/v1/
│       └── test.py          # Auto-fill endpoints
├── requirements.txt
└── .env

frontend/
├── src/
│   ├── App.tsx              # Main auto-fill UI
│   ├── main.tsx
│   └── styles/
│       └── index.css        # Tailwind styles
├── package.json
└── vite.config.ts
```

## 🔧 Configuration

### Backend Environment Variables
- `QWEN_API_KEY`: Your Alibaba Cloud Qwen API key
- `QWEN_API_ENDPOINT`: Qwen API endpoint (default: Alibaba international endpoint)

### Frontend Environment Variables
Create `.env` in `frontend/`:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## 🎯 Use Cases

- **Barangay Clearance**: Auto-fill from resident ID
- **Certificate of Residency**: Extract address from utility bills
- **Business Permits**: Populate from business registration documents
- **Indigency Certificates**: Fill from family records

## 📝 Notes

- PDF forms must have fillable form fields (not flattened PDFs)
- Supported document formats: JPG, PNG, WEBP, GIF
- AI extraction accuracy depends on document quality and clarity
- Missing fields can always be filled manually

## 🤝 Contributing

This is a minimal, focused implementation. To extend functionality:
1. Add support for more document types in `ai_service.py`
2. Improve field mapping logic in `pdf_mapping_service.py`
3. Add form templates in `backend/test_data/`

## 📄 License

MIT License

---

**Powered by Alibaba Cloud Qwen AI** 🚀


# SmartBarangay Auto-Fill - Quick Reference

## 🚀 Start Commands

### Backend
```powershell
cd backend
.\.venv\Scripts\activate.bat
python -m uvicorn app.main:app --reload --port 8000
```

### Frontend
```powershell
cd frontend
npm run dev
```

**Access**: http://localhost:5173

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/test/pdf/auto-fill` | Auto-fill PDF from document |
| `GET` | `/api/test/pdf/download/{filename}` | Download filled PDF |
| `GET` | `/` | API info |
| `GET` | `/docs` | Swagger API docs |

---

## 🔧 Environment Variables

### Backend (`.env` in `backend/`)
```env
QWEN_API_KEY=sk-xxxxxxxxxxxxx
QWEN_API_ENDPOINT=https://dashscope-intl.aliyuncs.com/compatible-mode/v1
```

### Frontend (`.env` in `frontend/`)
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

---

## 📦 Dependencies

### Backend (Python)
- **FastAPI**: Web framework
- **Uvicorn**: ASGI server
- **OpenAI**: Qwen API client
- **PyPDFForm**: PDF manipulation
- **Pillow**: Image processing
- **Pydantic**: Settings & validation

### Frontend (Node.js)
- **React**: UI framework
- **Vite**: Build tool
- **Axios**: HTTP client
- **Tailwind CSS**: Styling
- **TypeScript**: Type safety

---

## 🏗️ Project Structure

```
backend/
├── app/
│   ├── main.py           # FastAPI app
│   ├── core/
│   │   └── config.py     # Environment config
│   ├── services/
│   │   ├── ai_service.py           # Qwen AI
│   │   ├── pdf_form_service.py     # PDF filling
│   │   └── pdf_mapping_service.py  # Field mapping
│   └── api/v1/
│       └── test.py       # Auto-fill endpoints

frontend/
├── src/
│   ├── App.tsx           # Main UI
│   ├── main.tsx          # Entry point
│   └── styles/
│       └── index.css     # Tailwind styles
```

---

## 🧠 AI Models

| Model | Purpose |
|-------|---------|
| `qwen-vl-max` | Document data extraction |
| `qwen-plus` | Field mapping |

---

## ⚡ Workflow

1. **Upload** PDF form + document image
2. **Extract** data using Qwen VL
3. **Map** fields using Qwen LLM
4. **Fill** PDF automatically
5. **Review** extracted data
6. **Manual** input for missing fields
7. **Download** completed PDF

---

## 🐛 Troubleshooting

### Backend won't start
```powershell
# Check .env file exists
Test-Path backend\.env

# Verify API key
Get-Content backend\.env
```

### Frontend can't connect
```powershell
# Check backend is running
curl http://localhost:8000

# Check browser console for errors
```

### Dependencies issues
```powershell
# Backend
cd backend
pip install -r requirements.txt --force-reinstall

# Frontend
cd frontend
rm -r node_modules
npm install
```

---

## 📝 Common Tasks

### Add new PDF field mapping
Edit: `backend/app/services/pdf_mapping_service.py`

### Change AI prompts
Edit: `backend/app/services/ai_service.py`

### Update UI styling
Edit: `frontend/src/App.tsx` (Tailwind classes)

### Test extraction locally
```powershell
cd backend
python test_data/test_pdf.py
```

---

## 🔗 Useful Links

- **Qwen API Docs**: https://help.aliyun.com/zh/dashscope/
- **PyPDFForm Docs**: https://pypi.org/project/PyPDFForm/
- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/

---

**Version**: 1.0.0 (Minimal)  
**Last Updated**: 2025-11-20

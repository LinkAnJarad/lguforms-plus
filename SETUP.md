# SmartBarangay Auto-Fill - Quick Setup Guide

## Prerequisites

✅ Python 3.10 or higher  
✅ Node.js 18 or higher  
✅ Alibaba Cloud account with Qwen API access

## Step 1: Get Qwen API Key

1. Go to [Alibaba Cloud DashScope](https://dashscope.console.aliyun.com/)
2. Create an API key
3. Copy your API key

## Step 2: Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
.\.venv\Scripts\activate.bat

# Install dependencies
pip install -r requirements.txt

# Create .env file
New-Item -Path .env -ItemType File
```

Add the following to `backend/.env`:
```env
QWEN_API_KEY=your_api_key_here
QWEN_API_ENDPOINT=https://dashscope-intl.aliyuncs.com/compatible-mode/v1
```

## Step 3: Frontend Setup

```powershell
# Open new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install
```

## Step 4: Run the Application

**Terminal 1 - Backend:**
```powershell
cd backend
.\.venv\Scripts\activate.bat
python -m uvicorn app.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

## Step 5: Access the App

Open your browser and go to: **http://localhost:5173**

## Testing

1. Upload a fillable PDF form
2. Upload a document image (ID card, etc.)
3. Click "Auto-Fill PDF with AI"
4. Review extracted data
5. Download filled PDF

## Troubleshooting

**Backend won't start:**
- Check if `.env` file exists in `backend/` directory
- Verify `QWEN_API_KEY` is set correctly

**Frontend can't connect to backend:**
- Ensure backend is running on port 8000
- Check browser console for errors

**PDF extraction fails:**
- Verify Qwen API key is valid
- Check that PDF has fillable form fields
- Ensure document image is clear and readable

## Common Issues

**Module not found errors:**
```powershell
# Reinstall dependencies
cd backend
pip install -r requirements.txt --force-reinstall
```

**Port already in use:**
```powershell
# Use different port for backend
uvicorn app.main:app --reload --port 8001

# Update frontend .env
# VITE_API_BASE_URL=http://localhost:8001/api
```

---

Need help? Check the main [README.md](README.md) for more details.

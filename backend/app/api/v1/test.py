from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
import tempfile
from pathlib import Path
from typing import Dict, Any, List

from ...services.ai_service import extract_fields_from_document, merge_document_data
from ...services.pdf_form_service import get_pdf_form_fields, fill_pdf_form, validate_and_prepare_field_data
from ...services.pdf_mapping_service import map_extracted_data_to_form_fields

router = APIRouter()


class TestExtractRequest(BaseModel):
    test_file: str  # Name of test file in test_data directory


@router.post("/test/extract-upload")
async def test_extract_upload(file: UploadFile = File(...)):
    """
    Test endpoint: Upload an image and extract fields using Qwen VL.
    """
    # Save uploaded file temporarily
    try:
        suffix = Path(file.filename or "upload.jpg").suffix
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp_file:
            content = await file.read()
            tmp_file.write(content)
            tmp_path = tmp_file.name
        
        # Extract fields
        fields = await extract_fields_from_document(tmp_path)
        
        # Clean up temp file
        os.unlink(tmp_path)
        
        return {
            "filename": file.filename,
            "extracted_fields": fields
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Extraction failed: {str(e)}")


@router.post("/test/extract-sample")
async def test_extract_sample(payload: TestExtractRequest):
    """
    Test endpoint: Extract from a sample file in test_data directory.
    """
    # Get absolute path to backend root
    from ...core.config import settings
    backend_root = Path(__file__).parent.parent.parent.parent
    test_data_dir = backend_root / "test_data"
    
    file_path = test_data_dir / payload.test_file
    
    if not file_path.exists():
        raise HTTPException(
            status_code=404,
            detail=f"Test file not found: {payload.test_file}. Available files: {[f.name for f in test_data_dir.iterdir() if f.is_file()]}"
        )
    
    # Extract fields
    fields = await extract_fields_from_document(str(file_path.absolute()))
    
    return {
        "test_file": payload.test_file,
        "extracted_fields": fields
    }


@router.get("/test/list-samples")
async def list_test_samples():
    """List available test sample files."""
    backend_root = Path(__file__).parent.parent.parent.parent
    test_data_dir = backend_root / "test_data"
    
    if not test_data_dir.exists():
        return {"samples": [], "message": "test_data directory not found"}
    
    samples = [
        {
            "name": f.name,
            "size": f.stat().st_size,
            "type": f.suffix
        }
        for f in test_data_dir.iterdir()
        if f.is_file() and f.suffix.lower() in ['.jpg', '.jpeg', '.png', '.txt', '.gif', '.webp']
    ]
    
    return {"samples": samples}


class AutoFillRequest(BaseModel):
    pdf_form_name: str  # Name of PDF form in test_data
    

class ManualFillRequest(BaseModel):
    pdf_form_name: str
    manual_fields: Dict[str, Any]


@router.post("/test/pdf/get-fields")
async def get_pdf_fields(payload: AutoFillRequest):
    """
    Get all fillable fields from a PDF form.
    """
    backend_root = Path(__file__).parent.parent.parent.parent
    test_data_dir = backend_root / "test_data"
    pdf_path = test_data_dir / payload.pdf_form_name
    
    if not pdf_path.exists():
        raise HTTPException(status_code=404, detail=f"PDF form not found: {payload.pdf_form_name}")
    
    try:
        fields = get_pdf_form_fields(str(pdf_path))
        return {"fields": fields, "pdf_form": payload.pdf_form_name}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/test/pdf/auto-fill")
async def auto_fill_pdf(
    pdf_form: UploadFile = File(..., description="PDF form template"),
    documents: List[UploadFile] = File(..., description="Document images to extract data from")
):
    """
    Auto-fill a PDF form by:
    1. Extracting data from multiple uploaded document images
    2. Merging the extracted data using AI
    3. Getting PDF form fields
    4. Mapping merged data to form fields
    5. Returning data for finalization
    """
    temp_doc_paths = []
    try:
        # Save PDF form temporarily
        pdf_suffix = Path(pdf_form.filename or "form.pdf").suffix
        with tempfile.NamedTemporaryFile(delete=False, suffix=pdf_suffix) as pdf_tmp:
            pdf_content = await pdf_form.read()
            pdf_tmp.write(pdf_content)
            pdf_tmp_path = pdf_tmp.name

        # Save all document images temporarily
        for document in documents:
            doc_suffix = Path(document.filename or "doc.jpg").suffix
            with tempfile.NamedTemporaryFile(delete=False, suffix=doc_suffix) as doc_tmp:
                doc_content = await document.read()
                doc_tmp.write(doc_content)
                temp_doc_paths.append(doc_tmp.name)
        
        # Step 1: Extract data from each document
        all_extracted_data = []
        for doc_path in temp_doc_paths:
            extracted = await extract_fields_from_document(doc_path)
            if "error" not in extracted:
                all_extracted_data.append(extracted)
        
        if not all_extracted_data:
            raise HTTPException(status_code=500, detail="Extraction failed for all documents.")
            
        # Step 2: Merge extracted data using AI
        merged_data = await merge_document_data(all_extracted_data)

        # Step 3: Get PDF form fields
        form_fields = get_pdf_form_fields(pdf_tmp_path)
        
        # Step 4: Use AI to map merged data to form fields
        mapping_result = await map_extracted_data_to_form_fields(merged_data, form_fields)
        
        filled_fields = mapping_result.get("filled_fields", {})
        missing_fields = mapping_result.get("missing_fields", [])
        mappings = mapping_result.get("mappings", [])
        
        # Return result with original PDF filename for later merging
        return {
            "original_pdf_filename": Path(pdf_tmp_path).name,
            "extracted_data": merged_data,
            "mappings": mappings,
            "filled_fields": filled_fields,
            "missing_fields": missing_fields,
            "message": f"PDF auto-filled with {len(filled_fields)} fields from {len(documents)} documents. {len(missing_fields)} fields require manual input."
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Auto-fill failed: {str(e)}")
    finally:
        # Clean up all temporary document files
        for path in temp_doc_paths:
            if os.path.exists(path):
                os.unlink(path)


@router.post("/test/pdf/complete-fill")
async def complete_pdf_fill(payload: ManualFillRequest):
    """
    Complete PDF filling with manually provided fields.
    Used after auto-fill when some fields are missing.
    """
    backend_root = Path(__file__).parent.parent.parent.parent
    test_data_dir = backend_root / "test_data"
    pdf_path = test_data_dir / payload.pdf_form_name
    
    if not pdf_path.exists():
        raise HTTPException(status_code=404, detail=f"PDF form not found: {payload.pdf_form_name}")
    
    try:
        # Fill PDF with manual fields
        output_pdf_path = fill_pdf_form(str(pdf_path), payload.manual_fields)
        
        return FileResponse(
            output_pdf_path,
            media_type="application/pdf",
            filename=f"filled_{payload.pdf_form_name}"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/test/pdf/download/{temp_filename}")
async def download_filled_pdf(temp_filename: str):
    """
    Download a temporarily stored filled PDF.
    """
    # For security, only allow files from temp directory
    temp_dir = Path(tempfile.gettempdir())
    file_path = temp_dir / temp_filename
    
    if not file_path.exists() or not file_path.is_file():
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        str(file_path),
        media_type="application/pdf",
        filename=f"filled_form.pdf"
    )


class FinalizeFillRequest(BaseModel):
    original_pdf_filename: str
    filled_fields: Dict[str, Any]
    manual_fields: Dict[str, Any]


@router.post("/test/pdf/finalize")
async def finalize_pdf_fill(payload: FinalizeFillRequest):
    """
    Finalize PDF by merging AI-filled and manually-filled fields.
    """
    temp_dir = Path(tempfile.gettempdir())
    pdf_path = temp_dir / payload.original_pdf_filename
    
    if not pdf_path.exists():
        raise HTTPException(status_code=404, detail="Original PDF form not found. It may have expired.")
        
    try:
        # Merge AI and manual fields. Manual fields take precedence.
        all_fields = {**payload.filled_fields, **payload.manual_fields}
        
        # Get all fields from the original PDF to validate against
        form_fields = get_pdf_form_fields(str(pdf_path))
        
        valid_data, _ = validate_and_prepare_field_data(all_fields, form_fields)
        
        # Fill the original PDF with the merged data
        output_pdf_path = fill_pdf_form(str(pdf_path), valid_data)
        
        return FileResponse(
            output_pdf_path,
            media_type="application/pdf",
            filename=f"final_filled_form_{payload.original_pdf_filename}"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to finalize PDF: {str(e)}")

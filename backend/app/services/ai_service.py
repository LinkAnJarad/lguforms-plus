import os
import base64
from typing import Dict
from openai import OpenAI
from ..core.config import settings


def get_qwen_client() -> OpenAI:
    """Get OpenAI client configured for Qwen API."""
    return OpenAI(
        api_key=settings.QWEN_API_KEY,
        base_url=settings.QWEN_API_ENDPOINT or "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    )


def encode_image_to_base64(image_path: str) -> str:
    """Encode an image file to base64."""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode("utf-8")


async def extract_fields_from_document(document_url: str) -> Dict:
    """
    Extract fields from a document using Qwen VL.
    For local files, pass absolute path. For remote, pass URL.
    """
    # Check if it's a local file or URL
    if document_url.startswith("http://") or document_url.startswith("https://"):
        # Remote image URL
        image_content = {"type": "image_url", "image_url": {"url": document_url}}
    else:
        # Local file - encode to base64
        if not os.path.exists(document_url):
            return {"error": f"File not found: {document_url}"}
        
        # Determine MIME type
        ext = os.path.splitext(document_url)[1].lower()
        mime_map = {
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
            ".png": "image/png",
            ".gif": "image/gif",
            ".webp": "image/webp"
        }
        mime_type = mime_map.get(ext, "image/jpeg")
        
        base64_image = encode_image_to_base64(document_url)
        image_content = {
            "type": "image_url",
            "image_url": {"url": f"data:{mime_type};base64,{base64_image}"}
        }
    
    try:
        client = get_qwen_client()
        
        # Create extraction prompt
        prompt = """Extract all information from this document. 
        Focus on:
        - Full name
        - ID number
        - Date of birth
        - Address
        - Sex/Gender
        - All other relevant personal information
        
        Return the information in JSON format with keys: full_name, id_number, date_of_birth, address, sex, and any other fields you find.
        If a field is not present, use null."""
        
        completion = client.chat.completions.create(
            model="qwen3-vl-flash", 
            messages=[
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        image_content
                    ]
                }
            ],
            temperature=0.15,  # Low temperature for consistent extraction
        )
        
        # Parse response
        response_text = completion.choices[0].message.content
        
        # Try to extract JSON from response
        import json
        import re
        
        # Look for JSON in code blocks or raw JSON
        json_match = re.search(r'```(?:json)?\s*({.*?})\s*```', response_text, re.DOTALL)
        if json_match:
            extracted_data = json.loads(json_match.group(1))
        else:
            # Try to parse as raw JSON
            try:
                extracted_data = json.loads(response_text)
            except json.JSONDecodeError:
                # Fallback: return the raw text
                extracted_data = {"raw_text": response_text}
        
        return extracted_data
        
    except Exception as e:
        return {"error": str(e)}


async def merge_document_data(all_data: list[dict]) -> dict:
    """
    Merge data from multiple documents using Qwen AI for intelligent conflict resolution.
    """
    if not all_data:
        return {}
    if len(all_data) == 1:
        return all_data[0]
        
    try:
        client = get_qwen_client()
        
        prompt = f"""You are a data merging expert. You will be given a JSON array of data objects, each extracted from a different document. Your task is to intelligently merge them into a single, clean JSON object.

INSTRUCTIONS:
1.  Combine all information into a single, comprehensive record.
2.  If different documents provide different values for the same field (e.g., slightly different addresses), choose the most complete and likely correct one.
3.  If one document provides a full name and another provides parts of it (first, last), combine them correctly.
4.  Remove any null or empty values if a more complete value is available in another object.
5.  The final output should be a single JSON object.

DATA TO MERGE:
{json.dumps(all_data, indent=2)}

Return ONLY the final merged JSON object.
"""

        completion = client.chat.completions.create(
            model="qwen-plus",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that outputs valid JSON only."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.1,
        )
        
        response_text = completion.choices[0].message.content
        
        import json
        import re
        
        json_match = re.search(r'```(?:json)?\s*(\{.*?\})\s*```', response_text, re.DOTALL)
        if json_match:
            merged_data = json.loads(json_match.group(1))
        else:
            merged_data = json.loads(response_text)
            
        return merged_data
        
    except Exception as e:
        # Fallback to a simple merge
        merged = {}
        for data in all_data:
            for key, value in data.items():
                if value is not None and value != "":
                    merged[key] = value
        return merged

import json

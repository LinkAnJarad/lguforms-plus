import { useState } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

interface MappingField {
  field: string;
  value: string;
}

interface Mapping {
  type: string;
  field?: string;
  value?: string;
  fields?: MappingField[];
  form_mapping: {
    type: string;
    field?: string;
    value?: string;
    fields?: MappingField[];
  };
}

interface AutoFillResult {
  original_pdf_filename: string;
  extracted_data: Record<string, any>;
  mappings: Mapping[];
  filled_fields: Record<string, any>;
  missing_fields: string[];
  message: string;
}

function App() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [documentFiles, setDocumentFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AutoFillResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [manualFields, setManualFields] = useState<Record<string, string>>({});

  const handleAutoFill = async () => {
    if (!pdfFile || documentFiles.length === 0) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("pdf_form", pdfFile);
      documentFiles.forEach((file) => {
        formData.append("documents", file);
      });

      const res = await axios.post(`${API_BASE_URL}/test/pdf/auto-fill`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(res.data);
      
      // Initialize manual fields for missing fields
      const missing = res.data.missing_fields || [];
      const initialManual: Record<string, string> = {};
      missing.forEach((field: string) => {
        initialManual[field] = "";
      });
      setManualFields(initialManual);
      
    } catch (err: any) {
      setError(err.response?.data?.detail || "Auto-fill failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!result) return;

    try {
      const payload = {
        original_pdf_filename: result.original_pdf_filename,
        filled_fields: result.filled_fields,
        manual_fields: manualFields,
      };

      const response = await axios.post(`${API_BASE_URL}/test/pdf/finalize`, payload, {
        responseType: "blob",
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `final_filled_form_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to download final PDF");
    }
  };

  const updateManualField = (field: string, value: string) => {
    setManualFields(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            LGUForms+
          </h1>
          <p className="text-gray-600">
            AI-powered LGU form auto-filling using Qwen Vision & Language Models
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* PDF Form Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition">
              <h2 className="font-semibold text-lg mb-3 flex items-center">
                <span className="text-2xl mr-2">📄</span>
                1. Upload PDF Form
              </h2>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {pdfFile && (
                <p className="text-sm text-green-600 mt-2 font-medium">
                  ✓ {pdfFile.name}
                </p>
              )}
            </div>

            {/* Document Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-400 transition">
              <h2 className="font-semibold text-lg mb-3 flex items-center">
                <span className="text-2xl mr-2">🪪</span>
                2. Upload Documents
              </h2>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setDocumentFiles(Array.from(e.target.files || []))}
                className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
              {documentFiles.length > 0 && (
                <div className="mt-2 space-y-1">
                  {documentFiles.map((file) => (
                    <p key={file.name} className="text-sm text-green-600 font-medium">
                      ✓ {file.name}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Auto-Fill Button */}
          <button
            onClick={handleAutoFill}
            disabled={!pdfFile || documentFiles.length === 0 || loading}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-700 hover:to-indigo-700 transition shadow-md"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing with AI...
              </span>
            ) : (
              "🤖 Auto-Fill PDF with AI"
            )}
          </button>

          {/* Error Display */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-red-800 font-semibold flex items-center">
                <span className="text-xl mr-2">⚠️</span>
                Error
              </p>
              <p className="text-red-700 mt-1">{error}</p>
            </div>
          )}

          {/* Results Display */}
          {result && (
            <div className="mt-6 space-y-6">
              {/* Success Message */}
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="text-green-800 font-semibold flex items-center">
                  <span className="text-xl mr-2">✓</span>
                  {result.message}
                </p>
              </div>

              {/* Extracted Data */}
              <div className="border rounded-lg p-6 bg-gray-50">
                <h3 className="font-semibold text-lg mb-4 flex items-center">
                  <span className="text-xl mr-2">📊</span>
                  Extracted from Document
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {Object.entries(result.extracted_data).map(([key, value]) => (
                    <div key={key} className="bg-white p-3 rounded border">
                      <span className="text-gray-500 text-sm block">{key}</span>
                      <span className="font-medium text-gray-800">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Field Mappings */}
              {result.mappings.length > 0 && (
                <div className="border rounded-lg p-6 bg-blue-50">
                  <h3 className="font-semibold text-lg mb-4 flex items-center">
                    <span className="text-xl mr-2">🔗</span>
                    AI Field Mappings
                  </h3>
                  <div className="space-y-2">
                    {result.mappings.map((mapping, idx) => (
                      <div key={idx} className="p-3 bg-white rounded border text-sm">
                        {mapping.type === "single" ? (
                          <div className="flex items-center">
                            <span className="font-medium text-blue-700">{mapping.field}</span>
                            <span className="mx-2 text-gray-400">→</span>
                            {mapping.form_mapping.type === "multiple" ? (
                              <span className="text-green-700">
                                {mapping.form_mapping.fields?.map(f => f.field).join(", ")}
                              </span>
                            ) : (
                              <span className="font-medium text-green-700">
                                {mapping.form_mapping.field}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <span className="text-blue-700">
                              {mapping.fields?.map(f => f.field).join(" + ")}
                            </span>
                            <span className="mx-2 text-gray-400">→</span>
                            <span className="font-medium text-green-700">
                              {mapping.form_mapping.field}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Filled Fields */}
              <div className="border rounded-lg p-6 bg-green-50">
                <h3 className="font-semibold text-lg mb-4 flex items-center">
                  <span className="text-xl mr-2">✅</span>
                  Auto-Filled Fields ({Object.keys(result.filled_fields).length})
                </h3>
                <div className="grid md:grid-cols-3 gap-3">
                  {Object.entries(result.filled_fields).map(([field, value]) => (
                    <div key={field} className="p-3 bg-white rounded border">
                      <div className="text-gray-500 text-xs mb-1">{field}</div>
                      <div className="font-medium text-gray-800">{String(value)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Fields - Manual Input */}
              {result.missing_fields.length > 0 && (
                <div className="border-2 border-yellow-400 rounded-lg p-6 bg-yellow-50">
                  <h3 className="font-semibold text-lg mb-4 text-yellow-800 flex items-center">
                    <span className="text-xl mr-2">⚠️</span>
                    Missing Fields ({result.missing_fields.length}) - Please Fill Manually
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {result.missing_fields.map((field) => (
                      <div key={field}>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {field}
                        </label>
                        <input
                          type="text"
                          value={manualFields[field] || ""}
                          onChange={(e) => updateManualField(field, e.target.value)}
                          className="border-2 border-gray-300 rounded-lg w-full p-3 focus:border-yellow-500 focus:outline-none"
                          placeholder={`Enter ${field}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Download Button */}
              <button
                onClick={handleDownloadPdf}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition shadow-md"
              >
                📥 Download Filled PDF
              </button>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500">
          <h3 className="font-bold text-lg mb-4 text-gray-800">📖 How it works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Upload a fillable PDF form template (barangay clearance, certificate, etc.)</li>
            <li>Upload a document image containing personal information (ID, birth certificate, etc.)</li>
            <li>Qwen VL AI extracts structured data from your document</li>
            <li>Qwen LLM intelligently maps extracted fields to the PDF form fields</li>
            <li>The PDF is automatically filled with available data</li>
            <li>Any missing fields are shown for manual input</li>
            <li>Download your completed PDF form</li>
          </ol>
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-600">
              <strong className="text-gray-800">AI Technology:</strong> Powered by Alibaba Cloud Qwen Models
            </p>
            <ul className="text-xs text-gray-500 mt-2 space-y-1">
              <li>• <strong>qwen-vl-max:</strong> Vision-language model for document data extraction</li>
              <li>• <strong>qwen-plus:</strong> Advanced LLM for intelligent field mapping</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;


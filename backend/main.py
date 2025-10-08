from fastapi import FastAPI, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv
import os
import PyPDF2
from docx import Document
import io

# Load environment variables
load_dotenv()

# Configure Google Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-pro')

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://0.0.0.0:3000"],  # Add your frontend URLs
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["*"]
)

async def extract_text_from_pdf(file: bytes) -> str:
    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing PDF: {str(e)}")

async def extract_text_from_docx(file: bytes) -> str:
    try:
        doc = Document(io.BytesIO(file))
        text = ""
        for paragraph in doc.paragraphs:
            text += paragraph.text + "\n"
        return text
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing DOCX: {str(e)}")

@app.post("/analyze")
async def analyze_resume(resume: UploadFile):
    if not resume.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    file_extension = resume.filename.lower().split(".")[-1]
    if file_extension not in ["pdf", "docx"]:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")

    content = await resume.read()
    
    # Extract text based on file type
    if file_extension == "pdf":
        text = await extract_text_from_pdf(content)
    else:
        text = await extract_text_from_docx(content)

    # Prepare prompt for Gemini
    prompt = f"""
    Analyze this resume and provide detailed feedback on:
    1. Overall structure and formatting
    2. Content clarity and effectiveness
    3. Key strengths and accomplishments
    4. Areas for improvement
    5. Missing important sections or information
    6. Grammar and language usage

    Resume content:
    {text}

    Please provide specific, actionable feedback that will help improve the resume.
    """

    try:
        response = model.generate_content(prompt)
        analysis = response.text
        return {"analysis": analysis}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")

@app.get("/")
async def root():
    return {"message": "Resume Analyzer API is running"}
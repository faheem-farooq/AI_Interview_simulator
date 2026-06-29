import os
from pydantic import BaseModel
from typing import List
from google import genai
from google.genai import types
from fastapi import HTTPException, status
from dotenv import load_dotenv

class AIQuestionListSchema(BaseModel):
    questions: List[str]

load_dotenv()
ai_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_interview_questions(role: str, experience: int, difficulty: str) -> List[str]:
    prompt = (
        f"Generate exactly 10 interview questions for a candidate applying for a '{role}' position. "
        f"The experience tier is '{experience} years' and target difficulty is '{difficulty}'. "
        f"Make the questions highly technical, contextual, and realistic."
    )

    try:
        response = ai_client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AIQuestionListSchema,

        ),
        )

        validated_data = AIQuestionListSchema.model_validate_json(response.text)
        return validated_data.questions
    except Exception as e:
        raise HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail=f"Error generating interview questions: {str(e)}"
    )

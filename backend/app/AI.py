import os
from pydantic import BaseModel
from typing import List
from google import genai
from google.genai import types
from fastapi import HTTPException, status
from dotenv import load_dotenv

class AIQuestionListSchema(BaseModel):
    questions: List[str]

class AIAnswerEvaluationSchema(BaseModel):
    score: int
    feedback: str

class AIAnswerEvaluationListSchema(BaseModel):
    evaluations: List[AIAnswerEvaluationSchema]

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

def evaluate_interview_answers(role: str, experience: int, difficulty: str, qa_pairs: List[dict]) -> List[AIAnswerEvaluationSchema]:
    numbered_pairs = "\n\n".join(
        f"Q{i + 1}: {pair['question']}\nA{i + 1}: {pair['answer'] or '(no answer provided)'}"
        for i, pair in enumerate(qa_pairs)
    )

    prompt = (
        f"You are a technical interviewer evaluating a candidate for a '{role}' position "
        f"with '{experience} years' of experience at '{difficulty}' difficulty. "
        f"Score each answer below from 0 to 10 based on technical accuracy, depth, and clarity. "
        f"A blank or 'no answer provided' response must score 0. "
        f"Give a short (1-2 sentence) feedback explaining the score and what was missing or done well. "
        f"Return exactly {len(qa_pairs)} evaluations, in the same order as the questions below.\n\n"
        f"{numbered_pairs}"
    )

    try:
        response = ai_client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AIAnswerEvaluationListSchema,
            ),
        )

        validated_data = AIAnswerEvaluationListSchema.model_validate_json(response.text)
        return validated_data.evaluations
    except Exception as e:
        raise HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail=f"Error evaluating interview answers: {str(e)}"
    )

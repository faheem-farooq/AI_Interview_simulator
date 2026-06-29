from typing import List
from database import Base, engine, get_session
from fastapi import FastAPI, HTTPException, status, Depends
from pydantic import BaseModel, EmailStr, ConfigDict
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, Integer, String, select
from sqlalchemy.ext.asyncio import AsyncSession
from security import hash_password, verify_password
from AI import generate_interview_questions

app = FastAPI(title="AI interview platform")

@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

class UserModel(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    email: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    password: Mapped[str] = mapped_column(String(255), nullable=False)

    interviews: Mapped[List["InterviewModel"]] = relationship(back_populates="owner", cascade="all, delete-orphan")

class InterviewModel(Base):
    __tablename__ = "interviews"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    role: Mapped[str] = mapped_column(String(100), nullable=False)
    experience: Mapped[int] = mapped_column(Integer, nullable=False)
    difficulty: Mapped[str] = mapped_column(String(30), nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="scheduled")

    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)

    owner: Mapped["UserModel"] = relationship(back_populates="interviews")
    questions: Mapped[List["QuestionModel"]] = relationship(back_populates="interview", cascade="all, delete-orphan")


class QuestionModel(Base):
    __tablename__ = "questions"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    interview_id: Mapped[int] = mapped_column(Integer, ForeignKey("interviews.id", ondelete="CASCADE"), nullable=False)
    question_text: Mapped[str] = mapped_column(String(1000), nullable=False)
    order_index: Mapped[int] = mapped_column(Integer, nullable=False)  
    
    interview: Mapped["InterviewModel"] = relationship(back_populates="questions")

class UserRegistrationRequest(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLoginRequest(BaseModel):
    username: str
    password: str

class InterviewCreationRequest(BaseModel):
    role: str
    experience: int
    difficulty: str
    user_id: int

class InterviewResponse(BaseModel):
    id: int
    role: str
    experience: int
    difficulty: str
    status: str
    user_id: int
    model_config = ConfigDict(from_attributes=True)

    class Config:
        from_attributes = True

@app.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(user: UserRegistrationRequest, db: AsyncSession = Depends(get_session)):
    query = await db.execute(select(UserModel).where(UserModel.email == user.email))
    existing_user = query.scalar_one_or_none()
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
    
    secure_password = hash_password(user.password)
    
    new_user = UserModel(username=user.username, email=user.email, password=secure_password)
    db.add(new_user)
    await db.flush()

    return new_user

@app.post("/login")
async def login_user(user: UserLoginRequest, db: AsyncSession = Depends(get_session)):
    query = await db.execute(select(UserModel).where(UserModel.username == user.username))
    existing_user = query.scalar_one_or_none()
    if not existing_user or not verify_password(user.password, existing_user.password):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return {"message": "User logged in successfully", "username": existing_user.username}

@app.post("/interview", response_model=InterviewResponse, status_code=status.HTTP_201_CREATED)
async def create_interview(interview_data: InterviewCreationRequest, db: AsyncSession = Depends(get_session)):

    user_check = await db.execute(select(UserModel).where(UserModel.id == interview_data.user_id))
    if not user_check.scalar_one_or_none():
        raise HTTPException(status_code=404, detail="The assigned user_id does not exist")
    
    new_interview = InterviewModel(
        role=interview_data.role,
        experience=interview_data.experience,
        difficulty=interview_data.difficulty,
        user_id=interview_data.user_id 
    )
    
    
    db.add(new_interview)
    
    
    await db.flush()

    questions_list = generate_interview_questions(
        role=new_interview.role,
        experience=new_interview.experience,
        difficulty=new_interview.difficulty
    )

    
    db_questions_batch = []
    for index, text in enumerate(questions_list):
        db_question = QuestionModel(
            interview_id=new_interview.id,
            question_text=text,
            order_index=index + 1
        )
        db_questions_batch.append(db_question)
    
    db.add_all(db_questions_batch)
    await db.flush()

    # 5. Extract the first question safely and return the response
    first_question_str = db_questions_batch[0].question_text

    return {
        "interview_id": new_interview.id,
        "role": new_interview.role,
        "experience": new_interview.experience,
        "difficulty": new_interview.difficulty,
        "first_question": first_question_str
    }
    
    
    return new_interview

@app.get("/interview/{id}", response_model=InterviewResponse, status_code=status.HTTP_200_OK)
async def get_interview(id: int, db: AsyncSession = Depends(get_session)):
    
    query = await db.execute(select(InterviewModel).where(InterviewModel.id == id))
    interview_record = query.scalar_one_or_none()
    
    
    if not interview_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Interview with ID {id} not found"
        )
        
    
    return interview_record


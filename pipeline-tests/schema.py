from pydantic import BaseModel, EmailStr, ValidationError

class Pessoa(BaseModel):
    id: int
    nome: str
    idade: int
    email: EmailStr
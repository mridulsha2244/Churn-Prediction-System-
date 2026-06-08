from pydantic import BaseModel
from typing import Dict, Any, List
from .customer import CustomerCreate

class SinglePredictionRequest(BaseModel):
    customer_id: str = None
    features: CustomerCreate = None

class PredictionResponse(BaseModel):
    churn_probability: float
    risk_tier: str
    shap_values: Dict[str, float]
    recommendations: List[str]

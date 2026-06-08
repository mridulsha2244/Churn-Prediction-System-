from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import json

from app.db.session import get_db
from app.models.customer import Customer
from app.schemas.prediction import SinglePredictionRequest, PredictionResponse
from app.services.prediction import prediction_service
from app.services.recommendation import recommendation_engine

router = APIRouter()

@router.post("/single", response_model=PredictionResponse)
def predict_single(req: SinglePredictionRequest, db: Session = Depends(get_db)):
    features = {}
    
    if req.customer_id:
        customer = db.query(Customer).filter(Customer.id == req.customer_id).first()
        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")
        # Convert SQLAlchemy model to dict, exclude internal fields
        features = {c.name: getattr(customer, c.name) for c in customer.__table__.columns}
    elif req.features:
        features = req.features.dict()
    else:
        raise HTTPException(status_code=400, detail="Must provide customer_id or features")
        
    # Get ML Prediction
    try:
        prediction_result = prediction_service.predict_single(features)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
        
    # Get AI Recommendations
    recommendations = recommendation_engine.generate_recommendations(
        features, 
        prediction_result['risk_tier']
    )
    
    return PredictionResponse(
        churn_probability=prediction_result['churn_probability'],
        risk_tier=prediction_result['risk_tier'],
        shap_values=prediction_result['shap_values'],
        recommendations=recommendations
    )

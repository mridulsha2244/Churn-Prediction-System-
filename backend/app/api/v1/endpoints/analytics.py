from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.session import get_db
from app.models.customer import Customer

router = APIRouter()

@router.get("/kpis")
def get_dashboard_kpis(db: Session = Depends(get_db)):
    total_customers = db.query(func.count(Customer.id)).scalar()
    # Assuming current_churn_status holds boolean (True=Churned)
    churned_customers = db.query(func.count(Customer.id)).filter(Customer.current_churn_status == True).scalar()
    
    churn_rate = (churned_customers / total_customers) if total_customers > 0 else 0
    
    total_mrr = db.query(func.sum(Customer.monthly_charges)).filter(Customer.current_churn_status != True).scalar() or 0
    
    return {
        "total_customers": total_customers,
        "churn_rate": round(churn_rate, 4),
        "total_mrr": float(total_mrr)
    }

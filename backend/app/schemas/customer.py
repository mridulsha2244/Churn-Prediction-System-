from pydantic import BaseModel, Field
from enum import Enum
from typing import Optional

class ContractType(str, Enum):
    MONTH_TO_MONTH = "Month-to-month"
    ONE_YEAR = "One year"
    TWO_YEAR = "Two year"

class InternetType(str, Enum):
    DSL = "DSL"
    FIBER = "Fiber optic"
    NO = "No"

class PaymentMethod(str, Enum):
    ELECTRONIC_CHECK = "Electronic check"
    MAILED_CHECK = "Mailed check"
    BANK_TRANSFER = "Bank transfer (automatic)"
    CREDIT_CARD = "Credit card (automatic)"

class CustomerBase(BaseModel):
    gender: str = Field(pattern="^(Male|Female)$")
    senior_citizen: bool = False
    partner: bool = False
    dependents: bool = False
    tenure_months: int = Field(ge=0)
    phone_service: bool = True
    multiple_lines: str = "No"
    internet_service_type: InternetType
    online_security: str = "No"
    online_backup: str = "No"
    device_protection: str = "No"
    tech_support: str = "No"
    streaming_tv: str = "No"
    streaming_movies: str = "No"
    contract_type: ContractType
    paperless_billing: bool = False
    payment_method: PaymentMethod
    monthly_charges: float = Field(gt=0)
    total_charges: float = 0.0

class CustomerCreate(CustomerBase):
    id: str # IBM Telco ID

class CustomerResponse(CustomerBase):
    id: str
    current_churn_status: Optional[bool] = None
    churn_probability: Optional[float] = None
    risk_tier: Optional[str] = None

    class Config:
        orm_mode = True

class CustomerUpdate(CustomerBase):
    pass

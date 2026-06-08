from sqlalchemy import Column, String, Boolean, Integer, Numeric, DateTime, Enum, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum
from ..db.session import engine
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class ContractEnum(str, enum.Enum):
    MONTH_TO_MONTH = "Month-to-month"
    ONE_YEAR = "One year"
    TWO_YEAR = "Two year"

class InternetEnum(str, enum.Enum):
    DSL = "DSL"
    FIBER = "Fiber optic"
    NO = "No"

class PaymentEnum(str, enum.Enum):
    ELECTRONIC_CHECK = "Electronic check"
    MAILED_CHECK = "Mailed check"
    BANK_TRANSFER = "Bank transfer (automatic)"
    CREDIT_CARD = "Credit card (automatic)"

class Customer(Base):
    __tablename__ = "customers"

    id = Column(String(50), primary_key=True, index=True)
    gender = Column(String(10))
    senior_citizen = Column(Boolean, default=False)
    partner = Column(Boolean, default=False)
    dependents = Column(Boolean, default=False)
    tenure_months = Column(Integer, nullable=False)
    phone_service = Column(Boolean, default=True)
    multiple_lines = Column(String(20))
    internet_service_type = Column(Enum(InternetEnum), nullable=False)
    online_security = Column(String(20))
    online_backup = Column(String(20))
    device_protection = Column(String(20))
    tech_support = Column(String(20))
    streaming_tv = Column(String(20))
    streaming_movies = Column(String(20))
    contract_type = Column(Enum(ContractEnum), nullable=False)
    paperless_billing = Column(Boolean, default=False)
    payment_method = Column(Enum(PaymentEnum), nullable=False)
    monthly_charges = Column(Numeric(10, 2), nullable=False)
    total_charges = Column(Numeric(10, 2))
    current_churn_status = Column(Boolean, nullable=True)
    churn_probability = Column(Numeric(5, 4), nullable=True)
    risk_tier = Column(String(20), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

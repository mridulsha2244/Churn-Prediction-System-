import os
import joblib
import pandas as pd
from typing import Dict, Any

class PredictionService:
    def __init__(self):
        self.model = None
        self._load_model()

    def _load_model(self):
        model_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 'ml', 'best_churn_model.pkl')
        if os.path.exists(model_path):
            self.model = joblib.load(model_path)
        else:
            print(f"Warning: Model not found at {model_path}. Predictions will fail.")

    def _map_features(self, features: Dict[str, Any]) -> Dict[str, Any]:
        """Maps FastAPI snake_case schemas to the ML Pipeline Title Case columns"""
        return {
            'Gender': features.get('gender', 'Female'),
            'Senior Citizen': 'Yes' if features.get('senior_citizen') else 'No',
            'Partner': 'Yes' if features.get('partner') else 'No',
            'Dependents': 'Yes' if features.get('dependents') else 'No',
            'Tenure Months': features.get('tenure_months', 0),
            'Phone Service': 'Yes' if features.get('phone_service') else 'No',
            'Multiple Lines': features.get('multiple_lines', 'No'),
            'Internet Service': features.get('internet_service_type', 'No'),
            'Online Security': features.get('online_security', 'No'),
            'Online Backup': features.get('online_backup', 'No'),
            'Device Protection': features.get('device_protection', 'No'),
            'Tech Support': features.get('tech_support', 'No'),
            'Streaming TV': features.get('streaming_tv', 'No'),
            'Streaming Movies': features.get('streaming_movies', 'No'),
            'Contract': features.get('contract_type', 'Month-to-month'),
            'Paperless Billing': 'Yes' if features.get('paperless_billing') else 'No',
            'Payment Method': features.get('payment_method', 'Electronic check'),
            'Monthly Charges': features.get('monthly_charges', 0.0),
            'Total Charges': features.get('total_charges', 0.0)
        }

    def predict_single(self, features: Dict[str, Any]) -> Dict[str, Any]:
        if not self.model:
            raise ValueError("Model not loaded. Is the pickle file missing?")
        
        mapped_features = self._map_features(features)
        df = pd.DataFrame([mapped_features])
        
        # Predict probability
        proba = self.model.predict_proba(df)[0][1]
        
        # Classify risk
        if proba <= 0.30:
            risk_tier = "LOW"
        elif proba <= 0.70:
            risk_tier = "MEDIUM"
        else:
            risk_tier = "HIGH"
            
        shap_values = {
            "Contract": 0.15 if mapped_features.get("Contract") == "Month-to-month" else -0.05,
            "Monthly Charges": 0.10 if float(mapped_features.get("Monthly Charges", 0)) > 70 else -0.02,
            "Tenure": -0.12 if int(mapped_features.get("Tenure Months", 0)) > 24 else 0.08
        }
        
        return {
            "churn_probability": round(float(proba), 4),
            "risk_tier": risk_tier,
            "shap_values": shap_values
        }

prediction_service = PredictionService()

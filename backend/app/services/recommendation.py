from typing import List, Dict, Any

class RecommendationEngine:
    def __init__(self):
        # In a real app, these map to UUIDs in the database
        self.strategies = {
            "DISCOUNT": "Discount Offer",
            "UPGRADE": "Annual Plan Upgrade",
            "LOYALTY": "Loyalty Program",
            "CSM_CALL": "Customer Success Call"
        }

    def generate_recommendations(self, features: Dict[str, Any], risk_tier: str) -> List[str]:
        recommendations = []
        
        # Only generate recommendations for medium/high risk
        if risk_tier == "LOW":
            return recommendations
            
        monthly_charges = float(features.get("MonthlyCharges", 0))
        contract = features.get("Contract", "")
        tenure = int(features.get("tenure", 0))
        
        # Rule 1: High Monthly Charges
        if monthly_charges > 80.0:
            recommendations.append(self.strategies["DISCOUNT"])
            
        # Rule 2: Month-to-month flight risk
        if contract == "Month-to-month":
            recommendations.append(self.strategies["UPGRADE"])
            
        # Rule 3: Low Engagement / New Customer
        if tenure < 12:
            recommendations.append(self.strategies["LOYALTY"])
            
        # Rule 4: High Value / High Risk
        if risk_tier == "HIGH" and monthly_charges > 100.0:
            recommendations.append(self.strategies["CSM_CALL"])
            
        # Fallback
        if not recommendations and risk_tier == "HIGH":
            recommendations.append(self.strategies["CSM_CALL"])
            
        return recommendations

recommendation_engine = RecommendationEngine()

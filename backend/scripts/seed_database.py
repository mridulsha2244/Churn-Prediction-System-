import os
import sys
import pandas as pd
from sqlalchemy.orm import Session

# Add backend dir to Python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.session import engine, Base
from app.models.customer import Customer
from app.services.prediction import prediction_service

def seed():
    # Recreate tables to ensure schema matches
    print("Recreating database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    
    # Read CSV
    csv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'ml', 'WA_Fn-UseC_-Telco-Customer-Churn.csv')
    print(f"Loading data from {csv_path}...")
    df = pd.read_csv(csv_path)
    
    # Clean Data
    df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')
    df['TotalCharges'] = df['TotalCharges'].fillna(0.0)
    
    with Session(engine) as db:
        print(f"Seeding {len(df)} customers. This might take a minute...")
        
        batch_size = 500
        customers_to_insert = []
        
        for idx, row in df.iterrows():
            # Map CSV columns to DB columns
            features = {
                'gender': row['gender'],
                'senior_citizen': bool(row['SeniorCitizen']),
                'partner': row['Partner'] == 'Yes',
                'dependents': row['Dependents'] == 'Yes',
                'tenure_months': int(row['tenure']),
                'phone_service': row['PhoneService'] == 'Yes',
                'multiple_lines': row['MultipleLines'],
                'internet_service_type': row['InternetService'] if row['InternetService'] in ['DSL', 'Fiber optic'] else 'No',
                'online_security': row['OnlineSecurity'],
                'online_backup': row['OnlineBackup'],
                'device_protection': row['DeviceProtection'],
                'tech_support': row['TechSupport'],
                'streaming_tv': row['StreamingTV'],
                'streaming_movies': row['StreamingMovies'],
                'contract_type': row['Contract'],
                'paperless_billing': row['PaperlessBilling'] == 'Yes',
                'payment_method': row['PaymentMethod'],
                'monthly_charges': float(row['MonthlyCharges']),
                'total_charges': float(row['TotalCharges'])
            }
            
            # Run prediction
            try:
                pred = prediction_service.predict_single(features)
                churn_prob = pred['churn_probability']
                risk_tier = pred['risk_tier']
            except Exception as e:
                print(f"Prediction failed for row {idx}: {e}")
                churn_prob = None
                risk_tier = None

            customer = Customer(
                id=str(row['customerID']),
                gender=features['gender'],
                senior_citizen=features['senior_citizen'],
                partner=features['partner'],
                dependents=features['dependents'],
                tenure_months=features['tenure_months'],
                phone_service=features['phone_service'],
                multiple_lines=features['multiple_lines'],
                internet_service_type=features['internet_service_type'],
                online_security=features['online_security'],
                online_backup=features['online_backup'],
                device_protection=features['device_protection'],
                tech_support=features['tech_support'],
                streaming_tv=features['streaming_tv'],
                streaming_movies=features['streaming_movies'],
                contract_type=features['contract_type'],
                paperless_billing=features['paperless_billing'],
                payment_method=features['payment_method'],
                monthly_charges=features['monthly_charges'],
                total_charges=features['total_charges'],
                current_churn_status=(row['Churn'] == 'Yes') if 'Churn' in row else None,
                churn_probability=churn_prob,
                risk_tier=risk_tier
            )
            customers_to_insert.append(customer)
            
            if len(customers_to_insert) >= batch_size:
                db.bulk_save_objects(customers_to_insert)
                db.commit()
                customers_to_insert = []
                print(f"Inserted {idx + 1} rows...")
                
        # Insert remaining
        if customers_to_insert:
            db.bulk_save_objects(customers_to_insert)
            db.commit()
            print(f"Inserted all {len(df)} rows.")

    print("Database seeding completed successfully!")

if __name__ == "__main__":
    seed()

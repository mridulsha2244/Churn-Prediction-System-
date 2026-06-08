import os
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import roc_auc_score, recall_score, accuracy_score, classification_report

def load_and_clean_data(file_path):
    print("Loading dataset...")
    df = pd.read_excel(file_path)
    
    # Cleaning
    print("Cleaning data...")
    # Convert Total Charges to numeric, coercing errors to NaN
    df['Total Charges'] = pd.to_numeric(df['Total Charges'], errors='coerce')
    # Fill NaN with 0
    df['Total Charges'].fillna(0, inplace=True)
    
    # Drop irrelevant columns and leaks (like Churn Reason, Churn Score)
    cols_to_drop = ['CustomerID', 'Count', 'Country', 'State', 'City', 'Zip Code', 
                    'Lat Long', 'Latitude', 'Longitude', 'Churn Label', 'Churn Score', 
                    'Churn Reason', 'CLTV']
    df = df.drop(columns=[col for col in cols_to_drop if col in df.columns], errors='ignore')
    
    # Target is Churn Value (1 or 0)
    df.rename(columns={'Churn Value': 'Churn'}, inplace=True)
    
    # Create Service Count
    df['ServiceCount'] = (
        (df['Online Security'] == 'Yes').astype(int) +
        (df['Online Backup'] == 'Yes').astype(int) +
        (df['Device Protection'] == 'Yes').astype(int) +
        (df['Tech Support'] == 'Yes').astype(int) +
        (df['Streaming TV'] == 'Yes').astype(int) +
        (df['Streaming Movies'] == 'Yes').astype(int)
    )
    
    return df

def build_pipeline():
    numeric_features = ['Tenure Months', 'Monthly Charges', 'Total Charges', 'ServiceCount']
    categorical_features = ['Gender', 'Senior Citizen', 'Partner', 'Dependents', 
                            'Phone Service', 'Multiple Lines', 'Internet Service', 
                            'Online Security', 'Online Backup', 'Device Protection', 
                            'Tech Support', 'Streaming TV', 'Streaming Movies', 
                            'Contract', 'Paperless Billing', 'Payment Method']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(drop='first', handle_unknown='ignore'), categorical_features)
        ])
    
    return preprocessor

def train_and_select_model(df):
    X = df.drop('Churn', axis=1)
    y = df['Churn']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    preprocessor = build_pipeline()
    
    models = {
        'LogisticRegression': LogisticRegression(max_iter=1000),
        'RandomForest': RandomForestClassifier(n_estimators=100, random_state=42),
        'XGBoost': XGBClassifier(use_label_encoder=False, eval_metric='logloss', random_state=42)
    }
    
    best_model = None
    best_score = 0.0
    best_name = ""
    
    print("Training models...")
    for name, model in models.items():
        pipeline = Pipeline(steps=[('preprocessor', preprocessor),
                                   ('classifier', model)])
        
        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)
        y_proba = pipeline.predict_proba(X_test)[:, 1]
        
        auc = roc_auc_score(y_test, y_proba)
        recall = recall_score(y_test, y_pred)
        
        print(f"--- {name} ---")
        print(f"AUC: {auc:.4f}, Recall: {recall:.4f}")
        
        if auc > best_score:
            best_score = auc
            best_model = pipeline
            best_name = name
            
    print(f"\nBest Model Selected: {best_name} with AUC: {best_score:.4f}")
    
    return best_model

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
    data_path = os.path.join(base_dir, 'Telco_customer_churn.xlsx')
    
    if not os.path.exists(data_path):
        print(f"Dataset not found at {data_path}. Please ensure it is present.")
    else:
        df = load_and_clean_data(data_path)
        best_model = train_and_select_model(df)
        
        model_path = os.path.join(os.path.dirname(__file__), 'best_churn_model.pkl')
        joblib.dump(best_model, model_path)
        print(f"Model successfully saved to {model_path}")

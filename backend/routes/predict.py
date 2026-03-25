from fastapi import APIRouter
from pydantic import BaseModel
import pandas as pd
import joblib
import json

router = APIRouter()

# Load Models
model = joblib.load('models/inflation_model.joblib')
scaler = joblib.load('models/feature_scaler.joblib')
historical_df = pd.read_csv('models/inflation_data.csv')

class ShockRequest(BaseModel):
    food_shock_pct: float
    energy_shock_pct: float

@router.get("/historical")
def get_historical_data():
    """Returns the last 24 months of data for the chart."""
    recent_data = historical_df.tail(24).copy()
    return recent_data.to_dict(orient="records")

@router.get("/metrics")
def get_metrics():
    with open('models/model_metadata.json', 'r') as f:
        return json.load(f)

@router.post("/predict")
def predict_inflation(request: ShockRequest):
    # Get the most recent data point to base the prediction on
    latest = historical_df.iloc[-1]
    
    # Apply user shocks to current indices
    new_food = latest['food_index'] * (1 + (request.food_shock_pct / 100))
    new_energy = latest['energy_index'] * (1 + (request.energy_shock_pct / 100))
    
    # Reconstruct features (simplification: assume lags are just the recent actuals)
    features = pd.DataFrame([{
        'food_index': new_food,
        'energy_index': new_energy,
        'food_lag_1': latest['food_index'],
        'food_lag_3': historical_df.iloc[-3]['food_index'],
        'energy_lag_1': latest['energy_index'],
        'energy_lag_3': historical_df.iloc[-3]['energy_index']
    }])
    
    scaled_features = scaler.transform(features)
    prediction = model.predict(scaled_features)[0]
    
    return {
        "base_cpi": float(latest['cpi']),
        "predicted_cpi": float(prediction),
        "delta": float(prediction - latest['cpi'])
    }
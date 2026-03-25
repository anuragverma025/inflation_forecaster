import pandas as pd
import numpy as np
import json
import joblib
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler

def train_model():
    print("🚀 Starting Model Training Pipeline...")
    df = pd.read_csv('models/inflation_data.csv')
    df['date'] = pd.to_datetime(df['date'])
    df = df.sort_values('date')

    # Feature Engineering: Lagged variables (Crucial for time-series economic data)
    df['food_lag_1'] = df['food_index'].shift(1)
    df['food_lag_3'] = df['food_index'].shift(3)
    df['energy_lag_1'] = df['energy_index'].shift(1)
    df['energy_lag_3'] = df['energy_index'].shift(3)
    
    # Drop NaNs created by lagging
    df = df.dropna()

    features = ['food_index', 'energy_index', 'food_lag_1', 'food_lag_3', 'energy_lag_1', 'energy_lag_3']
    target = 'cpi'

    X = df[features]
    y = df[target]

    # Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, shuffle=False)

    # Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # Model Training
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train_scaled, y_train)

    # Evaluation
    predictions = model.predict(X_test_scaled)
    metrics = {
        "mae": round(mean_absolute_error(y_test, predictions), 3),
        "rmse": round(mean_squared_error(y_test, predictions) ** 0.5, 3),
        "r2": round(r2_score(y_test, predictions), 3)
    }
    
    feature_importance = dict(zip(features, np.round(model.feature_importances_, 3).tolist()))

    # Save Artifacts
    joblib.dump(model, 'models/inflation_model.joblib')
    joblib.dump(scaler, 'models/feature_scaler.joblib')
    with open('models/model_metadata.json', 'w') as f:
        json.dump({"metrics": metrics, "feature_importance": feature_importance}, f)

    print(f"✅ Model Trained! R² Score: {metrics['r2']}")

if __name__ == "__main__":
    train_model()
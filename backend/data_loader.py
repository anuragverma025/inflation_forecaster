import pandas as pd
import numpy as np
import os

def generate_synthetic_economic_data():
    """Generates 5 years of realistic monthly economic data."""
    np.random.seed(42)
    dates = pd.date_range(start='2019-01-01', periods=60, freq='ME')
    
    # Base trends
    base_food = np.linspace(100, 140, 60) + np.random.normal(0, 2, 60)
    base_energy = np.linspace(100, 150, 60) + np.random.normal(0, 5, 60)
    
    # Add severe energy shocks (e.g., global events)
    base_energy[30:35] += np.array([10, 25, 40, 20, 5]) 
    
    # Calculate CPI: Inflation lags behind energy (2 months) and food (1 month)
    cpi = 100 + (base_food * 0.3) + (base_energy * 0.15)
    
    df = pd.DataFrame({
        'date': dates,
        'food_index': base_food,
        'energy_index': base_energy,
        'cpi': cpi
    })
    
    # Ensure models directory exists
    os.makedirs('models', exist_ok=True)
    df.to_csv('models/inflation_data.csv', index=False)
    print("✅ Synthetic data generated at models/inflation_data.csv")

if __name__ == "__main__":
    generate_synthetic_economic_data()
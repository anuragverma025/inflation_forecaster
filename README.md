# Inflation Forecasting Dashboard 📈
An enterprise-grade, full-stack application predicting general inflation (CPI) based on Food and Energy Price Indices using Machine Learning.

## Quick Start
1. **Backend Setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   python data_loader.py      # Generates synthetic historical data
   python model_pipeline.py   # Trains the Random Forest model & saves it
   uvicorn app:app --reload   # Starts the FastAPI server on port 8000
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os

def generate_urban_aqi_data(days=365):
    """Generates a synthetic historical dataset for urban air quality."""
    start_date = datetime.now() - timedelta(days=days)
    dates = [start_date + timedelta(hours=i) for i in range(days * 24)]
    
    n = len(dates)
    
    # Base AQI (Seasonal trend + noise)
    # Summer/Winter variations (Winter generally higher AQI in many cities)
    time_index = np.arange(n)
    seasonal_trend = 100 + 40 * np.sin(2 * np.pi * time_index / (365 * 24) + np.pi/2)
    daily_trend = 20 * np.sin(2 * np.pi * time_index / 24 - np.pi/2) # Higher at night/early morning
    
    # Weather factors
    temperature = 25 + 10 * np.sin(2 * np.pi * time_index / (365 * 24)) + np.random.normal(0, 3, n)
    humidity = 60 + 20 * np.sin(2 * np.pi * time_index / (365 * 24)) + np.random.normal(0, 5, n)
    wind_speed = np.random.lognormal(mean=1.5, sigma=0.5, size=n)
    
    # Traffic factor (Higher during rush hours: 8-10 AM, 5-8 PM)
    hours = np.array([d.hour for d in dates])
    traffic_density = np.where((hours >= 8) & (hours <= 10) | (hours >= 17) & (hours <= 20), 
                               np.random.normal(80, 10, n), 
                               np.random.normal(30, 15, n))
    traffic_density = np.clip(traffic_density, 0, 100)
    
    # Industrial factor (Fairly constant, minor variations)
    industrial_emissions = np.random.normal(50, 5, n)
    
    # Calculate final AQI based on factors
    # Wind reduces AQI, Traffic and Industry increase it. Temperature and Humidity have complex effects.
    aqi = (
        seasonal_trend + 
        daily_trend + 
        (traffic_density * 0.8) + 
        (industrial_emissions * 0.6) - 
        (wind_speed * 5) + 
        np.random.normal(0, 15, n)
    )
    aqi = np.clip(aqi, 0, 500)
    
    df = pd.DataFrame({
        'timestamp': dates,
        'temperature': temperature,
        'humidity': humidity,
        'wind_speed': wind_speed,
        'traffic_density': traffic_density,
        'industrial_emissions': industrial_emissions,
        'aqi': aqi
    })
    
    return df

if __name__ == "__main__":
    os.makedirs(os.path.dirname(__file__), exist_ok=True)
    print("Generating synthetic urban AQI data...")
    df = generate_urban_aqi_data(days=365)
    filepath = os.path.join(os.path.dirname(__file__), 'historical_aqi.csv')
    df.to_csv(filepath, index=False)
    print(f"Dataset generated successfully at {filepath}")
    print(df.head())

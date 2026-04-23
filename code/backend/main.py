from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="PulseGuard API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HeartReading(BaseModel):
    timestamp: str
    heart_rate: int
    spo2: float
    blood_pressure_systolic: int
    blood_pressure_diastolic: int
    risk_level: str

class Anomaly(BaseModel):
    id: int
    type: str
    heart_rate: int
    timestamp: str
    severity: str

@app.get("/")
async def root():
    return {"message": "PulseGuard API - Heart Anomaly Detection", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/current-reading", response_model=HeartReading)
async def get_current_reading():
    heart_rate = random.randint(55, 110)
    risk_level = "high" if heart_rate > 95 else "medium" if heart_rate < 60 else "low"
    
    return HeartReading(
        timestamp=datetime.now().isoformat(),
        heart_rate=heart_rate,
        spo2=random.uniform(95, 100),
        blood_pressure_systolic=random.randint(110, 140),
        blood_pressure_diastolic=random.randint(70, 90),
        risk_level=risk_level
    )

@app.get("/api/anomalies", response_model=List[Anomaly])
async def get_anomalies():
    anomalies = []
    anomaly_types = ["Tachycardia", "Bradycardia", "Arrhythmia", "PVC"]
    
    for i in range(random.randint(0, 5)):
        heart_rate = random.choice([random.randint(100, 130), random.randint(40, 55)])
        anomaly_type = "Tachycardia" if heart_rate > 95 else "Bradycardia"
        
        anomalies.append(Anomaly(
            id=i,
            type=anomaly_type,
            heart_rate=heart_rate,
            timestamp=datetime.now().isoformat(),
            severity="high" if heart_rate > 110 or heart_rate < 50 else "medium"
        ))
    
    return anomalies

@app.post("/api/analyze-ecg")
async def analyze_ecg(ecg_data: List[float]):
    if len(ecg_data) < 10:
        raise HTTPException(status_code=400, detail="Insufficient ECG data")
    
    avg_rate = sum(ecg_data) / len(ecg_data)
    has_anomaly = any(abs(point - avg_rate) > 30 for point in ecg_data)
    
    return {
        "has_anomaly": has_anomaly,
        "average_rate": avg_rate,
        "confidence": random.uniform(0.85, 0.99),
        "anomaly_type": "Irregular rhythm" if has_anomaly else "Normal sinus rhythm"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

import os
import json
import random
from typing import Dict, TypedDict, List
from langgraph.graph import StateGraph, END
from google import genai
from google.genai import types

# Setup GCP Vertex Gemini Client
os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.join(os.path.dirname(__file__), "..", "key.json")

try:
    client = genai.Client(
        vertexai=True,
        project="apikey2-494409",
        location="us-central1"
    )
except Exception as e:
    print(f"Warning: Failed to initialize Vertex GenAI Client: {e}")
    client = None

INDIAN_CITIES = {
    "Delhi": {"lat": 28.7041, "lng": 77.1025, "base_aqi": 300},
    "Mumbai": {"lat": 19.0760, "lng": 72.8777, "base_aqi": 150},
    "Bengaluru": {"lat": 12.9716, "lng": 77.5946, "base_aqi": 90},
    "Chennai": {"lat": 13.0827, "lng": 80.2707, "base_aqi": 110},
    "Kolkata": {"lat": 22.5726, "lng": 88.3639, "base_aqi": 200},
    "Hyderabad": {"lat": 17.3850, "lng": 78.4867, "base_aqi": 120},
}

class AgentState(TypedDict):
    city_id: str
    user_profile: str
    language: str
    current_aqi: int
    weather: Dict[str, float]
    satellite_data: Dict[str, any]
    predicted_aqi: Dict[str, int]
    pollution_sources: Dict[str, float]
    events: List[str]
    recommendations: List[str]
    advisories: List[str]

def data_collection_node(state: AgentState):
    """Simulates collecting real-time IoT, Weather, and Satellite data."""
    city_info = INDIAN_CITIES.get(state["city_id"], INDIAN_CITIES["Delhi"])
    base = city_info["base_aqi"]
    
    return {
        "current_aqi": max(20, min(500, base + random.randint(-40, 60))),
        "weather": {
            "temperature": round(random.uniform(20.0, 40.0), 1),
            "humidity": round(random.uniform(40.0, 90.0), 1),
            "wind_speed": round(random.uniform(2.0, 25.0), 1),
            "wind_direction": random.randint(0, 360)
        },
        "satellite_data": {
            "fire_hotspots_detected": random.randint(0, 50) if state["city_id"] in ["Delhi", "Kolkata"] else random.randint(0, 5),
            "traffic_congestion_index": round(random.uniform(0.3, 0.9), 2),
            "industrial_thermal_anomalies": random.randint(0, 10)
        }
    }

def aqi_prediction_node(state: AgentState):
    """Hyperlocal Predictive AQI Forecasting Agent using Gemini."""
    if not client: return {"predicted_aqi": {"24h": state["current_aqi"], "48h": state["current_aqi"], "72h": state["current_aqi"]}}
    
    prompt = f"""
    You are an Atmospheric Dispersion AI Model. 
    Predict the AQI for the next 24, 48, and 72 hours for {state['city_id']} based on:
    - Current AQI: {state.get('current_aqi', 0)}
    - Weather: Temp {state.get('weather', {}).get('temperature', 0)}C, Humidity {state.get('weather', {}).get('humidity', 0)}%, Wind {state.get('weather', {}).get('wind_speed', 0)} km/h.
    - Satellite: {state.get('satellite_data', {})}
    
    Return pure JSON with keys "24h", "48h", "72h" mapping to integer AQI values.
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json")
    )
    try:
        data = json.loads(response.text)
        return {"predicted_aqi": data}
    except Exception as e:
        print("Error parsing Gemini prediction:", e)
        return {"predicted_aqi": {"24h": state["current_aqi"], "48h": state["current_aqi"], "72h": state["current_aqi"]}}

def source_attribution_node(state: AgentState):
    """Geospatial Pollution Source Attribution Engine using Gemini."""
    if not client: return {"pollution_sources": {"Traffic": 40, "Construction": 20, "Industrial": 20, "Biomass": 10, "Dust": 10}}
    
    prompt = f"""
    You are a Geospatial Pollution Attribution AI.
    Analyze the spatial-temporal AQI patterns against the simulated telemetry for {state['city_id']}.
    Current AQI: {state.get('current_aqi', 0)}
    Satellite Data: {state.get('satellite_data', {})}
    
    Attribute the exact percentage of pollution to the following vectors: Traffic, Construction, Industrial, Biomass, Dust.
    Ensure they sum to 100.
    
    Return pure JSON mapping these exact 5 categories to integer percentages. Example: {{"Traffic": 45, "Construction": 20, ...}}
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json")
    )
    try:
        data = json.loads(response.text)
        return {"pollution_sources": {k: v for k, v in data.items()}}
    except Exception as e:
        print("Error parsing Gemini attribution:", e)
        return {"pollution_sources": {"Traffic": 40, "Construction": 20, "Industrial": 20, "Biomass": 10, "Dust": 10}}

def event_prediction_node(state: AgentState):
    """Predicts smog or dust storms."""
    return {"events": []}

def recommendation_node(state: AgentState):
    """Enforcement Intelligence & Prioritisation Agent using Gemini."""
    if not client: return {"recommendations": ["Maintain routine monitoring."]}
    
    prompt = f"""
    You are an Enforcement Intelligence Agent for {state['city_id']}.
    Current AQI is {state.get('current_aqi', 0)}.
    Top pollution sources: {json.dumps(state.get('pollution_sources', {}))}
    
    Generate 2-3 prioritized, evidence-backed enforcement action recommendations for municipal authorities.
    Return pure JSON as a list of strings: ["recommendation 1", "recommendation 2"]
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json")
    )
    try:
        data = json.loads(response.text)
        if isinstance(data, list):
            return {"recommendations": data}
        else:
            return {"recommendations": list(data.values())}
    except Exception as e:
        print("Error parsing Gemini recommendations:", e)
        return {"recommendations": ["Maintain routine monitoring."]}

def advisory_node(state: AgentState):
    """Citizen Health Risk Advisory System using Gemini."""
    if not client: return {"advisories": ["Stay safe."]}
    
    prompt = f"""
    You are a Citizen Health Risk Advisory AI for {state['city_id']}.
    Current AQI is {state.get('current_aqi', 0)}. 
    Target Audience Profile: {state['user_profile']}
    Target Language: {state['language']}
    
    Generate a short 1-2 sentence personalized health advisory pushing actionable advice for this exact user profile.
    Translate the final response into {state['language']}.
    
    Return pure JSON with a single key "advisories" mapping to a list of strings.
    Example: {{"advisories": ["advisory string in language"]}}
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json")
    )
    try:
        data = json.loads(response.text)
        return {"advisories": data.get("advisories", ["Stay safe."])}
    except Exception as e:
        print("Error parsing Gemini advisory:", e)
        return {"advisories": ["Data unavailable."]}

# Build the Graph
workflow = StateGraph(AgentState)

workflow.add_node("data_collection", data_collection_node)
workflow.add_node("aqi_prediction", aqi_prediction_node)
workflow.add_node("source_attribution", source_attribution_node)
workflow.add_node("event_prediction", event_prediction_node)
workflow.add_node("recommendation", recommendation_node)
workflow.add_node("advisory", advisory_node)

workflow.set_entry_point("data_collection")

workflow.add_edge("data_collection", "aqi_prediction")
workflow.add_edge("data_collection", "source_attribution")
workflow.add_edge("data_collection", "event_prediction")

workflow.add_edge("aqi_prediction", "recommendation")
workflow.add_edge("source_attribution", "recommendation")
workflow.add_edge("event_prediction", "recommendation")

workflow.add_edge("recommendation", "advisory")
workflow.add_edge("advisory", END)

agent_runner = workflow.compile()

def run_air_quality_agents(city_id: str, profile: str = "General Public", language: str = "English") -> dict:
    initial_state = AgentState(
        city_id=city_id,
        user_profile=profile,
        language=language,
        current_aqi=0,
        weather={},
        predicted_aqi={},
        pollution_sources={},
        satellite_data={},
        events=[],
        recommendations=[],
        advisories=[]
    )
    return agent_runner.invoke(initial_state)

def get_rag_response(city_id: str, question: str, language: str = "English") -> str:
    """Real RAG Agent response using AI."""
    if not client:
        return f"System offline. Cannot process: {question}"
        
    prompt = f"""
    You are AeroGuard AI, an Environmental Intelligence Assistant for {city_id}.
    Answer the user's question about air quality, pollution, or climate interventions for {city_id}.
    User Question: {question}
    Format the output nicely using Markdown syntax (e.g. bolding, bullet points, headers).
    Keep it concise, professional, and actionable.
    IMPORTANT: You must respond entirely in the following language: {language}.
    """
    
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt
    )
    return response.text



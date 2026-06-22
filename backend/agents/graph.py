import random
from typing import Dict, TypedDict, List
from langgraph.graph import StateGraph, END
from datetime import datetime, timedelta

INDIAN_CITIES = {
    "Delhi": {"lat": 28.7041, "lng": 77.1025, "base_aqi": 300, "sources": {"traffic": 0.4, "construction": 0.3, "biomass": 0.2, "industrial": 0.1}},
    "Mumbai": {"lat": 19.0760, "lng": 72.8777, "base_aqi": 150, "sources": {"traffic": 0.5, "industrial": 0.3, "construction": 0.15, "biomass": 0.05}},
    "Bengaluru": {"lat": 12.9716, "lng": 77.5946, "base_aqi": 90, "sources": {"traffic": 0.6, "construction": 0.2, "industrial": 0.1, "biomass": 0.1}},
    "Chennai": {"lat": 13.0827, "lng": 80.2707, "base_aqi": 110, "sources": {"industrial": 0.4, "traffic": 0.4, "construction": 0.1, "biomass": 0.1}},
    "Kolkata": {"lat": 22.5726, "lng": 88.3639, "base_aqi": 200, "sources": {"traffic": 0.4, "industrial": 0.3, "biomass": 0.2, "construction": 0.1}},
    "Hyderabad": {"lat": 17.3850, "lng": 78.4867, "base_aqi": 120, "sources": {"traffic": 0.5, "industrial": 0.2, "construction": 0.2, "biomass": 0.1}},
}

class AgentState(TypedDict):
    city_id: str
    user_profile: str
    language: str
    current_aqi: int
    weather: Dict[str, float]
    predicted_aqi: Dict[str, int]
    pollution_sources: Dict[str, float]
    satellite_data: Dict[str, any]
    events: List[str]
    recommendations: List[str]
    advisories: List[str]

def data_collection_node(state: AgentState):
    """Simulates collecting real-time IoT, Weather, and Satellite data."""
    city_info = INDIAN_CITIES.get(state["city_id"], INDIAN_CITIES["Delhi"])
    base = city_info["base_aqi"]
    
    # Add random variance
    state["current_aqi"] = max(20, min(500, base + random.randint(-40, 60)))
    
    state["weather"] = {
        "temperature": random.uniform(20.0, 40.0),
        "humidity": random.uniform(40.0, 90.0),
        "wind_speed": random.uniform(2.0, 25.0), # km/h
        "wind_direction": random.randint(0, 360)
    }
    
    # NASA FIRMS & Traffic mock
    state["satellite_data"] = {
        "fire_hotspots": random.randint(0, 50) if state["city_id"] in ["Delhi", "Kolkata"] else random.randint(0, 5),
        "traffic_congestion_index": random.uniform(0.3, 0.9)
    }
    return state

def aqi_prediction_node(state: AgentState):
    """Simulates 72h predicting AQI using a trained model."""
    base_aqi = state["current_aqi"]
    wind = state["weather"]["wind_speed"]
    
    # Higher wind reduces AQI, lower wind increases it
    wind_factor = -1 * (wind - 10) * 2
    
    state["predicted_aqi"] = {
        "24h": max(0, min(500, int(base_aqi + wind_factor + random.randint(-20, 30)))),
        "48h": max(0, min(500, int(base_aqi + wind_factor * 1.5 + random.randint(-40, 40)))),
        "72h": max(0, min(500, int(base_aqi + wind_factor * 2 + random.randint(-50, 50))))
    }
    return state

def source_attribution_node(state: AgentState):
    """Attributes pollution sources specifically for the city."""
    city_info = INDIAN_CITIES.get(state["city_id"], INDIAN_CITIES["Delhi"])
    sources = city_info["sources"].copy()
    
    # Adjust based on satellite data
    if state["satellite_data"]["fire_hotspots"] > 20:
        sources["biomass"] += 0.2
        sources["traffic"] -= 0.1
        sources["industrial"] -= 0.1
        
    if state["satellite_data"]["traffic_congestion_index"] > 0.8:
        sources["traffic"] += 0.15
        sources["construction"] -= 0.15
        
    # Normalize
    total = sum(sources.values())
    state["pollution_sources"] = {k.capitalize(): round(v / total, 2) for k, v in sources.items()}
    return state

def event_prediction_node(state: AgentState):
    """Predicts smog, dust storms, or crop burning events."""
    events = []
    wind = state["weather"]["wind_speed"]
    aqi = state["current_aqi"]
    fires = state["satellite_data"]["fire_hotspots"]
    
    if fires > 30 and wind < 8:
        events.append("⚠️ High risk of severe Smog Episode in next 48h due to crop burning and low wind.")
    elif wind > 20 and state["weather"]["humidity"] < 50 and state["city_id"] == "Delhi":
        events.append("🌪️ Dust storm approaching from the West. Expect PM10 spike.")
    elif state["satellite_data"]["traffic_congestion_index"] > 0.85:
        events.append("🚗 Severe localized gridlock causing NO2 pollution spike in central zones.")
        
    state["events"] = events
    return state

def recommendation_node(state: AgentState):
    """Generates AI Intervention Engine recommendations."""
    recs = []
    sources = state["pollution_sources"]
    aqi = state["current_aqi"]
    
    if aqi > 300:
        recs.append("CRITICAL: Implement emergency GRAP Stage 4 measures immediately.")
    
    if sources.get("Biomass", 0) > 0.2:
        recs.append("Deploy rapid response teams to satellite-detected fire hotspots to halt biomass burning.")
    
    if sources.get("Construction", 0) > 0.25:
        recs.append("Mandate immediate water sprinkling and halt heavy excavation across affected zones.")
        
    if sources.get("Traffic", 0) > 0.4:
        recs.append("Increase metro frequency by 20% and implement heavy-vehicle rerouting.")

    if not recs:
        recs.append("Maintain routine monitoring. No emergency interventions required currently.")
        
    state["recommendations"] = recs
    return state

def advisory_node(state: AgentState):
    """Citizen Health Copilot - Generates profile/language specific advice."""
    aqi = state["current_aqi"]
    profile = state["user_profile"]
    lang = state["language"]
    
    # Mock Translation Dictionary
    translations = {
        "English": {
            "severe": "Air quality is hazardous. Avoid all outdoor activities.",
            "poor": "Air quality is poor. Limit outdoor exertion.",
            "good": "Air quality is good. Enjoy outdoor activities.",
            "mask": "Wear an N95 mask if you must go outside.",
            "inhaler": "Keep your inhaler accessible."
        },
        "Hindi": {
            "severe": "हवा की गुणवत्ता खतरनाक है। सभी बाहरी गतिविधियों से बचें।",
            "poor": "हवा की गुणवत्ता खराब है। बाहर कम निकलें।",
            "good": "हवा की गुणवत्ता अच्छी है। बाहरी गतिविधियों का आनंद लें।",
            "mask": "यदि आपको बाहर जाना हो तो N95 मास्क पहनें।",
            "inhaler": "अपना इनहेलर साथ रखें।"
        },
        "Tamil": {
            "severe": "காற்றின் தரம் அபாயகரமானது. அனைத்து வெளிப்புற நடவடிக்கைகளையும் தவிர்க்கவும்.",
            "poor": "காற்றின் தரம் மோசமாக உள்ளது. வெளியில் செல்வதை குறைக்கவும்.",
            "good": "காற்றின் தரம் நன்றாக உள்ளது.",
            "mask": "வெளியே சென்றால் N95 முகக்கவசம் அணியவும்.",
            "inhaler": "உங்கள் இன்ஹேலரை அருகில் வைத்திருக்கவும்."
        }
    }
    
    t = translations.get(lang, translations["English"])
    
    advisories = []
    if aqi > 250:
        advisories.append(t["severe"])
        if profile in ["Asthma Patient", "Elderly", "Child"]:
            advisories.append(t["mask"])
        if profile == "Asthma Patient":
            advisories.append(t["inhaler"])
    elif aqi > 100:
        advisories.append(t["poor"])
        if profile in ["Asthma Patient", "Elderly"]:
            advisories.append(t["mask"])
    else:
        advisories.append(t["good"])
        
    state["advisories"] = advisories
    return state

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

def get_rag_response(city_id: str, question: str) -> str:
    """Mock RAG Agent response based on environmental news."""
    q = question.lower()
    city_info = INDIAN_CITIES.get(city_id, INDIAN_CITIES["Delhi"])
    aqi = city_info["base_aqi"]
    
    if "why" in q and "polluted" in q:
        if city_id == "Delhi":
            return f"Currently, {city_id}'s high pollution is driven by seasonal crop burning in neighboring states combined with winter temperature inversions, trapping vehicular emissions."
        else:
            return f"{city_id}'s pollution is primarily driven by heavy traffic congestion and industrial emissions, exacerbated by local weather conditions."
    elif "improve" in q:
        return "Bengaluru showed the most improvement this month due to strict enforcement of construction dust control and favorable monsoon winds."
    elif "pollutant" in q:
        return f"In {city_id}, PM2.5 is the dominant pollutant, frequently exceeding WHO safe limits."
    
    return f"Based on the latest environmental intelligence for {city_id}, the AQI is tracking around {aqi}. Authorities are monitoring the situation."


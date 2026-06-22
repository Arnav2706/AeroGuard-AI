import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from agents.graph import run_air_quality_agents, get_rag_response

print("=====================================")
print("Testing: AI Multi-Agent LangGraph with Gemini 2.5 Flash")
print("=====================================")

# 1. Test LangGraph execution for Mumbai in Hindi
city = "Mumbai"
profile = "Asthma Patient"
language = "Hindi"

print(f"\nRunning Graph for {city} | Profile: {profile} | Lang: {language}...")
result = run_air_quality_agents(city_id=city, profile=profile, language=language)

print("\n--- RESULTS ---")
print(f"Current AQI (Mock Sensor): {result.get('current_aqi')}")
print(f"AI AQI Predictions (24h/48h/72h): {result.get('predicted_aqi')}")
print(f"AI Source Attribution: {result.get('pollution_sources')}")
print(f"AI Enforcement Recommendations:")
for rec in result.get('recommendations', []):
    print(f"  - {rec}")
print(f"AI Citizen Health Advisory ({language}):")
for adv in result.get('advisories', []):
    print(f"  - {adv}")


print("\n=====================================")
print("Testing: RAG Chatbot with Gemini 2.5 Flash")
print("=====================================")
question = "What are the main causes of pollution here and what should I do today?"
print(f"Question: {question}")
answer = get_rag_response(city, question)
print(f"AeroGuard AI: {answer}")

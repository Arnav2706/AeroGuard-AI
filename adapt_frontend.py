import os
import glob
import re

base_dir = r"C:\Users\Arnav\Documents\PROJECTS\AeroGuard-AI\stitch_frontend\stitch_aeroguard_ai_intelligence_platform"

# Map link text to the corresponding folder
folder_mapping = {
    "dashboard": "intelligence_dashboard",
    "live monitor": "live_aqi_monitor",
    "forecast": "aqi_forecast_engine",
    "heatmap": "urban_heatmap_explorer",
    "source attribution": "source_attribution_hub",
    "digital twin": "city_digital_twin",
    "assistant": "aeroguard_ai_assistant",
    "policy": "ai_policy_recommendations",
    "news": "environmental_intelligence_news",
    "advisory": "health_advisory_center",
    "comparison": "city_comparison_hub",
    "home": "aeroguard_ai_home"
}

def clean_text(text):
    return re.sub(r'\s+', ' ', text).strip().lower()

html_files = glob.glob(os.path.join(base_dir, "*", "code.html"))

for file_path in html_files:
    current_folder = os.path.basename(os.path.dirname(file_path))
    
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # We will use regex to find <a> tags and replace href if they contain certain keywords.
    # A simple approach: find all <a ...>...</a> and replace href="#"
    
    # regex to find <a href="#">...</a>
    # It's better to find all <a> tags, extract their inner text, and replace href.
    
    def replace_href(match):
        a_tag_open = match.group(1)
        inner_content = match.group(2)
        
        # Clean the inner text to just the visible text, removing spans/icons
        text_only = re.sub(r'<[^>]+>', ' ', inner_content)
        cleaned = clean_text(text_only)
        
        target_folder = None
        for key, folder in folder_mapping.items():
            if key in cleaned:
                target_folder = folder
                break
                
        # If we couldn't match by text, maybe it's just a generic link. 
        # Leave it as is or fallback to home.
        if not target_folder:
            # Try to match based on material symbols text if text was empty
            if "dashboard" in inner_content.lower(): target_folder = folder_mapping["dashboard"]
            elif "sensors" in inner_content.lower(): target_folder = folder_mapping["live monitor"]
            elif "timeline" in inner_content.lower(): target_folder = folder_mapping["forecast"]
            elif "map" in inner_content.lower(): target_folder = folder_mapping["heatmap"]
            elif "analytics" in inner_content.lower(): target_folder = folder_mapping["source attribution"]
            elif "layers" in inner_content.lower(): target_folder = folder_mapping["digital twin"]
            
        if target_folder:
            # Replace href="#" or href="" with the relative path
            # The structure is folder/code.html. So relative path is ../target_folder/code.html
            rel_path = f"../{target_folder}/code.html"
            new_a_tag = re.sub(r'href="[^"]*"', f'href="{rel_path}"', a_tag_open)
            return f"{new_a_tag}{inner_content}</a>"
        else:
            return match.group(0)

    # Regex to match <a> tags
    pattern = re.compile(r'(<a\s+[^>]*href="[^"]*"[^>]*>)(.*?)(</a>)', re.DOTALL | re.IGNORECASE)
    
    new_content = pattern.sub(replace_href, content)
    
    # Add a fallback for any remaining href="#" that we might have missed, point them to home just in case
    new_content = new_content.replace('href="#"', 'href="../aeroguard_ai_home/code.html"')

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(new_content)

print(f"Processed {len(html_files)} HTML files and updated navigation links.")

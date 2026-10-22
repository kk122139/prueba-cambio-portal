import os
import json

base_dir = os.path.join(os.path.dirname(__file__), "Resumenes")
index_data = {}

if os.path.exists(base_dir):
    for folder in os.listdir(base_dir):
        folder_path = os.path.join(base_dir, folder)
        if os.path.isdir(folder_path):
            files = [f for f in os.listdir(folder_path) if f.endswith('.md')]
            index_data[folder] = files

    index_json_path = os.path.join(base_dir, 'index.json')
    with open(index_json_path, 'w', encoding='utf-8') as f:
        json.dump(index_data, f, ensure_ascii=False, indent=2)
    print(f"Generated {index_json_path} successfully!")
else:
    print(f"Directory {base_dir} does not exist.")

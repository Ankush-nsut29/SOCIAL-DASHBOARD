import os
import json
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app) 


@app.route('/api/leetcode/<username>', methods=['GET'])
def get_leetcode_stats(username):
    try:
        url = f"https://leetcode-stats-api.herokuapp.com/{username}"
        response = requests.get(url)
        data = response.json()
        
        if data.get('status') == 'success':
            return jsonify({
                "totalSolved": data.get('totalSolved', 0),
                "easy": data.get('easySolved', 0),
                "medium": data.get('mediumSolved', 0)
            }), 200
        else:
            return jsonify({"error": "User not found"}), 404
            
    except Exception as e:
        print(f"Error fetching LeetCode data: {e}")
        return jsonify({"error": "Internal Server Error"}), 500


@app.route('/api/socials', methods=['GET'])
def get_social_stats():
    try:
       
        base_path = os.path.dirname(os.path.abspath(__file__))
        db_path = os.path.join(base_path, "database.json")
        
        if not os.path.exists(db_path):
            return jsonify({"error": "Database file not found"}), 404

        with open(db_path, "r") as db_file:
            data = json.load(db_file)
            return jsonify(data), 200
    except Exception as e:
        print(f"Error reading database: {e}")
        return jsonify({"error": "Database offline"}), 500


@app.route('/api/contact', methods=['POST'])
def contact():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')
        
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
     
        with open("messages.txt", "a", encoding="utf-8") as f:
            f.write(f"Date: {timestamp}\n")
            f.write(f"From: {name} ({email})\n")
            f.write(f"Message: {message}\n")
            f.write("-" * 30 + "\n")

        print(f"✅ Message received from {name}")
        return jsonify({"status": "success", "message": "Message saved!"}), 200
    except Exception as e:
        print(f"Error saving message: {e}")
        return jsonify({"status": "error", "message": "Could not save message"}), 500

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    

    print(f"🚀 Server booting up on port {port}...")
    app.run(host='0.0.0.0', port=port, debug=False)
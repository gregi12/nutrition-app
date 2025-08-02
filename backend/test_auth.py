import requests
import json

BASE_URL = "http://localhost:8001"

def test_authentication():
    print("🧪 Testing MyTrackAI Authentication")
    
    # Test user data
    test_user = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpass123"
    }
    
    print("\n1. Testing user registration...")
    response = requests.post(f"{BASE_URL}/auth/register", json=test_user)
    if response.status_code == 200:
        user_data = response.json()
        print(f"✅ User registered: {user_data['username']} ({user_data['email']})")
    else:
        print(f"❌ Registration failed: {response.status_code} - {response.text}")
        return
    
    print("\n2. Testing user login...")
    login_data = {
        "username": test_user["username"],
        "password": test_user["password"]
    }
    response = requests.post(f"{BASE_URL}/auth/login", data=login_data)
    if response.status_code == 200:
        token_data = response.json()
        access_token = token_data["access_token"]
        print(f"✅ Login successful! Token: {access_token[:50]}...")
    else:
        print(f"❌ Login failed: {response.status_code} - {response.text}")
        return
    
    print("\n3. Testing protected route (get user profile)...")
    headers = {"Authorization": f"Bearer {access_token}"}
    response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    if response.status_code == 200:
        profile = response.json()
        print(f"✅ Profile retrieved: {profile['username']} (ID: {profile['id']})")
    else:
        print(f"❌ Profile retrieval failed: {response.status_code} - {response.text}")
    
    print("\n4. Testing profile update...")
    profile_data = {
        "height": 175.0,
        "weight": 70.0,
        "age": 25,
        "gender": "male",
        "goal": "muscle_gain",
        "activity_level": "moderately_active"
    }
    response = requests.put(f"{BASE_URL}/auth/me/profile", json=profile_data, headers=headers)
    if response.status_code == 200:
        updated_profile = response.json()
        print(f"✅ Profile updated: Height {updated_profile['height']}cm, Goal: {updated_profile['goal']}")
    else:
        print(f"❌ Profile update failed: {response.status_code} - {response.text}")
    
    print("\n🎉 Authentication system test complete!")

if __name__ == "__main__":
    test_authentication()
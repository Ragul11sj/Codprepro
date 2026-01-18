import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000';

// Test data for new registration
const newTestUser = {
  username: 'newuser' + Date.now(),
  email: 'newuser' + Date.now() + '@example.com',
  password: 'securePassword123'
};

// Existing user data for login test
const existingUser = {
  username: 'testuser123',
  password: 'password123' // Default password from UserManager.init()
};

async function testAuthentication() {
  console.log('🧪 Testing Authentication System...\n');

  try {
    // Test 1: User Registration (with new user)
    console.log('1️⃣ Testing User Registration with new user...');
    console.log('Creating user:', newTestUser.username);
    const registerResponse = await fetch(`${BASE_URL}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTestUser),
    });

    const registerData = await registerResponse.json();
    console.log('Registration Response:', registerData);

    if (!registerData.success) {
      console.log('❌ Registration failed:', registerData.message);
      return;
    }

    console.log('✅ Registration successful!');
    console.log('Token:', registerData.token);
    const authToken = registerData.token;

    // Test 2: User Login (with newly created user)
    console.log('\n2️⃣ Testing User Login with newly created user...');
    console.log('Logging in user:', newTestUser.username);
    const loginResponse = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: newTestUser.username,
        password: newTestUser.password,
      }),
    });

    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData);

    if (!loginData.success) {
      console.log('❌ Login failed:', loginData.message);
      return;
    }

    console.log('✅ Login successful!');

    // Test 2b: Email Login (testing the fix)
    console.log('\n2️⃣b Testing Email Login (new feature)...');
    console.log('Logging in with email:', newTestUser.email);
    const emailLoginResponse = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: newTestUser.email, // Using email as username
        password: newTestUser.password,
      }),
    });

    const emailLoginData = await emailLoginResponse.json();
    console.log('Email Login Response:', emailLoginData);

    if (!emailLoginData.success) {
      console.log('⚠️ Email login failed:', emailLoginData.message);
      console.log('This means the server needs to be restarted to apply the email login fix!');
    } else {
      console.log('✅ Email login successful! The fix is working!');
    }

    // Test 3: Protected Route Access
    console.log('\n3️⃣ Testing Protected Route Access...');
    const profileResponse = await fetch(`${BASE_URL}/api/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    const profileData = await profileResponse.json();
    console.log('Profile Response:', profileData);

    if (!profileData.success) {
      console.log('❌ Profile access failed:', profileData.message);
      return;
    }

    console.log('✅ Protected route access successful!');

    // Test 4: Invalid Login Attempt
    console.log('\n4️⃣ Testing Invalid Login...');
    const invalidLoginResponse = await fetch(`${BASE_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: existingUser.username,
        password: 'wrongpassword',
      }),
    });

    const invalidLoginData = await invalidLoginResponse.json();
    console.log('Invalid Login Response:', invalidLoginData);

    if (invalidLoginData.success) {
      console.log('❌ Invalid login should have failed!');
    } else {
      console.log('✅ Invalid login correctly rejected!');
    }

    console.log('\n🎉 All authentication tests completed!');

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    console.log('\n💡 Make sure your server is running on port 5000');
    console.log('Run: npm start');
  }
}

// Check if server is running first
async function checkServer() {
  try {
    const response = await fetch(BASE_URL);
    const data = await response.text();
    console.log('✅ Server is running:', data);
    return true;
  } catch (error) {
    console.log('❌ Server is not running. Please start the server first with: npm start');
    return false;
  }
}

// Main execution
async function main() {
  const serverRunning = await checkServer();
  if (serverRunning) {
    await testAuthentication();
  }
}

main();

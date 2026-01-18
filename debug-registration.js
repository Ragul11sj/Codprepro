import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000';

async function testRegistration() {
  console.log('🔍 Testing Registration Debug...\n');

  try {
    // Test 1: Check server is running
    console.log('1️⃣ Checking server status...');
    const serverResponse = await fetch(BASE_URL);
    const serverText = await serverResponse.text();
    console.log('✅ Server response:', serverText);

    // Test 2: Check current users in database
    console.log('\n2️⃣ Checking current users in database...');
    const usersResponse = await fetch(`${BASE_URL}/api/debug/users`);
    const usersData = await usersResponse.json();
    console.log('👥 Current users:', usersData);

    // Test 3: Try registration
    console.log('\n3️⃣ Attempting registration...');
    const testUser = {
      username: 'debuguser' + Date.now(),
      email: 'debuguser@test.com',
      password: 'testpassword123'
    };

    console.log('📝 Registering user:', { 
      username: testUser.username, 
      email: testUser.email, 
      password: '[HIDDEN]' 
    });

    const registerResponse = await fetch(`${BASE_URL}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testUser),
    });

    const registerData = await registerResponse.json();
    console.log('📋 Registration response:', registerData);
    console.log('📊 Response status:', registerResponse.status);

    // Test 4: Check users again after registration
    console.log('\n4️⃣ Checking users after registration...');
    const usersAfterResponse = await fetch(`${BASE_URL}/api/debug/users`);
    const usersAfterData = await usersAfterResponse.json();
    console.log('👥 Users after registration:', usersAfterData);

  } catch (error) {
    console.error('❌ Debug test failed:', error.message);
    console.log('\n💡 Make sure your server is running on port 5000');
  }
}

testRegistration();

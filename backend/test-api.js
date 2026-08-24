const http = require('http');

function makeRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ statusCode: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);

    if (postData) {
      req.write(JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- 1. Testing Registration ---');
  const regRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/register',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    name: 'Intern Developer',
    email: 'intern@maincrafts.com',
    password: 'securepassword123'
  });

  console.log('Register Response Status:', regRes.statusCode);
  console.log('Register Response Body:', regRes.body);

  if (!regRes.body.token) {
    console.error('Registration failed!');
    return;
  }

  const token = regRes.body.token;

  console.log('\n--- 2. Testing Login ---');
  const loginRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    email: 'intern@maincrafts.com',
    password: 'securepassword123'
  });

  console.log('Login Response Status:', loginRes.statusCode);
  console.log('Login Response Body Token Exists:', !!loginRes.body.token);

  console.log('\n--- 3. Testing Protected Profile Route with Token ---');
  const profileRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/profile',
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  console.log('Protected Route Status:', profileRes.statusCode);
  console.log('Protected User Profile:', profileRes.body);

  console.log('\n--- 4. Testing Protected Profile Route WITHOUT Token (Should fail 401) ---');
  const unauthorizedRes = await makeRequest({
    hostname: 'localhost',
    port: 5000,
    path: '/api/profile',
    method: 'GET'
  });

  console.log('Unauthorized Route Status:', unauthorizedRes.statusCode);
  console.log('Unauthorized Response:', unauthorizedRes.body);
}

runTests();

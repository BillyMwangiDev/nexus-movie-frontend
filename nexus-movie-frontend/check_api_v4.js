
import https from 'https';

const BASE_URL = 'nexus-movie-app.onrender.com';

function request(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: 443,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10s timeout
    };

    if (body) {
      options.headers['Content-Length'] = Buffer.byteLength(body);
    }

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ status: res.statusCode, body: data });
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timed out'));
    });

    if (body) {
      req.write(body);
    }

    req.end();
  });
}

async function check() {
  console.log('Starting API Check...');

  // 1. Trending
  try {
    console.log('Checking GET /api/movies/trending/ ...');
    const res = await request('/api/movies/trending/');
    console.log(`Status: ${res.status}`);
    console.log(`Preview: ${res.body.substring(0, 100)}`);
  } catch (err) {
    console.error('Trending Check Failed:', err.message);
  }

  // 2. Register
  try {
    console.log('Checking POST /api/auth/register/ ...');
    const res = await request('/api/auth/register/', 'POST', JSON.stringify({
      username: 'test_user_v4',
      email: 'test_v4@example.com',
      password: 'StrongPass123!'
    }));
    console.log(`Status: ${res.status}`);
    console.log(`Body: ${res.body}`);
  } catch (err) {
    console.error('Register Check Failed:', err.message);
  }
}

check();

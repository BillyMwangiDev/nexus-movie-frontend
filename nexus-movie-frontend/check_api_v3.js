import fetch from 'node-fetch';

const BASE_URL = 'https://nexus-movie-app.onrender.com';

async function check() {
  console.log('Checking API...');

  // 1. Check Trending (GET)
  try {
    const res = await fetch(`${BASE_URL}/api/movies/trending/`);
    console.log(`GET /api/movies/trending/ -> Status: ${res.status}`);
    if (!res.ok) {
      console.log('Body:', await res.text());
    } else {
      console.log('Body preview:', (await res.text()).substring(0, 100));
    }
  } catch (err) {
    console.error('GET failed:', err.message);
  }

  // 2. Check Register (POST) - Dry run / invalid data to check endpoint existence
  try {
    const res = await fetch(`${BASE_URL}/api/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'temp', password: '123' }) // Missing email, should 400
    });
    console.log(`POST /api/auth/register/ -> Status: ${res.status}`);
    console.log('Body:', await res.text());
  } catch (err) {
    console.error('POST failed:', err.message);
  }
}

check();

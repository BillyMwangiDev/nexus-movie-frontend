const fetch = require('node-fetch');
const fs = require('fs');

async function checkApi() {
  try {
    const response = await fetch('https://nexus-movie-app.onrender.com/api/movies/trending/');
    const data = await response.json();
    fs.writeFileSync('api_check.json', JSON.stringify(data, null, 2));
    console.log('Successfully wrote api_check.json');
  } catch (error) {
    console.error('Error fetching API:', error);
  }
}

checkApi();

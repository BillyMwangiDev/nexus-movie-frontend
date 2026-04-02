const fs = require('fs');

async function checkApi() {
  try {
    console.log('Fetching trending...');
    const trendRes = await fetch('https://nexus-movie-app.onrender.com/api/movies/trending/');
    const trendData = await trendRes.json();
    const firstMovie = trendData.results[0];
    console.log(`Checking movie: ${firstMovie.title} (${firstMovie.id})`);

    console.log('Fetching details...');
    const detailRes = await fetch(`https://nexus-movie-app.onrender.com/api/movies/${firstMovie.id}/`);
    const detailData = await detailRes.json();

    fs.writeFileSync('api_response.json', JSON.stringify(detailData, null, 2));
    console.log('Wrote response to api_response.json');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkApi();

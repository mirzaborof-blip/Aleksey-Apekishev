const https = require('https');

https.get('https://prof-zabory.ru/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src="([^">]+)"/g);
    if (matches) {
      matches.forEach(m => console.log(m));
    }
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});

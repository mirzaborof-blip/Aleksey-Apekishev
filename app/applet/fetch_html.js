const https = require('https');
const fs = require('fs');

https.get('https://prof-zabory.ru/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('/app/applet/prof-zabory.html', data);
    console.log('Saved to /app/applet/prof-zabory.html');
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});

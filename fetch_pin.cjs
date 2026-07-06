const https = require('https');

https.get('https://pin.it/2esvKoZ7J', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const match = data.match(/<meta property="og:image" content="([^"]+)"/);
    if (match) {
      console.log("IMAGE_URL:", match[1]);
    } else {
      console.log("No og:image found.");
    }
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});

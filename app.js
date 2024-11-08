const lambda = require("./index");
const express = require("express");
const path = require("path");
const fs = require("fs");
const https = require("https");
const http = require("http");


// IMG Proxy
const imgproxy_http = express();

imgproxy_http.get("//auto/:width/:height/sm/1/:b64url", function (req, res) {
  console.log("req.url", req.url);

  const { width, height, b64url } = req.params;

  // Pass these parameters to lambda.handler
  lambda.handler(
    {
      queryStringParameters: { w: width, h: height },
      pathParameters: {
        url: b64url
      }
    },
    null,
    async function (something, callback) {
      console.log("callback: ", callback.statusCode, callback.headers);

      res
        .status(callback.statusCode)
        .header(callback.headers)
        .send(Buffer.from(callback.body, 'base64'));
    }
  );
});

http.createServer(imgproxy_http).listen(5000, function() 
{
  console.log("Image Proxy Server is listening on HTTP port 5000");
}
);


// FILESERVER
const fileserver_https = express();

fileserver_https.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Move on to the next middleware/route handler
});

// Serve static files from the "assets" folder
fileserver_https.use("/kits", express.static(path.join(__dirname, "assets/kits")));

const httpsOptions = 
{
  key: fs.readFileSync("server.key"),
  cert: fs.readFileSync("server.cert")
};

https.createServer(httpsOptions,fileserver_https).listen(5001, function()
{
  console.log("File Server is listening on HTTPS port 5001");
}
);

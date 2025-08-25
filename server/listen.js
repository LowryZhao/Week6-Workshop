const http = require('http').Server(require('express')());
module.exports = (port = 3001) => {
  http.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
  return http;
};
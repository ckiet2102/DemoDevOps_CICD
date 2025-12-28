const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello DevOps!');
});

// Only listen if not creating a supertest request - this prevents EADDRINUSE errors during multiple test runs
if (require.main === module) {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`);
  });
}

module.exports = app;

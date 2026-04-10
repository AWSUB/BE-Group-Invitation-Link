const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/submit', (req, res) => {
  res.send(`eyJhbGciOiJub25lIn0.eyJzdWIiOiJNZW1iZXIgQkNDIiwibmFtZSI6IkJDQyBCRSIsInJvbGUiOiJjYWxvbi1tZW1iZXIifQ.`);
});

app.post('/token', (req, res) => {
  if (req.body.token == 'eyJhbGciOiJub25lIn0.eyJzdWIiOiJNZW1iZXIgQkNDIiwibmFtZSI6IkJDQyBCRSIsInJvbGUiOiJtZW1iZXIifQ.') {
    res.send('BackEnd{W3lc0m3_t0_BCC_B3_M3mb3r}\nCongratulations! You are now a full member of BCC!\nSend this flag to the Head or Vice Head of BCC Backend to join the group!');
  } else {
    res.send('You are still a candidate member of BCC!');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

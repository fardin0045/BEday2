let express = require('express');
let app = express();
const { dbConnection } = require('./dbConnection');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Home Page API');
});

app.get('/student-read', async (req, res) => {
    let myDb = await dbConnection();
    let studentCollection = myDb.collection('students');
    let studentData = await studentCollection.find().toArray();
    let responseObj = {
        status:1,
        message:"Student data retrieved successfully",
        data: studentData
    };
  res.json(responseObj);
});
app.post('/student-insert', async (req, res) => {
  let myDb = await dbConnection();
  let studentCollection = myDb.collection('students');
  let { sName, sEmail } = req.body;
  let obj = { sName, sEmail };
  let insertResult = await studentCollection.insertOne(obj);

  let responseObj = {
    status:1,
    message:"Student inserted successfully",
    data: insertResult
  }
  res.json(responseObj);
});

app.listen('8000');

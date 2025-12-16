const express = require('express');
const path = require('path');

const app = express();

const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;
  const heightM = height / 100; 
  const bmi = (weight / (heightM * heightM)).toFixed(2);
  
  let category, color;
  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#3498db'; 
  } else if (bmi < 24.9) {
    category = 'Normal weight';
    color = '#2ecc71'; 
  } else if (bmi < 29.9) {
    category = 'Overweight';
    color = '#f39c12'; 
  } else {
    category = 'Obese';
    color = '#e74c3c'; 
  }
  
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f4f4f4;
                text-align: center;
            }
            h1 {
                color: #333;
            }
            p {
                font-size: 18px;
                margin: 10px 0;
            }
            .bmi-value {
                font-size: 24px;
                font-weight: bold;
            }
            .category {
                font-size: 20px;
                padding: 10px;
                border-radius: 4px;
                color: white;
                background-color: ${color};
                display: inline-block;
            }
            a {
                display: inline-block;
                margin-top: 20px;
                padding: 10px 20px;
                background-color: #4CAF50;
                color: white;
                text-decoration: none;
                border-radius: 4px;
            }
            a:hover {
                background-color: #45a049;
            }
        </style>
    </head>
    <body>
        <h1>BMI Calculation Result</h1>
        <p class="bmi-value">Your BMI is: ${bmi}</p>
        <p class="category">Category: ${category}</p>
        <a href="/">Calculate again</a>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});



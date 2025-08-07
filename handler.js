 const {sumRequestHandler} = require('./Sum');
 
 const requestHandler = (req, res) => {
 console.log(req.url, req.method);

 if (req.url === '/'){

   res.write(`
                                
  <html lang="en">
  <head>
    <title>Practice Set</title>
    <style>
      h1 {
        text-align: center;
        border: 2px solid black;
        padding: 10px;
        width: 50%;
        margin: 20px auto;
        background-color: #f0f0f0;
        border-radius: 8px;
      }
      a {
        display: block;
        text-align: center;
        margin-top: 20px;
        font-size: 18px;
        color: blue;
      }
    </style>
  </head>
  <body>
    <h1>WellCome to Calculator</h1>
  <a href="/calculator">Go to Calculator</a> 
  </body>
  </html>
`);

// PURE CODE 
//  res.write(`
    
//  <html lang="en">
//  <head>
//     <title>Practice Set</title>
//  </head>
//  <body>
//     <h1>WellCome to Calculator</h1>
//     <a href = "/calculator"> Go to Calculator </a>
//  </body>
//  </html>
//     `)

    return res.end();

 }else if(req.url.toLowerCase() === "/calculator"){


res.write(`
  <html lang="en">
  <head>
    <title>Practice Set</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f2f2f2;
      }

      h1 {
        text-align: center;
        margin-top: 40px;
      }

      form {
        width: 300px;
        margin: 40px auto;
        padding: 20px;
        border: 2px solid #ccc;
        border-radius: 10px;
        background-color: #fff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
      }

      input[type="text"] {
        width: 100%;
        padding: 10px;
        margin: 10px 0;
        border: 1px solid #aaa;
        border-radius: 5px;
        font-size: 16px;
      }

      input[type="submit"] {
        width: 100%;
        padding: 10px;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        font-size: 16px;
        cursor: pointer;
      }

      input[type="submit"]:hover {
        background-color: #45a049;
      }
    </style>
  </head>
  <body>
    <h1>Here is the Calculator</h1>
    <form action="/calculate-result" method="POST">
      <input type="text" placeholder="First Number" name="first" />
      <input type="text" placeholder="Second Number" name="second" />
      <input type="submit" value="Sum" />
    </form>
  </body>
  </html>
`);




//     res.write(`
    
//  <html lang="en">
//  <head>
//     <title>Practice Set</title>
//  </head>
//  <body>
//     <h1>Here is the  Calculator</h1>
//   <form action = "/calculate-result" method= "POST">
// <input type = "text" placeholder = "FirstNum" name= "first"/>
// <input type = "text" placeholder = "SecondNum" name= "Second"/>
// <input type="submit" value= "Sum">
//   </form>
//  </body>
//  </html>

//     `)
   return res.end();

 }else if (req.url.toLowerCase() === "/calculate-result" && req.method === 'POST'){
   return  sumRequestHandler(req, res);
   
 }



 res.write(`
  <html lang="en">
  <head>
    <title>Practice Set</title>
    <style>
      body {
        background-color: black;
        color: white;
        font-family: Arial, sans-serif;
        text-align: center;
        padding-top: 100px;
      }

      h1 {
        border: 2px solid red;
        padding: 20px;
        display: inline-block;
        border-radius: 10px;
        background-color: #1c1c1c;
      }

      a {
        display: inline-block;
        margin-top: 30px;
        padding: 10px 20px;
        background-color: #007BFF;
        color: white;
        text-decoration: none;
        border-radius: 5px;
        font-size: 16px;
        transition: background-color 0.3s ease;
      }

      a:hover {
        background-color: #0056b3;
      }
    </style>
  </head>
  <body>
    <h1>404 Page Not Found</h1>
    <br/>
    <a href="/">Go to Home</a>
  </body>
  </html>
`);


// res.write(`
    
//  <html lang="en">
//  <head>
//     <title>Practice Set</title>
//  </head>
//  <body>
//     <h1>404 page does not Found</h1>
//     <a href = "/">Go to home </a>
//  </body>
//  </html>
//     `)
    return res.end();

 }

exports.requestHandler = requestHandler;
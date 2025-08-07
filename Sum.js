

// const sumRequestHandler = (req, res) => {
// console.log("In Sum Request Handler", req.url);
// const body = [];
// req.on('data',chunk => body.push(chunk));
// req.on('end', ()=>{
//     const bodyStr = Buffer.concat(body).toString();
//     const params = new URLSearchParams(bodyStr);
//     const bodyObj = Object.fromEntries(params);
//     const result = Number(bodyObj.first) + Number(bodyObj.second);
//     console.log(result);

// res.setHeader("Content-Type", "text/html"); 
// res.write(`
    
//  <html lang="en">
//  <head>
//     <title>Practice Set</title>
//  </head>
//  <body>
//     <h1>Your Sum is ${result}</h1>
//  </body>
//  </html>
//     `)
//     return res.end();
    
// });



// }

// exports.sumRequestHandler = sumRequestHandler;


const sumRequestHandler = (req, res) => {
  console.log("In Sum Request Handler", req.url);

  // Step 1: Prepare to collect the request body in chunks
  const body = [];

  // Step 2: Listen for incoming data
  req.on('data', chunk => {
    body.push(chunk);
  });

  // Step 3: Once all data is received
  req.on('end', () => {
    // Combine and convert Buffer to string
    const bodyStr = Buffer.concat(body).toString();

    // Parse the URL-encoded form data (e.g., first=5&second=3)
    const params = new URLSearchParams(bodyStr);

    // Convert to an object: { first: '5', second: '3' }
    const bodyObj = Object.fromEntries(params);

    // Convert values to numbers and calculate sum
    const result = Number(bodyObj.first) + Number(bodyObj.second);
    console.log("Sum is:", result);

    // Step 4: Send HTML response
    res.setHeader("Content-Type", "text/html"); // Important!

res.write(`
  <html lang="en">
    <head>
      <title>Practice Set</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: Arial, sans-serif;
          background: linear-gradient(to right, #ffecd2, #fcb69f); /* soft gradient */
        }

        h1 {
          padding: 20px 30px;
          border: 3px solid #4CAF50;
          border-radius: 10px;
          background: linear-gradient(to right, #00c6ff, #0072ff);
          color: white;
          font-size: 28px;
          box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
        }
      </style>
    </head>
    <body>
      <h1>Your Sum is ${result}</h1>
    </body>
  </html>
`);




    // res.write(`
    //   <html lang="en">
    //     <head>
    //       <title>Practice Set</title>
    //     </head>
    //     <body>
    //       <h1>Your Sum is ${result}</h1>
    //     </body>
    //   </html>
    // `);

    res.end(); // Close the response
  });
};

exports.sumRequestHandler = sumRequestHandler;

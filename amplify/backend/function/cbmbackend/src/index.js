const awsServerlessExpress = require('aws-serverless-express');
const app = require('./app.js'); // import your express app
const server = awsServerlessExpress.createServer(app);

exports.handler = (event, context) => {
  return awsServerlessExpress.proxy(server, event, context);
};
// exports.handler = async (event) => {
//   console.log("Lambda invoked ✅", JSON.stringify(event));

//   return {
//     statusCode: 200,
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ message: "Lambda working fine ✅" }),
//   };
// };

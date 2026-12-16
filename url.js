const url = require("url");
let myurl = "https://www.google.com:8080/search?id=10";
let result = url.parse(myurl, true);
console.log(result);



// this is the result it give
// Url {
//   protocol: 'https:',
//   slashes: true,
//   auth: null,
//   host: 'www.google.com:8080',
//   port: '8080',
//   hostname: 'www.google.com',
//   hash: null,
//   search: '?id=10',
//   query: [Object: null prototype] { id: '10' },
//   pathname: '/search',
//   path: '/search?id=10',
//   href: 'https://www.google.com:8080/search?id=10'
// }
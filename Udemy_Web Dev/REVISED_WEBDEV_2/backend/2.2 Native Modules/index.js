const fs = require("fs");

fs.writeFileSync("File.txt","Hello from node written from node.js",(err)=>{
    if(err) throw err;
    console.log("Written successfully from index.js!");
    
});

fs.readFile('./File.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});


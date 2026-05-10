const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const analyzeBook = require("../services/aiService");

const uploadBook = async (req,res) => {

try{

const filePath = req.file.path;

let text = "";

const extension =
path.extname(req.file.originalname);

if(extension === ".pdf"){

const buffer =
fs.readFileSync(filePath);

const data =
await pdfParse(buffer);

text = data.text;
}

else if(extension === ".docx"){

const result =
await mammoth.extractRawText({
path:filePath
});

text = result.value;
}

else if(extension === ".txt"){

text =
fs.readFileSync(filePath,"utf8");
}

const existingBooks = [];

const analysis =
await analyzeBook(
req.body.title,
text,
existingBooks
);

res.json(analysis);

}catch(error){

console.log(error);

res.status(500).json({
message:"Server Error"
});
}
};

module.exports = {
uploadBook
};

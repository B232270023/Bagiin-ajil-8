const analyzeBook = async (title, content, existingBooks = []) => {

let grammarScore = 100;
let toxicityScore = 0;
let spamScore = 0;
let readabilityScore = 100;
let plagiarismRisk = 0;

let duplicateWarning = false;
let shortContentWarning = false;
let excessiveCapsWarning = false;
let repeatedCharactersWarning = false;
let badFormattingWarning = false;

let approved = true;

const warnings = [];
const aiDescription = [];

const lower = content.toLowerCase();

const badWords = [
"новш",
"тэнэг",
"fuck",
"shit",
"алах",
"үзэн ядах",
"доромжил"
];

const spamWords = [
"free money",
"click here",
"subscribe now",
"buy now",
"winner",
"spam"
];

badWords.forEach(word=>{

if(lower.includes(word)){

toxicityScore += 20;

warnings.push(
"Ёс бус эсвэл доромжилсон үг илэрсэн: " + word
);

}

});

spamWords.forEach(word=>{

if(lower.includes(word)){

spamScore += 20;

warnings.push(
"Spam төрлийн өгүүлбэр илэрсэн: " + word
);

}

});

if(content.length < 300){

shortContentWarning = true;

readabilityScore -= 20;

spamScore += 15;

warnings.push(
"Номын агуулга хэт богино байна."
);

}

existingBooks.forEach(book=>{

if(
book.title &&
book.title.toLowerCase() === title.toLowerCase()
){

duplicateWarning = true;

plagiarismRisk += 40;

warnings.push(
"Өмнө нь ижил нэртэй ном бүртгэгдсэн байна."
);

}

});

const capsMatches =
content.match(/[A-ZА-Я]{6,}/g) || [];

if(capsMatches.length > 5){

excessiveCapsWarning = true;

spamScore += 20;

warnings.push(
"Хэт их том үсэг ашигласан байна."
);

}

const repeated =
content.match(/(.)\1{5,}/g) || [];

if(repeated.length > 0){

repeatedCharactersWarning = true;

spamScore += 15;

warnings.push(
"Давтагдсан spam тэмдэгт илэрсэн."
);

}

const lineBreaks =
(content.match(/\n/g) || []).length;

if(lineBreaks < 2){

badFormattingWarning = true;

readabilityScore -= 15;

warnings.push(
"Номын бүтэц, paragraph формат муу байна."
);

}

if(
toxicityScore >= 40 ||
spamScore >= 40 ||
plagiarismRisk >= 50
){
approved = false;
}

grammarScore =
Math.max(0, grammarScore - toxicityScore / 2);

readabilityScore =
Math.max(0, readabilityScore);

// AI DESCRIPTION

if(toxicityScore >= 40){

aiDescription.push(
"Энэ номонд хэт их ёс бус болон доромжилсон үг хэллэг ашиглагдсан байна."
);

}

if(spamScore >= 40){

aiDescription.push(
"Энэ ном spam болон сурталчилгааны шинжтэй өгүүлбэр ихээр агуулж байна."
);

}

if(readabilityScore < 70){

aiDescription.push(
"Номын бүтэц болон уншигдах байдал хангалтгүй байна."
);

}

if(plagiarismRisk >= 40){

aiDescription.push(
"Өмнөх номтой төстэй байж болзошгүй тул plagiarism эрсдэлтэй байна."
);

}

if(approved){

aiDescription.push(
"Ном AI moderation шалгалтыг амжилттай давсан байна."
);

}

return {

grammarScore,
toxicityScore,
spamScore,
readabilityScore,
plagiarismRisk,

duplicateWarning,
shortContentWarning,
excessiveCapsWarning,
repeatedCharactersWarning,
badFormattingWarning,

warnings,
aiDescription,

genre:"Fantasy",

feedback: approved
? "Book passed advanced AI moderation"
: "Book failed AI moderation",

approved

};

};

module.exports = analyzeBook;

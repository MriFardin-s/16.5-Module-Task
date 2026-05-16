const statement = 'I am a hard working person';

let words = statement.split(' ');
let rev = [];

for( let i = 0; i < words.length; i++){
    const word = words[i];
    rev.unshift(word);
}
// console.log(rev);
const revStatement = rev.join(' ');
console.log(revStatement);



// Task 1: Decode the Following Reversed Messages //

let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let reversedMessage1 = message1.split('').reverse().join('');
console.log(reversedMessage1);

let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let reversedMessage2 = message2.split('').reverse().join('');
console.log(reversedMessage2);

let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI.lanoisseforp a ekil leef ot evah t'nod uoY";
let reversedMessage3 = message3.split('').reverse().join('');
console.log(reversedMessage3);

let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let reversedMessage4 = message4.split('').reverse().join('');
console.log(reversedMessage4);


// Task 2: Write your own reverse methods //
let myMessage1 = "What a privilege it is to be challenged by a life you created on purpose!";
let reversedmyMessage1 = myMessage1.split('').reverse().join('');
console.log("My quote #1 reversed:", reversedmyMessage1);

let myMessage2 = "Act as if what you do makes a difference. It does. - WIlliam James";
let reversedmyMessage2 = myMessage2.split('').reverse().join('');
console.log("My quote #2 reversed:", reversedmyMessage2);
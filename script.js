let username = "";
let progress = 0;
let affection = 0; // poin obsesi
let storyIndex = 0;

const storyData = [
{
text: (name)=>`${name} adalah siswi polos yang baru saja pindah ke SMA Haruno.\n\nHari pertamanya terasa canggung... sampai ia menyadari seseorang menatapnya sejak tadi.`,
choices: [{text:"Lihat ke arah tatapan itu", next:1}]
},

{
text: ()=>`Seorang siswa laki-laki dengan mata tajam duduk di pojok kelas.\nNamanya... Chaeul Niki.\n\nTatapannya penuh cinta. Terlalu penuh.`,
choices: [
{text:"Duduk di dekatnya", next:2, affection:1},
{text:"Duduk jauh darinya", next:3}
]
},

{
text: ()=>`Chaeul terlihat gugup saat kamu duduk di sampingnya.\nTangannya gemetar kecil.\n\nTiba-tiba ia panik.`,
choices: [{text:"Apa yang terjadi?", next:4}]
},

{
text: ()=>`Kamu memilih duduk jauh.\nNamun... kamu tetap bisa merasakan tatapannya menusuk punggungmu.`,
choices: [{text:"Abaikan saja", next:4}]
},

{
text: ()=>`"P-penaku hilang..." katanya pelan.\nIa terlihat hampir putus asa.`,
choices: [
{text:"Pinjamkan pulpenmu", next:5, affection:2},
{text:"Biarkan dia mencari sendiri", next:6}
]
},

{
text: ()=>`Ia menerima pulpenmu.\nWajahnya memerah.\n\nSejak saat itu, ia mulai memperhatikan setiap detail tentangmu.`,
choices: [{text:"Hari berganti...", next:7}]
},

{
text: ()=>`Ia menemukan pulpennya sendiri.\nNamun ia terlihat kecewa.\nSeperti kehilangan kesempatan.`,
choices: [{text:"Hari berganti...", next:7}]
},

{
text: (name)=>`Beberapa minggu berlalu.\n\n${name} mulai menyadari Chaeul selalu ada.\nDi kantin.\nDi perpustakaan.\nBahkan di depan rumah.`,
choices: [
{text:"Konfrontasi dia", next:8},
{text:"Biarkan saja", next:9, affection:1}
]
},

{
text: ()=>`Chaeul tersenyum.\n"Aku hanya ingin melindungimu."\nTatapannya... tidak normal.`,
choices: [
{text:"Terima perlindungannya", next:10, affection:2},
{text:"Minta dia berhenti", next:11}
]
},

{
text: ()=>`Kamu membiarkannya.\nIa semakin sering muncul.\nSemakin posesif.`,
choices: [{text:"Lanjut...", next:10}]
},

{
text: ()=>`Ia mulai menjauhkanmu dari teman-temanmu.\nBeberapa rumor aneh mulai tersebar.`,
choices: [
{text:"Tetap di sisinya", next:12, affection:2},
{text:"Menjauh darinya", next:13}
]
},

{
text: ()=>`Ia terlihat terluka.\nTapi senyumnya tetap ada.\nItu membuatmu merinding.`,
choices: [{text:"Lanjut...", next:13}]
},

{
text: ()=>`Suatu malam, ia menyatakan cinta.\nMatanya dipenuhi obsesi.`,
choices: [
{text:"Terima", next:"ending"},
{text:"Tolak", next:"ending"}
]
},

{
text: ()=>`Ia mulai kehilangan kendali.\nBeberapa siswa tiba-tiba pindah sekolah.\nSuasana menjadi mencekam.`,
choices: [{text:"Hadapi dia", next:"ending"}]
}
];

function switchScreen(current, next) {
document.getElementById(current).classList.remove("active");
document.getElementById(next).classList.add("active");
}

function goToLoading() {
switchScreen("startScreen", "loadingScreen");
let interval = setInterval(() => {
progress++;
document.getElementById("progress").style.width = progress + "%";
document.getElementById("percent").innerText = progress + "%";

if (progress >= 100) {
clearInterval(interval);
setTimeout(() => {
switchScreen("loadingScreen", "nameScreen");
}, 500);
}
}, 20);
}

function startStory() {
username = document.getElementById("username").value;
if (username === "") username = "Anna";
switchScreen("nameScreen", "storyScreen");
showStory(0);
}

function showStory(index) {

if (index === "ending") {
showEnding();
return;
}

let data = storyData[index];
let text = typeof data.text === "function" ? data.text(username) : data.text;

document.getElementById("storyText").innerText = text;

let choicesHTML = "";
data.choices.forEach(choice => {
choicesHTML += `<button onclick="chooseOption('${choice.next}', ${choice.affection || 0})">${choice.text}</button>`;
});

document.getElementById("choices").innerHTML = choicesHTML;
}

function chooseOption(next, aff) {

affection += aff;

// 🔥 efek obsesi mulai terasa
if (affection >= 3) {
document.body.classList.add("obsessed");
if (heartbeat) {
heartbeat.volume = 0.3;
heartbeat.play();
}
}

// 🔥 obsesi parah
if (affection >= 6) {
document.getElementById("storyText").classList.add("glitch");
if (whisper) whisper.play();
}

if (next === "ending") {
showEnding();
} else {
showStory(parseInt(next));
}
}

function showEnding() {

let endingText = "";

if (affection >= 6) {
endingText =
"🌸 HAPPY ENDING 🌸\n\n" +
"Chaeul berubah menjadi lebih lembut.\n" +
"Obsesi itu berubah menjadi cinta yang tulus.\n\n" +
username + " dan Chaeul akhirnya bersama tanpa paksaan.";
}
else if (affection >= 3) {
endingText =
"💔 SAD ENDING 💔\n\n" +
"Perasaan Chaeul terlalu besar.\n" +
"Ia menghancurkan banyak hal demi cinta.\n\n" +
username + " tersenyum... tapi hatinya lelah.";
}
else {
document.body.classList.add("danger");
document.body.classList.add("eye-bg");

endingText =
"🔪 BAD ENDING 🔪\n\n" +
username + " terbangun di ruangan gelap.\n" +
"Basement rumah Chaeul.\n\n" +
"'Sekarang kamu milikku selamanya.'";
}

document.getElementById("storyText").innerText = endingText;
document.getElementById("choices").innerHTML =
`<button onclick="location.reload()">Main Lagi</button>`;
}
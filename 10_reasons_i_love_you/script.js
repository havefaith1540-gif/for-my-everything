const reasons = [
  {title:"The way you smile",copy:"Your smile has this unfair ability to make me smile even more when i see it. i dont know how do you compare me and my dimples with this cute ass smile istg.",caption:"",image:"images/reason1.jpg"},
  {title:"You make me laugh.",copy:"Even when I don't feel like laughing, somehow you find a way. I love our silly jokes, our random conversations, and how you dont stop talking about catboys and buttplugs",caption:"",image:"images/reason2.jpg"},
  {title:"Your beautiful heart.",copy:"I love how much you care. The little things you notice, the kindness you show, and the way you talk literally shows how cute and innocent you are. knowing you more makes me feel bad when i stopped talking to you for this missunderstanding till now. and just know not talking to you alone is proof that back then i still thought ur literally the kindest soul ever. i am still sorry till now🥲",caption:"",image:"images/reason3.png"},
  {title:"I can be myself.",copy:"With you, I don't have to pretend to be cooler, funnier, or anything other than me. That comfort is rare and literally you reminded me of it again in your cute letter you just sent",caption:"my safe place and fav place",image:"images/reason4.png"},
  {title:"Life Changing",copy:"literally i cant believe that coming home everyday i want to talk to you, and spent hours talking to you,5alas you became part of my life and changed alot specially how i feel and maybe how i thought about something and ofc alot in my day and this alone show how much influence your cute ass have on me ",caption:"",image:"images/reason5.png"},
  {title:"You make life brighter.",copy:"literally whenever i feel sick,sad,sleepy,failing in life, anything literally i come talk to you cause i know how much better i will feel right after it. + you look like an angel whats better than this (you know i had to add my fav pic)",caption:"",image:"images/reason6.jpg"},
  {title:"Your strength.",copy:"I admire the way you keep going, the way you face things, and the person you are becoming. I hope you see in yourself even a little of what I see in you specially with how you feel about qodorat.",caption:"smartest girl ever",image:"images/reason7.jpg"},
  {title:"Our conversations.",copy:"From the serious talks to the most random nonsense, I never run out of things to say to you. And even when we have nothing to say, I still love annoying you🙄",caption:"",image:"images/reason8.png"},
  {title:"You inspire me.",copy:"You make me want to grow, to try harder, and to be a better person. Not because you ask me to, but because loving you makes me want to be better so i can give you the world my love.(you look cute here i just wanted to add this pic)",caption:"",image:"images/reason9.jpg"},
  {title:"Because you're you",copy:"there is not even a single reason or something to indicate my love in you i just love the whole package: your voice notes,your dumbass hamada helal stickers, your airbnbs, you adoring manga more than me, you wanting me to be a catboy(i wont), and every little thing that makes you who you are. I want you. Always.",caption:"my favorite thing ever",image:"images/reason10.png"}
];

const intro = {
  eyebrow:"BEFORE WE BEGIN", number:"A NOTE FOR YOU",
  title:"10 reasons<br><em>I love you.</em>",
  copy:"I could probably write a million, but here is ten for now, ill save some for when we get married. Each page is just one more way of saying how much you mean to me bby.",
  caption:"", signature:"mwahhh",
  progress:"bamot fek enta", numberLabel:"00 / 10", button:"Start reading",
  image:"images/reason1.jpg",
};
const kissBreak = {
  kind: "kiss",
  title: "Kiss<br><em>break!</em>",
  copy: "Okay, pause.you owe me alot of kisses. No skipping this part pay up the debt.🙄",
  caption: "MOST IMPORTANT PART",
  signature: "mwahhhhhhhhhhhhhhhhhhhhhhh ♡",
  image:"images/kiss.png",
};
const pages = [...reasons.slice(0, 4), kissBreak, ...reasons.slice(4)];
let page = -1;
let kissSent = false;

const $ = id => document.getElementById(id);
const image = $("chapterImage");
const placeholder = $("photoPlaceholder");
image.addEventListener("error", () => placeholder.classList.add("visible"));
image.addEventListener("load", () => placeholder.classList.remove("visible"));

function render() {
  const isIntro = page === -1;
  const item = isIntro ? intro : pages[page];
  const isKiss = !isIntro && item.kind === "kiss";
  image.src = item.image || "images/replace-this-photo.jpg";
  const reasonNumber = isIntro ? 0 : isKiss ? 4 : page < 4 ? page + 1 : page;

  $("eyebrow").textContent = isIntro ? item.eyebrow : isKiss ? "A VERY IMPORTANT PAUSE" : `REASON NO. ${String(reasonNumber).padStart(2,"0")}`;
  $("chapterNumber").textContent = isIntro ? item.number : isKiss ? "A LITTLE INTERMISSION" : `REASON ${reasonNumber} OF 10`;
  $("chapterTitle").innerHTML = item.title || `${item.title}`;
  $("chapterCopy").textContent = item.copy;
  $("photoCaption").textContent = item.caption;
  $("signature").textContent = item.signature || (reasonNumber === 10 ? "and a million more reasons ♡" : "all for mangety");

  const completedReasons = isIntro ? 0 : isKiss ? 4 : reasonNumber;
  $("progressText").textContent = isIntro ? item.progress : isKiss ? "KISS BREAK ✦ TAKE YOUR TIME" : "10 REASONS I LOVE YOU";
  $("progressNumber").textContent = `${String(completedReasons).padStart(2,"0")} / 10`;
  $("progressFill").style.width = `${completedReasons * 10}%`;

  $("backButton").disabled = isIntro;
  $("nextButton").style.display = isKiss ? "inline-block" : "inline-block";
  $("nextButton").innerHTML = isIntro ? `${item.button} <span>→</span>` : page === pages.length - 1 ? `Read again <span>↻</span>` : isKiss ? `Back to the reasons <span>→</span>` : `Next <span>→</span>`;
  $("tapHint").textContent = isIntro ? "A LITTLE PAGE AT A TIME · MADE JUST FOR YOU" : isKiss ? "A KISS IS REQUIRED BEFORE CONTINUING" : reasonNumber === 10 ? "THAT'S TEN. BUT I COULD KEEP GOING." : "ONE MORE LITTLE REASON...";

  let kissButton = $("kissButton");
  if (isKiss) {
    if (!kissButton) {
      kissButton = document.createElement("button");
      kissButton.id = "kissButton";
      kissButton.className = "kiss-button";
      kissButton.type = "button";
      kissButton.textContent = "Tap for a kiss 💋";
      $("nextButton").parentNode.insertBefore(kissButton, $("nextButton"));
      kissButton.addEventListener("click", () => {
        kissSent = true;
        kissButton.textContent = "Mwaaaah! 💋";
        kissButton.classList.add("kiss-sent");
        $("signature").textContent = "kiss received. (my greedy ass wants more) ♡";
        $("chapterTitle").innerHTML = "Mwah!<br><em>💋</em>";
        $("chapterCopy").textContent = "There. One big kiss, just for you. Now you can keep reading, cutie.";
        $("confettiHeart").textContent = "💋";
        $("confettiHeart").classList.remove("pop");
        void $("confettiHeart").offsetWidth;
        $("confettiHeart").classList.add("pop");
      });
    }
    kissButton.style.display = "inline-block";
    kissButton.textContent = kissSent ? "Mwaaaah! 💋" : "Tap for a kiss 💋";
    kissButton.classList.toggle("kiss-sent", kissSent);
  } else if (kissButton) {
    kissButton.style.display = "none";
  }

  $("dots").innerHTML = reasons.map((_,i) => {
    const seqIndex = i < 4 ? i : i + 1;
    return `<button class="dot ${page === seqIndex ? "active" : ""}" aria-label="Go to reason ${i+1}" data-page="${seqIndex}"></button>`;
  }).join("");
  $("dots").querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => { page = Number(btn.dataset.page); render(); }));

  $("chapter").classList.remove("enter");
  void $("chapter").offsetWidth;
  $("chapter").classList.add("enter");
}

$("nextButton").addEventListener("click", () => {
  page = page >= pages.length - 1 ? -1 : page + 1;
  if (page === -1) kissSent = false;
  render();
  if (page >= 0) {
    $("confettiHeart").classList.remove("pop");
    void $("confettiHeart").offsetWidth;
    $("confettiHeart").classList.add("pop");
  }
});
$("backButton").addEventListener("click", () => { if (page > -1) page--; render(); });
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") $("nextButton").click();
  if (e.key === "ArrowLeft" && page > -1) $("backButton").click();
});
render();

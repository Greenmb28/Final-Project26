let quiz1Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "Yes, This is correct!",
  "No, Still the wrong answer",
];
let quiz1Number = 0;

document.querySelectorAll(".which_quiz1").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz1Number = e.target.attributes.choice.value;
    document.querySelector("#quiz1").textContent = quiz1Name[quiz1Number];
  });
});

let quiz2Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "Yes, This is correct!",
  "No, Still the wrong answer",
];
let quiz2Number = 0;

document.querySelectorAll(".which_quiz2").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz2Number = e.target.attributes.choice.value;
    document.querySelector("#quiz2").textContent = quiz2Name[quiz2Number];
  });
});


let quiz3Number = 0;
let quiz3Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
  "Yes, This is correct!",
];
let quiz3Number = 0;

document.querySelectorAll(".which_quiz3").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz3Number = e.target.attributes.choice.value;
    document.querySelector("#quiz3").textContent = quiz3Name[quiz3Number];
  });
});

let quiz4Number = 0;
let quiz4Name = [
    "Yes, This is correct!",
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
];
let quiz4Number = 0;

document.querySelectorAll(".which_quiz4").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz4Number = e.target.attributes.choice.value;
    document.querySelector("#quiz4").textContent = quiz4Name[quiz4Number];
  });
});

let quiz5Number = 0;
let quiz5Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
  "Yes, This is correct!",
];
let quiz5Number = 0;

document.querySelectorAll(".which_quiz5").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz5Number = e.target.attributes.choice.value;
    document.querySelector("#quiz5").textContent = quiz5Name[quiz5Number];
  });
});

let quiz6Number = 0;
let quiz6Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "Yes, This is correct!",
  "No, Still the wrong answer",
];
let quiz6Number = 0;

document.querySelectorAll(".which_quiz6").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz6Number = e.target.attributes.choice.value;
    document.querySelector("#quiz6").textContent = quiz6Name[quiz6Number];
  });
});

let quiz7Number = 0;
let quiz7Name = [
    "Yes, This is correct!",
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
];
let quiz7Number = 0;

document.querySelectorAll(".which_quiz7").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz7Number = e.target.attributes.choice.value;
    document.querySelector("#quiz7").textContent = quiz7Name[quiz7Number];
  });
});

let quiz8Number = 0;
let quiz82Name = [
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "Yes, This is correct!",
  "No, Still the wrong answer",
];
let quiz8Number = 0;

document.querySelectorAll(".which_quiz8").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz8Number = e.target.attributes.choice.value;
    document.querySelector("#quiz8").textContent = quiz8Name[quiz8Number];
  });
});

let quiz9Number = 0;
let quiz9Name = [
    "Yes, This is correct!",
  "No, This is the wrong ",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
];
let quiz9Number = 0;

document.querySelectorAll(".which_quiz9").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz9Number = e.target.attributes.choice.value;
    document.querySelector("#quiz9").textContent = quiz9Name[quiz9Number];
  });
});

let quiz10Number = 0;
let quiz10Name = [
  "No, This is the wrong ",
  "Yes, This is correct!",
  "No, This is the wrong  again",
  "No, Still the wrong answer",
];
let quiz10Number = 0;

document.querySelectorAll(".which_quiz10").forEach((e) => {
  addEventListener("click", (e) => {
    let quiz10Number = e.target.attributes.choice.value;
    document.querySelector("#quiz10").textContent = quiz10Name[quiz10Number];
  });
});

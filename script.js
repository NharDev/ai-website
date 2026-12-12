// my script for the AI website
// made by adam nhar


// this runs when every page opens
function start() {
  // the company pages have their own colors, so the theme is only for pages with the theme button
  var themeButton = document.getElementById("themeButton");
  if (themeButton != null && localStorage.getItem("theme") == "light") {
    document.body.classList.add("light");
    changeIcon();
  }
  if (localStorage.getItem("lang") == "ar") {
    toArabic();
  }
  sayHello();
  typeTitle();
}


// 1. the translate button (English / Arabic)
function translatePage() {
  if (localStorage.getItem("lang") == "ar") {
    localStorage.setItem("lang", "en");
    location.reload();
  } else {
    localStorage.setItem("lang", "ar");
    toArabic();
    sayHello();
    var title = document.getElementById("title");
    if (title != null) {
      title.innerHTML = title.getAttribute("data-text-ar");
    }
  }
}

function toArabic() {
  var items = document.querySelectorAll("[data-ar]");
  for (var i = 0; i < items.length; i++) {
    items[i].innerHTML = items[i].getAttribute("data-ar");
  }
  document.body.classList.add("arabic");
  document.getElementById("langButton").innerHTML = "English";
}


// 2. the night and day theme button
function changeTheme() {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
  changeIcon();
}

// the sun shows at night and the moon shows in the day
function changeIcon() {
  var icon = document.getElementById("themeIcon");
  if (document.body.classList.contains("light")) {
    icon.src = "icons/moon.svg";
  } else {
    icon.src = "icons/sun.svg";
  }
}


// 3. say good morning or good evening
function sayHello() {
  var hello = document.getElementById("hello");
  if (hello == null) {
    return;
  }

  var hour = new Date().getHours();
  var arabic = localStorage.getItem("lang") == "ar";
  var text = "Good evening!";
  if (arabic) {
    text = "مساء الخير!";
  }

  if (hour < 12) {
    text = "Good morning!";
    if (arabic) {
      text = "صباح الخير!";
    }
  }

  hello.innerHTML = text + " " + hello.innerHTML;
}


// 4. write the title letter by letter
var letter = 0;

function typeTitle() {
  var title = document.getElementById("title");
  if (title == null) {
    return;
  }

  var text = title.getAttribute("data-text");
  if (localStorage.getItem("lang") == "ar") {
    text = title.getAttribute("data-text-ar");
  }

  if (letter < text.length) {
    title.innerHTML = text.substring(0, letter + 1);
    letter = letter + 1;
    setTimeout(typeTitle, 90);
  }
}


// 5. the steps on the how page: show one step and hide the others
function showStep(number) {
  for (var i = 1; i <= 4; i++) {
    document.getElementById("step" + i).classList.add("hidden");
    document.getElementById("tab" + i).classList.remove("active");
  }
  document.getElementById("step" + number).classList.remove("hidden");
  document.getElementById("tab" + number).classList.add("active");
}


// 6. show all the models in the leaderboard
function showMore() {
  var rows = document.getElementsByClassName("more");
  for (var i = 0; i < rows.length; i++) {
    rows[i].classList.toggle("hidden");
  }
}

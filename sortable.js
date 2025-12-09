let allHeros = [];
let currentPage = 1;
let rows = 20;
let page = document.getElementById("pagination");
let prev = document.getElementById("prevPage");
let next = document.getElementById("nextPage");

fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then((heros) => {
    allHeros = parseData(heros);
    // currHeros = allHeros.slice(0, rows);
    page.textContent = currentPage;
    //
    fillTable();
    //
    initSelectLinstener();
    //
    initHeadsListners(heros);
  });

function reset() {
  currentPage = 1;
  page.textContent = currentPage;
  prev.disabled = true;
  next.disabled = false;
}

function initSelectLinstener() {
  let select = document.getElementById("select");

  select.addEventListener("input", () => {
    reset();

    rows = select.value;

    if (rows === "all") {
      rows = allHeros.length;
      prev.disabled = true;
      next.disabled = true;
    }
    rows = Number(rows);

    fillTable();
  });
}

function sorter(attr) {
  allHeros.sort((a, b) => {
    let aV = a[attr];
    let bV = b[attr];

    const aNum = Number(aV);
    const bNum = Number(bV);

    if (!isNaN(aNum) && !isNaN(bNum)) {
      return aNum - bNum;
    }

    if (aV === "-" && bV !== "-") return 1;
    if (aV !== "-" && bV === "-") return -1;
    if (aV === "-" && bV === "-") return 0;

    return String(aV).toLowerCase().localeCompare(String(bV).toLowerCase());
  });
}

let lastClicked = "";

function reverse(attr) {
  let heros = [];
  let dashes = [];
  for (let i = allHeros.length - 1; i >= 0; i--) {
    let hero = allHeros[i];
    if (hero[attr] === "-") {
      dashes.push(hero);
    } else {
      heros.push(hero);
    }
  }

  allHeros.forEach((h) => {
    console.log(h.full);
  });

  allHeros = heros.concat(dashes);

  allHeros = heros;
}

function initHeadsListners() {
  let heads = document.getElementsByTagName("th");

  for (const head of heads) {
    head.addEventListener("click", () => {
      sorter(head.id);

      if (head.id === lastClicked) {
        reverse(head.id);
      }

      lastClicked = head.id;

      fillTable();
    });
  }
}

function parseData(heros) {
  return heros.map((hero) => {
    let h = {};
    h.image = hero.images.xs || "-";
    h.name = hero.name || "-";
    h.full = hero.biography.fullName || "-";
    h.combat = hero.powerstats.combat || "-";
    h.durability = hero.powerstats.durability || "-";
    h.intelligence = hero.powerstats.intelligence || "-";
    h.power = hero.powerstats.power || "-";
    h.speed = hero.powerstats.speed || "-";
    h.strength = hero.powerstats.strength || "-";
    h.race = hero.appearance.race || "-";
    h.gender = hero.appearance.gender || "-";
    h.height = hero.appearance.height[0] || "0";
    h.weight = hero.appearance.weight[0] || "0";
    h.birth = hero.biography.placeOfBirth || "-";
    h.alignment = hero.biography.alignment || "-";
    return h;
  });
}

next.onclick = function () {
  if (currentPage < Math.ceil(allHeros.length / rows)) {
    currentPage++;
    prev.disabled = false;
  } else {
    next.disabled = true;
  }

  page.textContent = currentPage;

  fillTable();
};

prev.onclick = function () {
  if (currentPage > 1) {
    currentPage--;
    next.disabled = false;
  } else {
    prev.disabled = true;
  }

  page.textContent = currentPage;

  fillTable();
};

// let f = 0;

function fillTable() {
  let tbody = document.getElementsByTagName("tbody")[0];

  let start = rows * (currentPage - 1);
  let end = Math.min(start + rows, allHeros.length);

  let currHeros = allHeros.slice(start, end);

  // if (f === 2) {
  //   allHeros.forEach((h) => {
  //     console.log(h.full);
  //   });
  // }

  // f++;

  tbody.innerHTML = "";

  currHeros.forEach((hero) => {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td><img src="${hero.image}"></td>
        <td>${hero.name}</td>
        <td>${hero.full}</td>
        <td>${hero.combat}</td>
        <td>${hero.durability}</td>
        <td>${hero.intelligence}</td>
        <td>${hero.power}</td>
        <td>${hero.speed}</td>
        <td>${hero.strength}</td>
        <td>${hero.race}</td>
        <td>${hero.gender}</td>
        <td>${hero.height}</td>
        <td>${hero.weight}</td>
        <td>${hero.birth}</td>
        <td>${hero.alignment}</td>
      `;
    tbody.appendChild(row);
  });
}

let allHeros = [];
let currentPage = 1;
let rows = 20;
let page = document.getElementById("pagination");
let prev = document.getElementById("prevPage");
let next = document.getElementById("nextPage");

let displayedHeros = [];

fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then((heros) => {
    allHeros = parseData(heros);
    displayedHeros = [...allHeros];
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

let lastClicked = "";
let ascending = true;

function splitDashes(attr) {
  let heros = [];
  let dashes = [];

  for (let i = 0; i < displayedHeros.length; i++) {
    let hero = displayedHeros[i];

    if (typeof hero[attr] === "string" && hero[attr].includes("-")) {
      dashes.push(hero);
      continue;
    }

    heros.push(hero);
  }

  return [heros, dashes];
}

function toggleSort(attr) {
  if (lastClicked === attr) {
    ascending = !ascending;
  } else {
    ascending = true;
  }

  let parts = splitDashes(attr);

  parts[0].sort((a, b) => {
    let aV = a[attr] === "-" ? null : a[attr];
    let bV = b[attr] === "-" ? null : b[attr];

    if (attr === "weight") {
      aV = parseInt(aV);
      bV = parseInt(bV);
    } else if (attr === "height") {
      if (aV.includes("meters")) {
        aV = parseInt(aV) * 100;
      } else {
        aV = parseInt(aV);
      }

      if (bV.includes("meters")) {
        bV = parseInt(bV) * 100;
      } else {
        bV = parseInt(bV);
      }
    }

    const aNum = Number(aV);
    const bNum = Number(bV);

    if (aV === null && bV !== null) return 1;
    if (aV !== null && bV === null) return -1;
    if (aV === null && bV === null) return 0;

    if (!isNaN(aNum) && !isNaN(bNum)) {
      return ascending ? aNum - bNum : bNum - aNum;
    }

    return ascending
      ? String(aV).toLowerCase().localeCompare(String(bV).toLowerCase())
      : String(bV).toLowerCase().localeCompare(String(aV).toLowerCase());
  });

  lastClicked = attr;

  displayedHeros = parts[0].concat(parts[1]);

  currentPage = 1;
  fillTable();
}

function initHeadsListners() {
  let heads = document.getElementsByTagName("th");

  for (const head of heads) {
    head.addEventListener("click", () => {
      reset();
      toggleSort(head.id);
    });
  }

  let search = document.getElementsByTagName("input")[0];

  search.addEventListener("input", (input) => {
    reset();

    let val = input.target.value;

    displayedHeros = displayedHeros.filter((hero) => {
      let name = hero.name.toLowerCase();

      val = val.toLowerCase();

      return name.includes(val);
    });

    if (val === "") {
      displayedHeros = [...allHeros];
    }

    fillTable();

    displayedHeros = [...allHeros];
  });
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
    h.height = hero.appearance.height[1] || "-";
    if (/[-]/.test(h.height)) {
      h.height = "-";
    }
    h.weight = hero.appearance.weight[0] || "- lb";
    if (/[-]/.test(h.weight)) {
      h.weight = "-";
    }
    h.birth = hero.biography.placeOfBirth || "-";
    h.alignment = hero.biography.alignment || "-";
    return h;
  });
}

next.onclick = function () {
  currentPage = Math.min(
    currentPage + 1,
    Math.ceil(displayedHeros.length / rows)
  );
  prev.disabled = currentPage === 1;
  next.disabled = currentPage === Math.ceil(displayedHeros.length / rows);
  page.textContent = currentPage;
  fillTable();
};

prev.onclick = function () {
  currentPage = Math.max(currentPage - 1, 1);
  prev.disabled = currentPage === 1;
  next.disabled = currentPage === Math.ceil(displayedHeros.length / rows);
  page.textContent = currentPage;
  fillTable();
};

function fillTable() {
  let tbody = document.getElementsByTagName("tbody")[0];

  let start = rows * (currentPage - 1);
  let end = Math.min(start + rows, allHeros.length);

  let currHeros = displayedHeros.slice(start, end);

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

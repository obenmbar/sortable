let allHeros = [];
let currHeros = [];
let currentPage = 1;
let rows = 20;

fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then((heros) => {
    allHeros = parseData(heros);
    currHeros = allHeros.slice(0, rows);
    fillTable(currHeros, rows);
    initSelectLinstener(heros);
    initHeadsListners(heros);
  });

document.getElementById("nextPage").onclick = function () {
  currentPage++;
  currHeros = fillTable(heros);
};

function initSelectLinstener(heros) {
  let select = document.getElementById("select");

  select.addEventListener("input", () => {
    currVal = select.value;

    if (currVal === "all") {
      currVal = heros.length;
    }
    currVal = Number(currVal);

    fillTable(heros, currVal);
  });
}

function sorter(heros, attr) {
  heros.sort((a, b) => {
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

  // heros.forEach((hero) => {
  //   console.log(hero.durability);
  // });
}

function initHeadsListners(heros) {
  let heads = document.getElementsByTagName("th");

  for (const head of heads) {
    head.addEventListener("click", () => {
      sorter(heros, head.id);

      console.log("here");

      // if (head.id === lastClick) {
      //   heros.reverse();
      // } else {
      //   lastClick = head.id;
      // }

      fillTable(heros, currVal);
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
    h.height = hero.appearance.height[1] || "-";
    h.weight = hero.appearance.weight[1] || "-";
    h.birth = hero.biography.placeOfBirth || "-";
    h.alignment = hero.biography.alignment || "-";
    return h;
  });
}

function fillTable() {
  let tbody = document.getElementsByTagName("tbody")[0];

  tbody.innerHTML = "";

  currHeros.forEach((hero) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${hero.image}"></td>
      <td>${hero.name}</td>
      <td>${hero.full}</td>
      <td>${hero.intelligence}</td>
      <td>${hero.strength}</td>
      <td>${hero.speed}</td>
      <td>${hero.durability}</td>
      <td>${hero.power}</td>
      <td>${hero.combat}</td>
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

fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then((heros) => {
    heros = parseData(heros);
    fillTable(heros, 20);
    initSelectLinstener(heros);
    initHeadsListners(heros);
  });

let lastClick = "";

function initSelectLinstener(heros) {
  let select = document.getElementById("select");

  select.addEventListener("input", () => {
    let value = select.value;

    if (value === "all") {
      value = heros.length;
    }
    value = Number(value);

    let selected = heros.slice(0, value);

    fillTable(selected);
  });
}

function initHeadsListners(heros) {
  let heads = document.getElementsByTagName("th");

  for (const head of heads) {
    head.addEventListener("click", () => {
      sorter(heros, head.id);

      if (head.id === lastClick) {
        heros.reverse();
      } else {
        lastClick = head.id;
      }

      fillTable(heros);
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

function fillTable(heros, value) {
  let tbody = document.getElementsByTagName("tbody")[0];

  heros.forEach((hero) => {
    console.log(hero.full);
  });

  tbody.innerHTML = "";

  heros.forEach((hero) => {
    if (value === 0) {
      return;
    }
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
    value--;
  });
}

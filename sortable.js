fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then(loadData);

function loadData(heros) {
  heros = parseData(heros);

  let select = document.getElementById("select");
  let value = 20;

  let selected = heros.slice(0, value);

  if (value === 20) {
    fillTable(selected);
  }

  headsListners(selected);

  select.addEventListener("input", () => {
    value = select.value;

    if (value === "all") {
      value = heros.length;
    }

    value = Number(value);

    selected = heros.slice(0, value);

    fillTable(selected);
  });
}

function sorter(data, attr, order) {
  // data.forEach((hero) => {
  //   console.log(hero.fullName);
  // });

  // console.log("----------");

  data.sort((a, b) => {
    let aV = a[attr];
    let bV = b[attr];

    if (aV === "-" && bV !== "-") return 1;
    if (aV !== "-" && bV === "-") return -1;
    if (aV === "-" && bV === "-") return 0;

    switch (typeof aV) {
      case "number":
        return order ? aV - bV : bV - aV;

      case "string":
        return order ? aV.length - bV.length : bV.length - aV.length;
    }
    return 0;
  });

  data.forEach((hero) => {
    console.log(hero.full);
  });
}

function headsListners(heros) {
  let heads = document.getElementsByTagName("th");

  for (const head of heads) {
    let order = [false];

    head.addEventListener("click", () => {
      sorter(heros, head.id, order);
      fillTable(heros);

      order[0] = !order[0];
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
    h.height = hero.appearance.height || "-";
    h.weight = hero.appearance.weight || "-";
    h.birth = hero.biography.placeOfBirth || "-";
    h.alignment = hero.biography.alignment || "-";
    return h;
  });
}

function fillTable(heros) {
  let tbody = document.getElementsByTagName("tbody")[0];

  tbody.innerHTML = "";

  heros.forEach((hero) => {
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

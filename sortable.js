fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
  .then((response) => response.json())
  .then(loadData);

function loadData(heros) {
  let table = document.getElementsByTagName("tbody")[0];
  let select = document.getElementById("select");

  let value = 20;

  if (value === 20) {
    fillTableBody(heros, table, value);
  }
  select.addEventListener("input", () => {
    value = select.value;

    if (value === "all") {
      value = heros.length;
    }

    table.innerHTML = "";

    value = Number(value);

    fillTableBody(heros, table, value);
  });
}

function fillTableBody(heros, tbody, quant) {
  let selected = heros.slice(0, quant);

  let cnt = 0;
  selected.forEach((hero) => {
    if (cnt === quant) {
      return;
    }
    let row = document.createElement("tr");
    row.innerHTML = `
    <td><img src="${hero.images.xs}"></td>
    <td>${hero.name}</td>
    <td>${hero.biography.fullName}</td>
    <td>${hero.powerstats.intelligence}</td>
    <td>${hero.powerstats.strength}</td>
    <td>${hero.powerstats.speed}</td>
    <td>${hero.powerstats.durability}</td>
    <td>${hero.powerstats.power}</td>
    <td>${hero.powerstats.combat}</td>
    <td>${hero.appearance.race}</td>
    <td>${hero.appearance.gender}</td>
    <td>${hero.appearance.height}</td>
    <td>${hero.appearance.weight}</td>
    <td>${hero.biography.placeOfBirth}</td>
    <td>${hero.biography.alignment}</td>
    `;
    tbody.appendChild(row);

    cnt++;
  });
}

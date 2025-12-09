let allHeroes = [];
let currentHeroes = [];
let pageSize = 20;
let currentPage = 1;
let sortDirection = 1;

const loadData = () => {
    document.getElementById("heroesTableBody").innerHTML = "<tr><td colspan='10'>Loading Data...</td></tr>";

    fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
        .then(response => response.json())
        .then(data => {
            allHeroes = data;
            currentHeroes = data;
            renderTable();
        })
        .catch(error => {
            console.error("Error fetching data:", error);
            document.getElementById("heroesTableBody").innerHTML = "<tr><td colspan='10'>Error loading data!</td></tr>";
        });
};

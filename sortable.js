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


const renderTable = () => {
    const tbody = document.getElementById("heroesTableBody");
    tbody.innerHTML = "";

    let start = (currentPage - 1) * pageSize;
    let end = start + pageSize;
    
    if (pageSize === 'all') {
        start = 0;
        end = currentHeroes.length;
    }

    const heroesToShow = currentHeroes.slice(start, end);

    heroesToShow.forEach(hero => {
        const fullName = hero.biography.fullName || '-';
        const race = hero.appearance.race || '-';
        const gender = hero.appearance.gender || '-';
        const height = hero.appearance.height[1] || '-';
        const weight = hero.appearance.weight[1] || '-';
        const birth = hero.biography.placeOfBirth || '-';
        const align = hero.biography.alignment || '-';

        const row = `
            <tr>
                <td><img src="${hero.images.xs}" alt="${hero.name}"></td>
                <td><b>${hero.name}</b></td>
                <td>${fullName}</td>
                <td>Int: ${hero.powerstats.intelligence}<br>Str: ${hero.powerstats.strength}</td>
                <td>${race}</td>
                <td>${gender}</td>
                <td>${height}</td>
                <td>${weight}</td>
                <td>${birth}</td>
                <td>${align}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    document.getElementById("pageInfo").innerText = `Page ${currentPage}`;
    document.getElementById("prevBtn").disabled = currentPage === 1;
    
    if (pageSize === 'all' || end >= currentHeroes.length) {
        document.getElementById("nextBtn").disabled = true;
    } else {
        document.getElementById("nextBtn").disabled = false;
    }
};

document.getElementById("searchInput").addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    currentHeroes = allHeroes.filter(hero => 
        hero.name.toLowerCase().includes(searchTerm)
    );

    currentPage = 1;
    renderTable();
});

document.getElementById("pageSizeSelect").addEventListener("change", (e) => {
    const value = e.target.value;
    pageSize = value === 'all' ? 'all' : parseInt(value);
    currentPage = 1;
    renderTable();
});

window.sortTable = (column) => {
    sortDirection *= -1;

    currentHeroes.sort((a, b) => {
        let valA, valB;

        switch(column) {
            case 'name': 
                valA = a.name; valB = b.name; break;
            case 'fullName': 
                valA = a.biography.fullName; valB = b.biography.fullName; break;
            case 'intelligence': 
                valA = a.powerstats.intelligence; valB = b.powerstats.intelligence; break;
            case 'race': 
                valA = a.appearance.race; valB = b.appearance.race; break;
            case 'gender': 
                valA = a.appearance.gender; valB = b.appearance.gender; break;
            case 'weight': 
                valA = parseInt(a.appearance.weight[1]) || 0; 
                valB = parseInt(b.appearance.weight[1]) || 0; break;
            case 'height': 
                valA = parseInt(a.appearance.height[1]) || 0; 
                valB = parseInt(b.appearance.height[1]) || 0; break;
            default: return 0;
        }

        if (!valA && valA !== 0) return 1;
        if (!valB && valB !== 0) return -1;

        if (valA < valB) return -1 * sortDirection;
        if (valA > valB) return 1 * sortDirection;
        return 0;
    });

    renderTable();
};

window.nextPage = () => {
    currentPage++;
    renderTable();
};

window.prevPage = () => {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
};

loadData();
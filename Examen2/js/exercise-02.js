// Array inicial de objetos bicicleta 
let teams = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 },
];

function listenOnTeamFormSubmit() {
    const teamForm = document.getElementById("team-form");
    teamForm.addEventListener("submit", addTeam);
}

function addTeam(event) {
    event.preventDefault();
    const team = event.target.team.value;
    const points = event.target.points.value;

    if(!team || !points){
        console.log("Faltan datos.");
        return;
    }

    const newTeam = {
        team: team, points: points
    };

    teams.push(newTeam);

    console.log(`Se ha añadido el equipo ${team}`);

    showTeams();
}

function showTeams() {
    const teamListContainer = document.getElementById("team-list-container");

    let allTeams = "";

    for (let i = 0; i < teams.length; i++) {
        allTeams += `
            <div class="team-list-card">
                <p>${teams[i].team}</p>
                <p>(${teams[i].points} puntos)</p>
            </div>
        `;
    }

    teamListContainer.innerHTML = allTeams;
}



showTeams();
listenOnTeamFormSubmit();
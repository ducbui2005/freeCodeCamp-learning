const footballTeam = {
  team:"ManchesterUnited",
  year:2026,
  headCoach:"David Beckams",
  players:[
    {name:"Cristiano Ronaldo",
    position:"forward",
    isCaptain:false},
    {name:"Lion Messi",
    position:"midfielder",
    isCaptain:false},
    {name:"Mandukic",
    position:"defender",
    isCaptain:false},
    {name:"Paul Pogba",
    position:"defender",
    isCaptain:false},
    {name:"Loris",
    position:"goalkeeper",
    isCaptain:true}
  ]
}
const headCoach = document.querySelector('#head-coach');
const team = document.querySelector('#team');
const year = document.querySelector('#year');
const selected =document.querySelector('select');
const playerCard = document.querySelector('#player-cards')

function displayEl(footballteam){
  headCoach.textContent = footballteam.headCoach;
  year.textContent = footballteam.year;
  team.textContent = footballteam.team 
}
displayEl(footballTeam)

selected.addEventListener('change',()=>{
   playerCard.innerHTML = "";
  if(selected.value === "forward"){
    const result = footballTeam.players.filter(e => e.position === "forward");
    result.forEach(player => {
      const name = player.isCaptain ? `(Captain) ${player.name}` : player.name
      
      return playerCard.innerHTML += `<div class="player-card">
      <h2>${name}</h2>
      <p>${player.position}</p>
      </div>`
    })
  }
  else if(selected.value === "midfielder"){
    const result = footballTeam.players.filter(e => e.position === "midfielder");
    result.forEach(player => {
      const name = player.isCaptain ? `(Captain) ${player.name}` : player.name
      
      return playerCard.innerHTML += `<div class="player-card">
      <h2>${name}</h2>
      <p>${player.position}</p>
      </div>`
    })
  }
  else if(selected.value === "defender"){
    const result = footballTeam.players.filter(e => e.position === "defender");
    result.forEach(player => {
      const name = player.isCaptain ? `(Captain) ${player.name}` : player.name
      
      return playerCard.innerHTML += `<div class="player-card">
      <h2>${name}</h2>
      <p>${player.position}</p>
      </div>`
    })
  }
  else if(selected.value === "goalkeeper"){
    const result = footballTeam.players.filter(e => e.position === "goalkeeper");
    result.forEach(player => {
      const name = player.isCaptain ? `(Captain) ${player.name}` : player.name
      
      return playerCard.innerHTML += `<div class="player-card">
      <h2>${name}</h2>
      <p>${player.position}</p>
      </div>`
    })
  }
  else{
    footballTeam.players.forEach(player => {
      const name = player.isCaptain ? `(Captain) ${player.name}` : player.name
      return playerCard.innerHTML += `<div class="player-card">
      <h2>${name}</h2>
      <p>${player.position}</p>
      </div>`
    })
  }
})

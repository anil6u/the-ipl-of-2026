// Page navigation
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.style.display = 'none');
  document.getElementById(pageId).style.display = 'block';
}

// Search & Filter
const searchBox = document.getElementById('searchBox');
if (searchBox) {
  const teamList = document.getElementById('teamList');
  const teams = teamList.getElementsByTagName('li');

  searchBox.addEventListener('keyup', function() {
    let filter = searchBox.value.toLowerCase();
    for (let i = 0; i < teams.length; i++) {
      let teamName = teams[i].textContent.toLowerCase();
      if (teamName.indexOf(filter) > -1) {
        teams[i].style.display = "";
      } else {
        teams[i].style.display = "none";
      }
    }
  });
}

// Show team details
function showTeam(team) {
    let info = "";
    switch(team) {
        case "CSK":
            info = "Chennai Super Kings: 5-time IPL champions.";
            break;
        case "DC":
            info = "Delhi Capitals: Young squad with strong batting.";
            break;
        case "GT":
            info = "Gujarat Titans: 2022 champions, known for balanced team.";
            break;
        case "RR":
            info = "Rajasthan Royals: First IPL champions in 2008.";
            break;
        case "MI":
            info = "Mumbai Indians: 5-time IPL winners.";
            break;
        case "LSG":
            info = "Lucknow Super Giants: New franchise with aggressive style.";
            break;
        case "PK":
            info = "Punjab Kings: Known for explosive batting.";
            break;
        case "SRH":
            info = "Sunrisers Hyderabad: Strong bowling attack.";
            break;
        case "RCB":
            info = "Royal Challengers Bangalore: Virat Kohli’s team.";
            break;
    }
    document.getElementById("team-info").innerText = info;
}

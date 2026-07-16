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
function showTeamDetails(teamName) {
  const details = document.getElementById('teamDetails');
  details.innerHTML = `<h3>${teamName}</h3><p>Details about ${teamName} will appear here (players, stats, etc.).</p>`;
}

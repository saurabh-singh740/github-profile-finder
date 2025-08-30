document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Loading...";

    if (!username) {
      resultDiv.innerHTML = "Please enter a username.";
      return;
    }
  
    fetch(`https://api.github.com/users/${username}`)
      .then(res => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then(data => {
        fetch(data.repos_url + '?sort=created&per_page=3')
          .then(res => res.json())
          .then(repos => {
            resultDiv.innerHTML = `
              <div class="profile">
                <img src="${data.avatar_url}" alt="Profile Picture">
                <h3>${data.name || data.login}</h3>
                <p><strong>Followers:</strong> ${data.followers}</p>
                <p><strong>Following:</strong> ${data.following}</p>
                <p><strong>Public Repos:</strong> ${data.public_repos}</p>
                <div class="repos">
                  <h4>Latest Repositories:</h4>
                  <ul>
                    ${repos.map(repo => `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`).join('')}
                  </ul>
                </div>
              </div>
            `;
          });
      })
      .catch(err => {
        resultDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
      });
  });
  
let dataList = [];

fetch("data.json")
    .then(res => res.json())
    .then(data => {
        dataList = data;
        displayData(dataList);
    });

function displayData(data) {
    let container = document.getElementById("data");
    if (!container) return;

    container.innerHTML = "";

    data.forEach(item => {
        let color = item.status === "Compromised" ? "#ef4444" : "#22c55e";

        let advice = item.status === "Compromised"
            ? "Change password + enable 2FA"
            : "Account is safe";

        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
      <h3>${item.email}</h3>
      <p><strong>Status:</strong> <span style="color:${color}">${item.status}</span></p>
      <p><strong>Source:</strong> ${item.source}</p>
      <p><strong>Advice:</strong> ${advice}</p>
    `;

        container.appendChild(div);
    });
}

function searchData() {
    let input = document.getElementById("search");
    if (!input) return;

    let value = input.value.toLowerCase().trim();

    let container = document.getElementById("data");
    if (!container) return;

    container.innerHTML = "";

    if (value === "") {
        displayData(dataList);
        return;
    }

    let filtered = dataList.filter(item =>
        item.email.toLowerCase().includes(value)
    );

    if (filtered.length === 0) {
        container.innerHTML = `
      <div class="card" style="text-align:center;">
        <h3>No results found ❌</h3>
        <p>Try another email or check spelling</p>
      </div>
    `;
        return;
    }

    displayData(filtered);
}
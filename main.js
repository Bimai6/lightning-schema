const container = document.getElementById("schema-container");

  for (let i = 0; i < 48; i++) {
    const div = document.createElement("div");
    div.className = "schema-grid";
    container.appendChild(div);
  }


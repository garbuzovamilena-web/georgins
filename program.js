async function showProgram() {
  let response = await fetch("./data/program.json");
  let { program, people } = await response.json();

  document.title = program.title;
  document.getElementById("program-title").textContent = program.title;
  document.getElementById("program-description").textContent = program.description;
  document.getElementById("program-details").textContent = program.details;
  document.getElementById("programUrl").href = program.programUrl;

  document.getElementById("people-list").innerHTML = people
    .map(person => `
      <div class="person d-flex flex-column m-1 p-1 border bg-body">
        <img src="${person.photo}" class="people" alt="${person.alt}">
        <div class="card-body">
          <p class="card-subtitle">${person.role}</p>
          <h6 class="card-title">${person.name}</h6>
          <p class="card-text">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${person.type === "student" ? `
            <br><a href="${person.kr1Url}" target="_blank">Контрольная 1</a>
            <br><a href="${person.kr2Url}" target="_blank">Контрольная 2</a>
          ` : `
            <br><a href="${person.siteUrl}" target="_blank">Ссылка на страницу</a>
          `}
        </div>
      </div>
    `)
    .join("");
}

showProgram().catch(error => {
  console.error("Не удалось загрузить данные программы:", error);
  document.getElementById("program-description").textContent = "Не удалось загрузить данные.";
});
const projects = [
  {
    id: 1,
    title: "Path of Irregulars",
    description: "A fullstack card game strategy experience",
    fulldescription:
      "Path of Irregulars is a fullstack card game strategy experience that combines elements of deck-building, tactical combat, and immersive storytelling. Players take on the role of an Irregular, a skilled mercenary navigating a world filled with danger and intrigue. The game features a rich narrative that unfolds as players progress through various missions and encounters. Players can customize their decks with a wide variety of cards, each representing different abilities, characters, and strategies. The game emphasizes strategic decision-making, as players must carefully manage their resources and adapt their tactics to overcome challenging opponents and scenarios.",
    languages: ["C#", "Next.js"],
  },
  {
    id: 2,
    title: "The Library",
    description: "A fullstack book companion for Warhammer 40k",
    fulldescription:
      "The Library is a fullstack web application designed to be the ultimate companion for Warhammer 40k enthusiasts. It serves as a comprehensive database and organizational tool for all things related to the Warhammer 40k universe. Users can create and manage their own collections of miniatures, books, and other related items. The application allows users to track their collection, create wishlists, and share their collections with friends. Additionally, it provides a platform for users to discuss strategies, share painting tips, and connect with other fans of the Warhammer 40k community.",
    languages: ["Node.js", "React"],
  },
  {
    id: 3,
    title: "What to Watch",
    description: "A movie finder application",
    fulldescription:
      "What to Watch is a movie finder application that helps users discover new movies based on their preferences. The application allows users to search for movies by title, genre, or release year. It provides detailed information about each movie, including plot summaries, cast and crew details, and user reviews. Users can create watchlists to keep track of movies they want to see and can also rate and review movies they've watched. The application uses a combination of APIs to fetch movie data and provides a user-friendly interface for easy navigation.",
    languages: ["React Native"],
  },
];

function renderProjects() {
  const projectsContainer = document.querySelector(
    ".projects-section > div > div",
  );

  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  projects.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";

    // Create tags
    const tagsHTML = project.languages
      .map((lang) => `<span class="project-tag">${lang}</span>`)
      .join("");

    projectCard.innerHTML = `
      <h4>${project.title}</h4>
      <p>${project.description}</p>
      <div class="project-tags">
        ${tagsHTML}
      </div>
      <button class="project-btn" onclick="showMoreInfo(${project.id})">More Info</button>
    `;

    projectsContainer.appendChild(projectCard);
  });
}

function createModal() {
  const modal = document.createElement("div");
  modal.id = "project-modal";
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" onclick="closeModal()">&times;</span>
      <h2 id="modal-title"></h2>
      <p id="modal-description"></p>
      <div id="modal-languages"></div>
    </div>
  `;
  document.body.appendChild(modal);
}

function showMoreInfo(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (project) {
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-description").textContent =
      project.fulldescription;

    const languagesHTML = project.languages
      .map((lang) => `<span class="project-tag">${lang}</span>`)
      .join("");
    document.getElementById("modal-languages").innerHTML = languagesHTML;

    document.getElementById("project-modal").style.display = "block";
  }
}

function closeModal() {
  document.getElementById("project-modal").style.display = "none";
}

// Close modal when clicking outside of it
window.onclick = function (event) {
  const modal = document.getElementById("project-modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Initialize projects when page loads
document.addEventListener("DOMContentLoaded", () => {
  createModal();
  renderProjects();
});

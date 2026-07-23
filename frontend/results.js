// =====================================
// Results Page Logic
// =====================================

const API_BASE = "http://127.0.0.1:8000";

const matchedSchemes = JSON.parse(localStorage.getItem("matchedSchemes"));
const resultsGrid = document.querySelector(".results-grid");

// ---- Fetch current bookmarks so we know which cards to mark as saved ----
async function fetchBookmarkedIds() {
  try {
    const response = await fetch(`${API_BASE}/bookmarks`);
    const data = await response.json();
    return data.bookmarked_schemes.map(s => s.id);
  } catch (error) {
    console.error("Error fetching bookmarks:", error);
    return [];
  }
}

// ---- Build scheme cards dynamically ----
async function renderSchemes() {
  if (!matchedSchemes) {
    resultsGrid.innerHTML = "<p>No results found. Please fill the eligibility form first.</p>";
    return;
  }

  const bookmarkedIds = await fetchBookmarkedIds();
  resultsGrid.innerHTML = "";

  if (matchedSchemes.length === 0) {
    resultsGrid.innerHTML = "<p>No matching schemes found for your profile.</p>";
    return;
  }

  matchedSchemes.forEach(scheme => {
    const isBookmarked = bookmarkedIds.includes(scheme.id);

    const documentsHtml = (scheme.documents_required || [])
      .map(doc => `<li><i class="fa-solid fa-check"></i> ${doc}</li>`)
      .join("");

    const card = document.createElement("div");
    card.className = "scheme-card";
    card.dataset.schemeId = scheme.id;

    card.innerHTML = `
      <span class="match-score">${scheme.verified ? "Verified" : "Unverified"}</span>

      <h3>${scheme.name}</h3>

      <div class="scheme-info">
        <span>Category</span>
        <strong>${scheme.category || "N/A"}</strong>
      </div>

      <div class="scheme-info">
        <span>Benefit</span>
        <strong>${scheme.benefit || "N/A"}</strong>
      </div>

      <h4>Required Documents</h4>
      <ul class="document-list">
        ${documentsHtml}
      </ul>

      <br>
      <button class="btn btn-primary bookmark-btn" data-scheme-id="${scheme.id}">
        <i class="fa-solid fa-bookmark"></i>
        ${isBookmarked ? "Remove Bookmark" : "Save Scheme"}
      </button>

      <br><br>
      <button class="btn btn-primary ask-ai-btn" data-scheme-id="${scheme.id}">
        <i class="fa-solid fa-comments"></i> Ask AI About This Scheme
      </button>

      <div class="chat-box" data-scheme-id="${scheme.id}" style="display:none; margin-top:10px;">
        <input type="text" class="chat-input" placeholder="Ask a question...">
        <button class="chat-send-btn">Send</button>
        <p class="chat-answer"></p>
      </div>
    `;

    resultsGrid.appendChild(card);
  });

  attachBookmarkListeners();
  attachChatbotListeners();
}

// ---- Bookmark button behavior ----
function attachBookmarkListeners() {
  document.querySelectorAll(".bookmark-btn").forEach(button => {
    button.addEventListener("click", async () => {
      const schemeId = button.dataset.schemeId;
      const isCurrentlyBookmarked = button.innerText.includes("Remove");

      try {
        if (isCurrentlyBookmarked) {
          await fetch(`${API_BASE}/bookmark/${schemeId}`, { method: "DELETE" });
          button.innerHTML = `<i class="fa-solid fa-bookmark"></i> Save Scheme`;
        } else {
          await fetch(`${API_BASE}/bookmark/${schemeId}`, { method: "POST" });
          button.innerHTML = `<i class="fa-solid fa-bookmark"></i> Remove Bookmark`;
        }
      } catch (error) {
        console.error("Error toggling bookmark:", error);
      }
    });
  });
}

// ---- Chatbot behavior ----
function attachChatbotListeners() {
  document.querySelectorAll(".ask-ai-btn").forEach(button => {
    button.addEventListener("click", () => {
      const schemeId = button.dataset.schemeId;
      const chatBox = document.querySelector(`.chat-box[data-scheme-id="${schemeId}"]`);
      chatBox.style.display = chatBox.style.display === "none" ? "block" : "none";
    });
  });

  document.querySelectorAll(".chat-send-btn").forEach(button => {
    button.addEventListener("click", async () => {
      const chatBox = button.closest(".chat-box");
      const schemeId = chatBox.dataset.schemeId;
      const input = chatBox.querySelector(".chat-input");
      const answerEl = chatBox.querySelector(".chat-answer");
      const question = input.value.trim();

      if (!question) return;

      answerEl.innerText = "Thinking...";

      try {
        const response = await fetch(`${API_BASE}/chatbot/${schemeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question })
        });

        const data = await response.json();
        answerEl.innerText = data.answer || data.error || "No response.";
      } catch (error) {
        answerEl.innerText = "Could not reach the chatbot. Is the backend running?";
      }
    });
  });
}

// ---- Search ----
const searchInput = document.querySelector(".search-box input");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    document.querySelectorAll(".scheme-card").forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(value) ? "block" : "none";
    });
  });
}

// ---- Run on page load ----
renderSchemes();
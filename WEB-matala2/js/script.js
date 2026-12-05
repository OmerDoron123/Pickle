// חלק 2, פונקציה 1: יצירת כרטיס לזמר/ת
function createCard(singer, container) {
  const article = document.createElement("article");
  article.className = "singer-card";

  const title = document.createElement("h2");
  title.textContent = singer.name;

  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name;
  img.width = 200;
  img.height = 200;

  const description = document.createElement("p");
  description.className = "singer-desc";
  description.textContent = singer.description;

  article.append(title, img, description);
  container.appendChild(article);
}

// חלק 2, פונקציה 2: הצגת הכרטיסיות
function displayCards(list, headline) {
  // א. קבלת האלמנט מה-HTML
  const container = document.getElementById("singer-card-row");
  // ב. ניקוי התוכן הקיים
  container.innerHTML = "";
  // ג. יצירת כרטיס לכל זמר/ת ברשימה
  list.forEach(singer => createCard(singer, container));

  document.getElementById("btn-description").textContent =
    `${headline} (${list.length})`;
}

// TODO: חלק 3 - פונקציות לכפתורי הסינון

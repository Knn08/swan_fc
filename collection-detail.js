const favoriteTab = document.getElementById("favoriteTab");
const collectionTab = document.getElementById("collectionTab");

const favoritePage = document.getElementById("favoritePage");
const myCollectionPage = document.getElementById("myCollectionPage");

favoriteTab.addEventListener("click", () => {
  favoritePage.classList.add("active");
  myCollectionPage.classList.remove("active");

  favoriteTab.classList.add("active");
  collectionTab.classList.remove("active");
});

collectionTab.addEventListener("click", () => {
  myCollectionPage.classList.add("active");
  favoritePage.classList.remove("active");

  collectionTab.classList.add("active");
  favoriteTab.classList.remove("active");
});
// 1. Настройки. Вставьте свой ключ TMDB вместо текста в кавычках
const API_KEY = "2be416e1de35c32c42f9a174979da86a";
const API_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const $ = (id) => document.getElementById(id);

let results = [];
let favorites = JSON.parse(localStorage.getItem("favs") || "[]");
let view = "search";
let title = "";

// 2. Запрос к API: отправляем URL, получаем JSON
async function getJSON(url) {
  const res = await fetch(url);
  if (res.status === 401) throw new Error("key");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

// 3. Приводим ответ API к простому объекту
function toMovie(m) {
  return {
    id: m.id,
    title: m.title,
    year: (m.release_date || "").slice(0, 4),
    rating: m.vote_average ? m.vote_average.toFixed(1) : "",
    poster: m.poster_path ? IMG_URL + m.poster_path : "",
    text: m.overview || "Описание отсутствует."
  };
}

// 4. Поиск фильмов (пустой запрос = популярные)
async function searchMovies(text) {
  if (API_KEY.startsWith("ВСТАВЬТЕ")) {
    setStatus("Вставьте свой API-ключ TMDB в начало файла script.js (см. README).");
    return;
  }
  showSkeleton();
  const path = text ? "/search/movie" : "/movie/popular";
  const url = `${API_URL}${path}?api_key=${API_KEY}&language=ru-RU&query=${encodeURIComponent(text)}`;
  try {
    const data = await getJSON(url);
    results = data.results.map(toMovie);
    title = text ? `Найдено: ${results.length}` : "Популярное сейчас";
    view = "search";
    render();
  } catch (err) {
    $("grid").innerHTML = "";
    setStatus(err.message === "key" ? "Неверный API-ключ. Проверьте его в script.js."
      : "Не удалось загрузить данные. Проверьте интернет и попробуйте снова.");
  }
}

// 5. Показываем карточки
function render() {
  const list = view === "fav" ? favorites : results;
  $("tabSearch").classList.toggle("on", view === "search");
  $("tabFav").classList.toggle("on", view === "fav");
  $("favCount").textContent = favorites.length;
  $("grid").innerHTML = "";
  setStatus(list.length ? (view === "fav" ? "" : title)
    : view === "fav" ? "В избранном пока пусто. Откройте фильм и нажмите «В избранное»." : "Ничего не найдено. Попробуйте другое название.");

  list.forEach((movie) => {
    const card = document.createElement("button");
    card.className = "card";
    card.innerHTML = `<img alt="" loading="lazy"><span class="badge"></span><div><b></b><span></span></div>`;
    if (movie.poster) card.querySelector("img").src = movie.poster;
    card.querySelector(".badge").textContent = movie.rating ? "★ " + movie.rating : "—";
    card.querySelector("b").textContent = movie.title;
    card.querySelector("div span").textContent = movie.year;
    card.onclick = () => openModal(movie);
    $("grid").append(card);
  });
}

function showSkeleton() {
  setStatus("Загрузка...");
  $("grid").innerHTML = '<div class="card sk"></div>'.repeat(8);
}

// 6. Окно с описанием
function openModal(movie) {
  const saved = favorites.some((f) => f.id === movie.id);
  $("modal").innerHTML = `<img class="poster" alt=""><h2></h2><small></small><p></p>
    <div class="row"><button class="main" id="favBtn"></button><button id="closeBtn">Закрыть</button></div>`;
  if (movie.poster) $("modal").querySelector("img").src = movie.poster; else $("modal").querySelector("img").remove();
  $("modal").querySelector("h2").textContent = movie.title;
  $("modal").querySelector("small").textContent = [movie.year, movie.rating && "★ " + movie.rating].filter(Boolean).join("  ·  ");
  $("modal").querySelector("p").textContent = movie.text;
  $("favBtn").textContent = saved ? "Убрать из избранного" : "В избранное";
  $("favBtn").onclick = () => { toggleFavorite(movie); $("modal").close(); };
  $("closeBtn").onclick = () => $("modal").close();
  $("modal").showModal();
}

// 7. Избранное в localStorage
function toggleFavorite(movie) {
  favorites = favorites.some((f) => f.id === movie.id)
    ? favorites.filter((f) => f.id !== movie.id)
    : [...favorites, movie];
  localStorage.setItem("favs", JSON.stringify(favorites));
  render();
}

function setStatus(text) { $("status").textContent = text; }

// 8. Тема
$("theme").onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = dark ? "light" : "dark";
};

// 9. События
$("form").onsubmit = (e) => { e.preventDefault(); searchMovies($("query").value.trim()); };
$("chips").onclick = (e) => {
  if (e.target.tagName === "BUTTON") { $("query").value = e.target.textContent; searchMovies(e.target.textContent); }
};
$("tabSearch").onclick = () => { view = "search"; render(); };
$("tabFav").onclick = () => { view = "fav"; render(); };
$("modal").onclick = (e) => { if (e.target === $("modal")) $("modal").close(); };

// 10. При открытии показываем популярные фильмы
$("favCount").textContent = favorites.length;
searchMovies("");

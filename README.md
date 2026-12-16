# Приложение поиска фильмов с интеграцией API

Минималистичный сайт: введите название фильма и получите постер, рейтинг, год и описание.
Адаптивный, со светлой и тёмной темой. Данные берутся из TMDB API.

## Presentation
https://docs.google.com/presentation/d/1CbM56TvAn_5K810Nrr3GhsirBHBGgCrSH_ux3pkJ0z4/edit?usp=sharing

## Figma
https://www.figma.com/design/RWCyPTSLSDs6ju7J5EMM9N

## Функции
- Поиск фильмов по названию
- Популярные фильмы при открытии сайта
- Быстрые кнопки: Batman, Avatar, Matrix, Titanic
- Карточки с постером, рейтингом и годом
- Окно с описанием фильма
- Избранное (localStorage) со счётчиком
- Анимация загрузки, светлая и тёмная тема
- Адаптивная вёрстка: 2 колонки на телефоне, 4 на ПК

## Технологии
HTML5, CSS3 (Flexbox, Grid, переменные), JavaScript (fetch, async/await), localStorage, Git и GitHub.

## Структура
| Файл | Назначение |
|---|---|
| index.html | Структура страницы |
| style.css | Оформление, адаптивность, тёмная тема |
| script.js | Логика и запросы к API |

## Получение API-ключа (бесплатно)
1. Зарегистрируйтесь на https://www.themoviedb.org
2. Settings → API → Create → Developer (личное использование)
3. Скопируйте **API Key (v3 auth)**
4. Откройте `script.js` и вставьте ключ в первую строку: `const API_KEY = "ваш_ключ";`

## Установка и запуск
1. `git clone https://github.com/ВАШ_ЛОГИН/Movie-App.git`
2. Вставьте API-ключ в `script.js`
3. Откройте `index.html` в браузере, либо `python -m http.server 8000` и `http://localhost:8000`

Установка пакетов не нужна.

## Как работает API
1. Пользователь вводит название фильма.
2. `fetch` отправляет запрос: `https://api.themoviedb.org/3/search/movie?api_key=КЛЮЧ&query=batman&language=ru-RU`
3. Сервер возвращает JSON со списком фильмов.
4. `toMovie()` выбирает нужные поля, `render()` рисует карточки.

Без запроса (пустой поиск) используется адрес `/movie/popular`.

## Публикация на GitHub Pages
1. `git init`, `git add .`, `git commit -m "Movie app"`
2. `git remote add origin https://github.com/ВАШ_ЛОГИН/Movie-App.git`, `git push -u origin main`
3. Settings → Pages → Branch: main / root

## Дизайн
Figma: ВСТАВЬТЕ_ССЫЛКУ. Шрифт Manrope, мобильный фрейм 390 px.
Цвета: фон #F4F6F8, карточки #FFFFFF, текст #14181F, акцент #2F6FED.

This product uses the TMDB API but is not endorsed or certified by TMDB.

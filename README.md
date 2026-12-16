# Movie Explorer

## Description

Movie Explorer is a React web app to find, track and grade movies and series. Users search for titles, read details such as ratings, genres and descriptions, and save titles to personal lists. The purpose is to save time finding something to watch and to discover new titles.

Live site: https://group-blue-movie-explorer.vercel.app/

## Features

- Search for movies and series by title, with results from the TMDB API.
- Movie details in a modal.
- Side navigation with Discover and Genres, connected to the API.
- Filters below the header; Year, Ascending, Descending 
- Favourites and watch later pages, matched to the logged-in user.
- Login and register, stored in local storage.
- Card buttons for favourites and watch later. Logged-out users who click a button are redirected to the authentication page.
- Favourites and watch later buttons in the header are hidden from logged-out users.
- My Account page with sign out.
- Contact form on the page.
- Icons and a responsive layout.

### Future improvements

- Pagination, so every movie in the TMDB database loads. Today the main page and the side navigation show one generated page of movies.
- Sign out in the header, or in the mobile version. Today sign out exists only on the My Account page.
- Reset Password if user forgets password.
- Watched movies
- Grading

## Technologies

| Area | Choice |
| --- | --- |
| Framework | React with TypeScript, set up with a Vite+ project |
| Styling | Tailwind CSS, Lucide Icons |
| Movie data | TMDB API, with generated type definitions and caller functions |
| User data | Browser local storage |
| Version control | Git, GitHub, Sourctree |
| Hosting | Vercel |

## Requirements

- Node.js v26.15.0
- pnpm. v12.21.0
- A TMDB API key. https://www.themoviedb.org/
- A current (2026) web browser.

## Installation

### Prerequisite 
MacOs/Linux 
`curl -fsSL https://vite.plus | bash`
Windows
`irm https://vite.plus/ps1 | iex`

```bash
git clone <repository-url>
cd <project-folder>
pnpm install
```

## Configuration

Create a `.env` file in the project root and add the TMDB access token:

```
VITE_TMDB_READ_ACCESS_TOKEN=access-token
```

## Usage

1. Start the app. `vp run dev`
2. Modify the appearance of the page using the dark/light mode button
3. Search for a title in the search bar, or browse with Discover and Genres in the side navigation.
4. Click a movie card to open the details modal.
5. Register or log in to add movies to Watch later and Favourites. 
6. Use the card buttons to add a movie to Favourites or Watch later.
7. Open the Favourites and Watch later pages to see the saved movies.
8. If the user (guest or authenticated) have any questions, use the Contact Us in the footer.
9. Sign out on the My Account page.

## Screenshots

**Home page with the movie grid**

<img src="screenshots/homepage.png" alt="Home page with the movie grid" width="600">

**Movie details modal**

<img src="screenshots/moviemodal.png" alt="Movie details modal" width="600">

**Favourites page**

<img src="screenshots/favourites.png" alt="Favourites page" width="600">

**Watch Later page**

<img src="screenshots/watchlater.png" alt="Watch Later page" width="600">

**Login and register page**

<img src="screenshots/loginregi.png" alt="Login and register page" width="600">

**Contact popup**

<img src="screenshots/contact.png" alt="Contact popup" width="600">

**Mobile view**

<img src="screenshots/mobile.png" alt="Mobile view" width="250">

## API / Database

**TMDB API.** We use the official TMDB OpenAPI specification to automatically generate a type-safe TypeScript API client, including data models and route types, using `swagger-typescript-api`.

## Endpoints 
- `/3/search/movie`
- `/3/movie/popular`
- `/3/movie/upcoming`
- `/3/movie/top_rated`
- `/3/movie/${movieId}`

## Database 
The project has no database. User accounts, favourites and watch later lists are stored in the browser's local storage. Saved movies are stored on the user object in seperate lists for Favourites and Watch Later by movie ID. Local storage stays in one browser, so saved data does not follow a user to another device.

## Testing

The group reviewed the code together every session and decided what to merge into main. While coding, testing where added when appropriate, for example, core functionality such as filtering and so on. 

## Contributors

| Name | Role | GitHub |
| --- | --- | --- |
| Sara | Layout Lead | https://github.com/sarawazir49|
| Johan | Visual Design Lead | https://github.com/lorriluring |
| Christian | Code Quality Lead | https://github.com/rosenberg-c|
| Jacklin | Content and API Lead | https://github.com/munozjh|

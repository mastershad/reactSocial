# React Social

A single-page social network UI built with React + Redux: profile feed, private messages, and a paginated user directory with live follow/unfollow data.

**[Live demo](https://mastershad.github.io/reactSocial/)**

## Features

- **Profile** — post feed with like counts, add a new post
- **Messages** — dialogs list and per-conversation message thread
- **Users** — paginated directory that fetches real user data (with follow state) from a public REST API and lets you follow/unfollow
- Client-side routing between the three sections via React Router

## Tech stack

- React 17 (class + functional components)
- Redux (`createStore` + `combineReducers`, four reducers: profile, dialogs, sidebar, users)
- react-redux (`connect`, `Provider`)
- react-router-dom
- axios for API requests
- Create React App / react-scripts

## Project structure

```
src/
  components/
    Header/, NavBar/                # layout chrome
    Profile/                        # post feed
    Dialogs/                        # messages
    Users/                          # paginated user directory (fetches live data)
  redux/
    redux-store.js                  # combineReducers + createStore
    profile-reducer.js, dialogs-reducer.js,
    sidebar-reducer.js, users-reducer.js
```

## Running locally

```bash
npm install
npm start
```

Opens on [http://localhost:3000](http://localhost:3000). The Users page calls a public demo API (`social-network.samuraijs.com`), so it needs an internet connection to load real data.

## Tests

```bash
npm test
```

Covers the four Redux reducers (add post, update post draft, send message, follow/unfollow, pagination) and a smoke test that the app shell renders with routing and the Redux store wired up.

## Deployment

Deployed to GitHub Pages via the [`gh-pages`](https://www.npmjs.com/package/gh-pages) package:

```bash
npm run deploy
```

## License

[MIT](./LICENSE)

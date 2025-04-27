# React World Tour

An interactive React and Vite web app that fetches global country data from the REST Countries API and lets users mark visited countries.

## Features
- Loads all countries from `https://restcountries.com/v3.1/all`
- Displays country flag, common name, population, area, and `cca3` code
- Toggle visited status and track visited countries with flag thumbnails

## Components
- `Countries` — API fetch, visited state management, and 3-column grid
- `Country` — Individual country card and visited toggle button

## Tech Stack
- React 18, Vite, CSS Grid & Flexbox

## Run Locally
```bash
npm install
npm run dev
```

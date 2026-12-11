# MOVIEPLEX

A web app that finds a movie by name and shows its poster, year, running time, story and genres.

## Live demo

[fiftekhar3163.github.io/Movieplex](https://fiftekhar3163.github.io/Movieplex/)

## Features

- **Search:** type part of a movie's name to search the collection of 26 movies.
- **Movie list:** matching titles show in a dropdown as you type.
- **3-way search:**
  1. Type a movie name and press `Enter`.
  2. Pick a movie from the dropdown.
  3. Type a movie name and click the **Search** button.
- **Closest match:** a partial name shows the first matching movie and says how many matched.
- **Not found:** a name that matches nothing gets a clear message.
- **Works on phones:** the poster and details stack on small screens.

## Run it locally

The script uses ES modules, so serve the folder rather than opening `index.html` straight from disk:

```bash
git clone https://github.com/fiftekhar3163/Movieplex.git
cd Movieplex
npx http-server .
```

Then open the address it prints, such as `http://localhost:8080`.

## Built with

HTML, CSS and plain JavaScript (ES modules). The movie data lives in `assets/script/movies.js`.

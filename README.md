# Cookie Lookie

A searchable cookie recipe box: 1100 cookies, bars and balls, each with a link to the original recipe. Search by typing, narrow down with the categories, save favorites and sort them into named folders, and tap ingredients to build a shopping list you can copy or send.

## Put it online with GitHub Pages

1. Make a new GitHub repository and upload everything in this folder. The website takes 100 files at a time, and there are over 2,000 drawings, so [GitHub Desktop](https://desktop.github.com) is easier: it sends the whole folder at once.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute or two the page shows your site's address.

Opening `index.html` straight from your computer won't load the recipes, because browsers block that. To try it at home, run `python3 -m http.server` in this folder and go to `http://localhost:8000`.

## Put it on a phone's home screen

Cookie Lookie is a progressive web app. Once it is online, open its address on the phone:

- **iPhone or iPad:** in Safari, tap Share, then "Add to Home Screen", leave "Open as Web App" on, and tap Add.
- **Android:** in Chrome, tap the menu, then "Add to Home screen", then Install.

It gets its own icon, opens full screen, and works with no internet. All the recipes are saved on the phone the first time it opens. Cookie pictures are saved as they are seen, and the app draws any that aren't saved yet by itself.

Add it to the home screen before saving favorites. On an iPhone the home screen app keeps its own favorites, folders and shopping list, apart from Safari's.

`manifest.webmanifest` holds the app's name, colors and icons, `sw.js` makes it work with no internet, and `icons` and `fonts` go with them. The fonts are free to share, and their licenses are in `fonts/LICENSE.txt`.

## Change or add a recipe

Every recipe is one line in `recipes.json`. Copy a line, give it a new `id`, and edit it. A new recipe gets its drawing by itself, from the `art` part: shape, dough color, filling color, icing color, what's on top, and finish. A phone that has the app may show your change the second time it opens.

`flavor`, `family`, `form`, `holiday`, `texture`, `diet`, `timeTag`, `level`, `extra` and `origin` are what the category menus use, and people can type them in the search bar too, like "quick", "no bake" or "Italian". `time` (in minutes), `level` and `n` (number of ingredients) are what Sort uses. A new flavor shows up under "Unusual flavors" by itself.

Batch size changes the amounts by reading each ingredient, so start it with a number and spell out the measure, like "1 1/2 cups flour" or "1 package (8 oz) cream cheese".

Favorites and the shopping list are saved in each person's own browser, so a phone and a computer each keep their own.

## The look

Navy ink on cream paper, like an old picture book. The cookie drawings, the kitchen counter and the dog were all made for this app. `drawings` holds a picture of each cookie (small ones for the list, big ones for the recipe pages), and `art` holds the title, the counter and the paper texture.

## The surprise pages

`surprise/connie/` and `surprise/elise/` are wrapped presents. Each one has its own message, and adding either to a home screen adds Cookie Lookie itself. `surprise/` is the shared one.

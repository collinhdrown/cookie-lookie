# Cookie Lookie

A searchable cookie recipe box: 1000 cookies, bars and balls, each with a link to the original recipe. Search by typing, narrow down with the dropdowns, save favorites, and tap ingredients to build a shopping list.

## Put it online with GitHub Pages

1. Make a new GitHub repository and upload everything in this folder. The website takes 100 files at a time, and there are over 300 photos, so [GitHub Desktop](https://desktop.github.com) is easier: it sends the whole folder at once.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute or two the page shows your site's address.

Opening `index.html` straight from your computer won't load the recipes, because browsers block that. To try it at home, run `python3 -m http.server` in this folder and go to `http://localhost:8000`.

## Put it on a phone's home screen

Cookie Lookie is a progressive web app. Once it is online, open its address on the phone:

- **iPhone or iPad:** in Safari, tap Share, then "Add to Home Screen", leave "Open as Web App" on, and tap Add.
- **Android:** in Chrome, tap the menu, then "Add to Home screen", then Install.

It gets its own icon, opens full screen, and works with no internet. All the recipes are saved on the phone the first time it opens. Photos are saved as they are seen, and a drawing stands in for any that aren't saved yet.

Add it to the home screen before saving favorites. On an iPhone the home screen app keeps its own favorites and shopping list, apart from Safari's.

`manifest.webmanifest` holds the app's name, colors and icons, `sw.js` makes it work with no internet, and `icons` and `fonts` go with them. The fonts are free to share, and their licenses are in `fonts/LICENSE.txt`.

## Change or add a recipe

Every recipe is one line in `recipes.json`. Copy a line, give it a new `id`, and edit it. To add a photo, save it as `photos/<id>.webp` and fill in the `photo` part. Use `null` for no photo. A phone that has the app may show your change the second time it opens.

`flavor`, `family`, `form`, `holiday`, `texture` and `diet` are what the dropdowns use. `time` (in minutes), `level` and `n` (number of ingredients) are what Sort uses. `timeTag`, `extra` and `origin` let people type things like "quick", "no bake" or "Italian" in the search bar. A new flavor shows up under "Unusual flavors" by itself.

Batch size changes the amounts by reading each ingredient, so start it with a number and spell out the measure, like "1 1/2 cups flour" or "1 package (8 oz) cream cheese".

Favorites and the shopping list are saved in each person's own browser, so a phone and a computer each keep their own.

## Photos

The photos are from Wikimedia Commons. The photographer and license are shown under each one, so keep those credits when you share the site.

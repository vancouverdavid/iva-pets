/* ============================================================
   IVA'S PETS — THE GAME LIST
   Every tile on the home page comes from this list.

   To add a game:
   1. Put the game in its own folder:  games/<folder>/index.html
   2. Put its tile picture in the same folder (tile.svg, tile.png or tile.jpg)
   3. Copy one block below, paste it at the TOP of the list, fill it in.

   showTitle: true  -> the site writes the game's name on the tile
   showTitle: false -> use when the tile picture already has the name on it
   added: the date it went up (YYYY-MM-DD). Shows a "Fresh!" badge for 3 weeks.
   ============================================================ */

window.GAMES = [
  {
    id: "the-mane-event",
    title: "The Mane Event",
    teaser: "Run a pet salon: wash, snip, colour, curl and braid lions, poodles, Persian cats and alpacas.",
    tile: "games/the-mane-event/tile.svg",
    showTitle: true,
    added: "2026-12-09"
  },
  {
    id: "purrfect-bake-off",
    title: "Purrfect Bake-Off",
    teaser: "Dress up your cat, bake something amazing, and win over three very picky cat judges.",
    tile: "games/purrfect-bake-off/tile.svg",
    showTitle: true,
    added: "2026-12-06"
  }
];

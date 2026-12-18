# Grand Line Rollers — Extended Character Edition

A static browser game designed for GitHub Pages.

## Run it
Upload `index.html`, `style.css`, and `game.js` to a GitHub repository, enable GitHub Pages, and open the published site. No build step is required.

## Character catalogue
- The game includes its curated built-in canon, movie, special and anime-original roster.
- On launch, it attempts to import the paginated One Piece API catalogue (the API documentation currently describes 1,393 character records across 70 pages).
- Imported records are deduplicated against the built-in roster using normalized names and a small alias map for common alternate names. Every roster entry receives deterministic base power and income values plus one of the ten rarity tiers. A bounty, when supplied by the API, informs the rarity tier; otherwise a stable name hash assigns a tier.
- The index reports whether the remote catalogue loaded and how many entries were imported. If the service is unavailable, the built-in roster remains playable.
- This is a large combined catalogue, not a guarantee that every named manga, anime, game, stage-play, or promotional character is represented. Public directories disagree on scope and counts (for example, one named-character directory lists 1,628 manga-mentioned characters).

## Portraits
- Imported API records use their supplied portrait URL when available.
- Other entries use a Fandom MediaWiki page-image lookup with a title-alias table.
- Portraits load on demand and may be unavailable, renamed, or blocked by third-party services. A placeholder remains rather than breaking the game.
- Images are not bundled in this ZIP. A live internet connection is required for remote portraits and the expanded API catalogue.

## Attribution and rights
Character names, artwork, and franchise elements belong to their respective rights holders. This fan-made project is not affiliated with or endorsed by Eiichiro Oda, Shueisha, Toei Animation, or any licensee. The One Piece API documentation says its API is intended for non-commercial educational/informational use and describes its image data as sourced from the One Piece Wiki/Fandom. Review the source terms and image licenses before public redistribution or commercial use. The Fandom page-image API is used only as a runtime lookup; image rights remain with their owners.

References:
- One Piece API documentation: https://dev.onepieceapi.com/documentation
- API character endpoint: https://www.onepieceapi.com/api/characters
- ACDB One Piece series directory: https://www.animecharactersdatabase.com/source.php?id=105065&tab=Characters
- One Piece named manga character list: https://one-piecewiki.com/wiki/list-of-canon-characters/
- One Piece non-canon character list: https://onepiecewiki.org/characters

## Validation
Run `node --check game.js` to check JavaScript syntax. Remote catalogue and portrait availability must be tested in a browser with network access.

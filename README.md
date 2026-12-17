# Beyond the Battlefield
### Native American Service and Sacrifice in World War II

An interactive digital history exhibit developed by Eric P. Riester as a graduate history project at Monmouth University, December 2026.

**[Visit the full exhibit](https://sites.google.com/view/beyond-the-battlefield/welcome)** | **[Enter the interactive camp](https://reconrooster.github.io/WWII-Camp-Tour/)**

## About the project

Beyond the Battlefield explores the lives, cultural heritage, military service and postwar accomplishments of four Native American veterans of World War II. The exhibit brings attention to Indigenous perspectives through historical narratives, archival photographs, military records, firsthand accounts and interactive storytelling.

Visitors enter a digitally reconstructed military camp, select a veteran's tent and explore clickable objects that lead to six historical chapters for each veteran. The exhibit is designed for visitors of all ages and is intended for educational and entertainment purposes only.

## Meet the veterans

| Veteran | Tribal nation or heritage | Military service |
| --- | --- | --- |
| [Ernest Childers](https://reconrooster.github.io/WWII-Camp-Tour/childers-tent.html) | Muscogee (Creek) Nation | U.S. Army |
| [Joe Medicine Crow](https://reconrooster.github.io/WWII-Camp-Tour/medicine-crow-tent.html) | Apsáalooke (Crow) | U.S. Army |
| [Marcella LeBeau](https://reconrooster.github.io/WWII-Camp-Tour/lebeau-tent.html) | Cheyenne River Sioux Tribe (Lakota) | U.S. Army Nurse Corps |
| [Chester Nez](https://reconrooster.github.io/WWII-Camp-Tour/nez-tent.html) | Diné (Navajo) | U.S. Marine Corps |

## Exhibit features

- Five interactive panoramic environments: the camp and four individual tents.
- Twenty-four historical chapters covering the veterans' lives and legacies.
- Clickable objects and numbered hotspots linking to historical content.
- Text-based navigation, image descriptions and alternative ways to explore without panoramic controls.
- Responsive layouts intended for desktop and mobile visitors.
- Primary and secondary sources credited throughout the main exhibit.

## Technology

The historical content is hosted on Google Sites. This repository hosts the interactive environments through GitHub Pages using HTML, CSS, JavaScript and [Pannellum 2.5.7](https://pannellum.org/).

### Repository structure

| Path | Purpose |
| --- | --- |
| `index.html` | Interactive camp entrance |
| `childers-tent.html` | Ernest Childers exhibit |
| `medicine-crow-tent.html` | Joe Medicine Crow exhibit |
| `lebeau-tent.html` | Marcella LeBeau exhibit |
| `nez-tent.html` | Chester Nez exhibit |
| `exhibit.css` | Shared styling |
| `navigation.js` | Shared navigation behavior |
| `assets/revised/` | Revised panoramic imagery |

To preview locally, clone the repository and serve its root directory with a static web server, such as `python -m http.server 8000`, then open `http://localhost:8000/`. Internet access is needed for the externally hosted viewer library and historical chapter links.

## Historical accuracy and transparency

The camp and tents are interpretive reconstructions, not authentic wartime photographs or representations of a single historical location. The featured veterans served in different units and theaters.

Artificial intelligence assisted with research, writing, editing, programming and interpretive artwork. Historical claims are supported by cited sources in the main exhibit. Visitors are encouraged to consult those original sources.

## Educational purpose and disclaimer

This independent exhibit is intended for educational and entertainment purposes only. It does not claim to represent or speak on behalf of any tribal nation, veteran, military organization, government agency or historical institution.

Archival materials remain subject to their respective copyright and usage conditions. Public access to this repository does not imply permission to reuse third-party photographs, documents or artwork.

## Accessibility and feedback

The project seeks to make historical learning approachable for visitors of different ages and abilities. Text alternatives and conventional navigation supplement the interactive environments. Formal WCAG conformance is not claimed.

Questions, corrections and suggestions for additional historical sources are welcome through the contact information on the [exhibit homepage](https://sites.google.com/view/beyond-the-battlefield/welcome).

---

**Created by Eric P. Riester · Graduate History Research Project · Monmouth University · 2026**

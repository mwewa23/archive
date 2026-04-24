/* ---------------------------------------------------------------
   Exhibit data
   In a real app this would come from an API or CMS. For the MVP
   we keep it inline so the whole museum is one self-contained page.
   Each exhibit has:
     id          - unique key
     title       - shown as caption (frame + lightbox)
     image       - the artwork shown inside the frame
     type        - "audio" | "video" — drives which player we render
     src         - the media URL
     transcript  - shown under the caption in the lightbox
---------------------------------------------------------------- */

/*
  Each exhibit now also declares:
    shape   - portrait | tall | landscape | wide | square | oval | arch | circle
    finish  - gold | walnut | black | cream | thin | ornate
    tilt    - degrees of rotation (small ±, hand-curated for "casually hung" feel)
  These are intentionally varied to feel like a curated photo wall rather
  than a uniform museum hang.
*/

const EXHIBITS = [
  {
    id: "letter-1942",
    title: "A Letter Home, 1942",
    image: "https://picsum.photos/seed/letter1942/600/800",
    shape: "tall",
    finish: "walnut",
    tilt: -2,
    type: "audio",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Vivaldi_-_Magnificat_01_Magnificat_anima_mea.ogg",
    transcript:
      "My dearest Anna,\n\nThe rain has not stopped for three days, and yet the men keep singing. " +
      "I think of the kitchen window and the way the light falls on it at four o'clock. " +
      "Tell mother I am eating, and that her scarf has saved my life twice already.\n\n— J."
  },
  {
    id: "harbor-film",
    title: "Harbor at Dawn (silent reel)",
    image: "https://picsum.photos/seed/harbor/800/600",
    shape: "landscape",
    finish: "black",
    tilt: 1.5,
    type: "video",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    transcript:
      "Restored 16mm footage of the eastern harbor between 1953 and 1955. " +
      "The reel was discovered in a biscuit tin in 2011 and digitized the following spring. " +
      "No original sound exists; ambient audio has been intentionally omitted."
  },
  {
    id: "market-song",
    title: "Market Song, recorded 1978",
    image: "https://picsum.photos/seed/market/600/600",
    shape: "circle",
    finish: "cream",
    tilt: -1,
    type: "audio",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Grieg_Lyric_Pieces_Kobold.ogg",
    transcript:
      "Field recording made on a Sunday morning at the old produce market. " +
      "The vendor sings a counting rhyme used to amuse children waiting with their parents. " +
      "Background: cart wheels on cobblestone, a distant tram bell."
  },
  {
    id: "interview-elder",
    title: "Interview with M. Okafor",
    image: "https://picsum.photos/seed/elder/600/750",
    shape: "arch",
    finish: "ornate",
    tilt: 2,
    type: "video",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    transcript:
      "Q: When did you first arrive in the city?\n" +
      "A: Nineteen sixty-eight. I came with one suitcase and the address of a cousin who, it turned out, had moved.\n" +
      "Q: What did you do?\n" +
      "A: I sat on the steps until somebody asked me if I was hungry."
  },
  {
    id: "lullaby",
    title: "Lullaby in three voices",
    image: "https://picsum.photos/seed/lullaby/600/600",
    shape: "square",
    finish: "thin",
    tilt: -2.5,
    type: "audio",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/26/Bach_BWV_1006a_Prelude.ogg",
    transcript:
      "Three sisters sing a wordless lullaby their grandmother taught them. " +
      "The melody varies slightly between verses; the recording was made in a single take in a living room."
  },
  {
    id: "festival-1991",
    title: "Spring Festival, 1991",
    image: "https://picsum.photos/seed/festival/900/600",
    shape: "wide",
    finish: "gold",
    tilt: 1,
    type: "video",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    transcript:
      "Home video of the 1991 Spring Festival parade. Donated by the family of the camera operator. " +
      "Visible at 0:42 is the float built by the secondary school's woodworking class."
  },
  {
    id: "ledger",
    title: "Shipping Ledger, p. 14",
    image: "https://picsum.photos/seed/ledger/600/900",
    shape: "tall",
    finish: "cream",
    tilt: 2.5,
    type: "audio",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/26/Bach_BWV_1006a_Prelude.ogg",
    transcript:
      "Read aloud from the dock master's 1908 ledger. Cargo manifests, weights in stones, " +
      "and the names of crews who frequented the eastern wharf."
  },
  {
    id: "portrait-anon",
    title: "Portrait of an Unknown Sitter",
    image: "https://picsum.photos/seed/portrait/600/700",
    shape: "oval",
    finish: "ornate",
    tilt: -1.5,
    type: "audio",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Vivaldi_-_Magnificat_01_Magnificat_anima_mea.ogg",
    transcript:
      "Curator's note, recorded 2019. The sitter has not been identified. The dress and " +
      "the chain of office suggest a guild official, possibly mid-eighteenth century."
  },
  {
    id: "tram",
    title: "No. 7 Tram, last run",
    image: "https://picsum.photos/seed/tram/800/600",
    shape: "landscape",
    finish: "walnut",
    tilt: 0.5,
    type: "video",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    transcript:
      "Footage from the final run of the No. 7 tram before the line was decommissioned. " +
      "Filmed by a passenger; you can hear the conductor announcing each stop one last time."
  }
];

/* ---------------------------------------------------------------
   Render the gallery
   We build each frame as a <button> so it gets keyboard focus,
   Enter/Space activation, and a screen-reader role for free.
---------------------------------------------------------------- */

const gallery = document.getElementById("gallery");

EXHIBITS.forEach((exhibit, index) => {
  const frame = document.createElement("button");
  // Compose the class list from shape + finish; both fall back to defaults
  // if the exhibit didn't specify them.
  const shape = exhibit.shape ? `frame--${exhibit.shape}` : "frame--portrait";
  const finish = exhibit.finish ? `frame--${exhibit.finish}` : "frame--gold";
  frame.className = `frame ${shape} ${finish}`;
  frame.type = "button";
  frame.dataset.id = exhibit.id;
  frame.setAttribute(
    "aria-label",
    `${exhibit.title}. Plays ${exhibit.type}. Activate to open.`
  );

  // Stagger animation so frames don't all bob in unison.
  // Different durations + negative delays give a natural, "alive" feel.
  const duration = 4 + (index % 4);                 // 4s..7s
  const delay = -((index * 0.7) % duration);        // negative = mid-cycle start
  frame.style.animationDuration = `${duration}s`;
  frame.style.animationDelay = `${delay}s`;
  // The keyframes read --tilt so the per-frame rotation survives the animation.
  frame.style.setProperty("--tilt", `${exhibit.tilt ?? 0}deg`);

  frame.innerHTML = `
    <span class="frame__type">${exhibit.type}</span>
    <span class="frame__mat">
      <img class="frame__image" src="${exhibit.image}" alt="" loading="lazy" />
    </span>
    <span class="frame__caption">${exhibit.title}</span>
  `;

  frame.addEventListener("click", () => openLightbox(exhibit));
  gallery.appendChild(frame);
});

/* ---------------------------------------------------------------
   Lightbox controller
   One module-scope object holds DOM refs + the element that had
   focus before opening, so we can restore it on close (a small
   but important accessibility detail).
---------------------------------------------------------------- */

const lightbox = {
  root: document.getElementById("lightbox"),
  media: document.getElementById("lightbox-media"),
  caption: document.getElementById("lightbox-caption"),
  transcript: document.getElementById("lightbox-transcript"),
  lastFocus: null
};

function openLightbox(exhibit) {
  lightbox.lastFocus = document.activeElement;

  lightbox.caption.textContent = exhibit.title;
  lightbox.transcript.textContent = exhibit.transcript;

  // Build the media element fresh each time so we never carry over
  // a previous exhibit's playback state.
  lightbox.media.innerHTML = "";
  const player = document.createElement(exhibit.type); // "audio" or "video"
  player.src = exhibit.src;
  player.controls = true;
  player.preload = "metadata";
  if (exhibit.type === "video") player.playsInline = true;
  lightbox.media.appendChild(player);

  lightbox.root.hidden = false;
  // Lock background scroll while the lightbox is open.
  document.body.style.overflow = "hidden";

  // Move focus into the dialog so keyboard users land in the right place.
  lightbox.root.querySelector(".lightbox__close").focus();
}

function closeLightbox() {
  // Stop playback and free the media element so audio doesn't keep playing.
  const player = lightbox.media.querySelector("audio, video");
  if (player) {
    player.pause();
    player.removeAttribute("src");
    player.load();
  }
  lightbox.media.innerHTML = "";

  lightbox.root.hidden = true;
  document.body.style.overflow = "";

  if (lightbox.lastFocus) lightbox.lastFocus.focus();
}

// Close handlers: clicking the backdrop, the X button, or pressing Escape.
lightbox.root.addEventListener("click", (e) => {
  if (e.target.dataset.close === "true") closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.root.hidden) closeLightbox();
});

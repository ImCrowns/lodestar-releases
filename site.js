const root = document.documentElement;
root.classList.add("js");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const all = (query, from = document) => [...from.querySelectorAll(query)];
const one = (query) => document.querySelector(query);

const menu = one(".menu");
menu.addEventListener("click", (event) => { if (event.target.closest("a")) menu.open = false; });
addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});
addEventListener("click", (event) => { if (menu.open && !menu.contains(event.target)) menu.open = false; });

const seen = (nodes, share, act, room = "0px") => {
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      watcher.unobserve(entry.target);
      act(entry.target);
    }
  }, { threshold: share, rootMargin: room });
  nodes.forEach((node) => watcher.observe(node));
};

seen(all("video[data-poster]"), 0, (video) => { video.poster = video.dataset.poster; }, "800px");

if (!calm.matches) {
  const titles = all(".title");
  titles.forEach((title) => title.classList.add("wait"));
  seen(titles, .3, (title) => {
    title.classList.replace("wait", "draw");
    title.addEventListener("animationend", () => title.classList.remove("draw"), { once: true });
  });
  const groups = all(".rise, .banner");
  groups.forEach((group) => group.classList.add("wait"));
  seen(all(".rise"), .12, (group) => group.classList.remove("wait"));
  seen(all(".battles"), .08, () => one(".banner").classList.remove("wait"));
  seen(all(".wall"), .35, (wall) => wall.classList.add("go"));
  all(".desk").forEach((desk) => desk.classList.add("ready"));
  seen(all(".desk"), .4, (desk) => { desk.classList.remove("ready"); desk.classList.add("go"); });
}

const loops = all("video[data-loop]");
const near = new Set();
let paused = calm.matches;
const refresh = () => {
  loops.forEach((loop) => { if (!paused && near.has(loop)) loop.play().catch(() => {}); else loop.pause(); });
  all(".pause").forEach((button) => { button.textContent = paused ? "Play the clips" : "Pause the clips"; });
};
const nearby = new IntersectionObserver((entries) => {
  entries.forEach((entry) => near[entry.isIntersecting ? "add" : "delete"](entry.target));
  refresh();
}, { threshold: .15 });
loops.forEach((loop) => nearby.observe(loop));
all(".pause").forEach((button) => button.addEventListener("click", () => { paused = !paused; refresh(); }));
refresh();

const places = { 4: [.5, 0], 2: [1.5, 0], 1: [2.5, 0], 9: [0, 1], 7: [1, 1], 5: [2, 1], 3: [3, 1], 12: [.5, 2], 10: [1.5, 2], 8: [2.5, 2], 6: [3.5, 2], 13: [2, 3], 11: [3, 3] };
const teams = [
  { Mehira: 5, Marene: 12, Kazim: 10, Rolan: 13, Eryndor: 11 },
  { Mehira: 2, Eryndor: 1, Rolan: 7, Frieren: 5, Silven: 13 },
  { Aliceth: 2, Kazim: 5, Marene: 3, Eryndor: 10, Rolan: 8 },
];
const board = one(".board");
const place = (token, tile) => {
  token.style.setProperty("--x", places[tile][0]);
  token.style.setProperty("--y", places[tile][1]);
  token.querySelector("b").textContent = tile;
};
const tokenFor = (hero, tile) => {
  const token = document.createElement("div");
  token.className = "token away";
  token.dataset.hero = hero;
  token.innerHTML = `<img class="face" src="heroes/${hero.toLowerCase()}.webp" alt=""><img src="art/rim.webp" alt=""><b></b>`;
  place(token, tile);
  board.append(token);
  return token;
};
let current = 0;
one("#another").addEventListener("click", () => {
  current = (current + 1) % teams.length;
  const team = teams[current];
  const tokens = Object.fromEntries(all(".token", board).filter((token) => !token.dataset.gone).map((token) => [token.dataset.hero, token]));
  for (const [hero, token] of Object.entries(tokens)) {
    if (hero in team) { place(token, team[hero]); continue; }
    token.dataset.gone = "yes";
    token.classList.add("away");
    setTimeout(() => token.remove(), 320);
  }
  const added = Object.keys(team).filter((hero) => !(hero in tokens)).map((hero) => tokenFor(hero, team[hero]));
  board.offsetWidth;
  added.forEach((token, at) => { token.style.transitionDelay = `${.2 + at * .12}s`; token.classList.remove("away"); });
  setTimeout(() => added.forEach((token) => { token.style.transitionDelay = ""; }), 1100);
  const names = Object.keys(team);
  one("#teamline").textContent = `Example team ${current + 1} of 3: ${names.slice(0, -1).join(", ")} and ${names.at(-1)}.`;
});

const film = one("#film");
const play = one(".play");
play.hidden = false;
play.addEventListener("click", () => { film.play(); film.focus(); });
film.addEventListener("play", () => { play.hidden = true; });

const stage = one(".stage");
const under = one(".under");
const over = one(".over");
const looks = { day: ["images/run-day.webp", "The Run page in the day look"], night: ["images/run.webp", "The Run page in the night look"] };
let look = "night";
const keep = () => {
  [under.src, under.alt] = looks[look];
  stage.classList.remove("wipe");
};
over.addEventListener("animationend", keep);
all("[data-look]").forEach((button) => button.addEventListener("click", async () => {
  if (button.dataset.look === look) return;
  if (stage.classList.contains("wipe")) keep();
  look = button.dataset.look;
  all("[data-look]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
  over.src = looks[look][0];
  await over.decode().catch(() => {});
  if (calm.matches) { keep(); return; }
  stage.classList.add("wipe");
}));

const h = React.createElement, el = (tag2, c, ...kids) => h(tag2, { className: c }, ...kids), div = (...x) => el("div", ...x), a = (href, label, c = "") => h("a", { href, className: c, onClick: href.startsWith("tel:") ? (e) => {
  e.preventDefault();
  alert(t("\u0639\u0631\u0636 \u062A\u062C\u0631\u064A\u0628\u064A \u0641\u0642\u0637 \xB7 \u0644\u0645 \u064A\u062A\u0645 \u0625\u062C\u0631\u0627\u0621 \u0627\u062A\u0635\u0627\u0644.|Demo only \xB7 no call was made."));
} : void 0 }, label), img = (src, alt = "", c = "") => h("img", { src, alt, className: c, loading: c === "heroimg" ? "eager" : "lazy" });
const en = new URLSearchParams(location.search).get("lang") === "en", t = (x) => x.split("|")[+en], suffix = en ? "?lang=en" : "", url = (id) => id + ".html" + suffix;
const idx = data.findIndex((x) => location.pathname.split("/").pop().split(".")[0] === x[0]), home = idx < 0, s = data[Math.max(idx, 0)].map((x, i) => i ? t(x) : x), title = (x) => el("h2", "", x), p = (x) => el("p", "", x), tag = (x) => el("small", "", x), book = () => a("#book", t("\u0627\u062D\u062C\u0632 \u0627\u0633\u062A\u0634\u0627\u0631\u062A\u0643  \u2199|Book a consultation  \u2198"), "btn"), num = (i) => String(i + 1).padStart(2, "0");
document.documentElement.lang = en ? "en" : "ar";
document.documentElement.dir = en ? "ltr" : "rtl";
document.title = "AURELIS \u2022 " + (home ? t("\u0645\u0631\u0643\u0632 \u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0628\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|Dental Implant Center \xB7 New Cairo") : s[1]);
const call = "tel:+201097000192";
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
function Header() {
  const [open, set] = React.useState(false);
  React.useEffect(() => {
    function close(e) {
      if (e.key === "Escape" || e.type === "pointerdown" && !e.target.closest("header")) set(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return h(
    "header",
    null,
    h("a", { className: "logo", href: url("index"), "aria-label": "Aurelis" }),
    h(
      "nav",
      { id: "menu", className: open ? "open" : "", onClick: () => set(false) },
      a(url("clinic"), t("\u062C\u0648\u0644\u0629 \u0628\u0627\u0644\u0645\u0631\u0643\u0632|Clinic tour")),
      a(url("implants"), t("\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Implants")),
      a((entries[route] ? url("index") : "") + "#services", t("\u062E\u062F\u0645\u0627\u062A\u0646\u0627|Services")),
      a(url("gallery"), t("\u0642\u0628\u0644 \u0648\u0628\u0639\u062F|Before & after")),
      a(url("doctors"), t("\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0637\u0628\u064A|Team")),
      a((entries[route] ? url("index") : "") + "#faq", t("\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629|FAQ"))
    ),
    div(
      "tools",
      h("a", { className: "lang", href: en ? "?lang=ar" : "?lang=en", onClick: (e) => {
        e.preventDefault();
        const u = new URL(location.href);
        u.searchParams.set("lang", en ? "ar" : "en");
        location.href = u.href;
      } }, en ? "\u0639\u0631\u0628\u064A" : "EN"),
      a(policies[route] ? url("booking") : "#book", t("\u0627\u062D\u062C\u0632 \u0627\u0644\u0622\u0646|Book now"), "btn"),
      h("button", { "aria-expanded": open, "aria-controls": "menu", "aria-label": t("\u0627\u0644\u0642\u0627\u0626\u0645\u0629|Menu"), onClick: () => set(!open) }, open ? "\xD7" : "\u2630")
    )
  );
}
const reduce = "(prefers-reduced-motion:reduce),(max-height:510px)";
function Story() {
  const [active, change] = React.useState(0);
  React.useLayoutEffect(() => {
    const stage = document.querySelector(".stage"), story = stage.parentNode, scenes = stage.querySelectorAll(".scene");
    let frame = 0;
    function move() {
      frame = 0;
      const still = matchMedia(reduce).matches;
      const q = still ? 0 : Math.max(0, Math.min(2, (stage.getBoundingClientRect().top - story.getBoundingClientRect().top) / Math.max(1, story.offsetHeight - stage.offsetHeight) * 2));
      const ease = (x) => x * x * (3 - 2 * x), u = ease(Math.min(1, q)), v = ease(Math.max(0, q - 1)), m = innerWidth < 800;
      const landing = ease(Math.max(0, (q - 1.64) / 0.36));
      const values = { x: (m ? 72 - 44 * u + 22 * v : 79 - 58 * u + 29 * v) + "%", y: (m ? 69 - 5 * v : 46 + 1 * u + 13 * v) + "%", r: "0deg", z: 1 - 0.33 * v, lift: landing, fade: u, final: v, progress: (q + 1) / 3 };
      for (const [k, val] of Object.entries(values)) stage.style.setProperty("--" + k, val);
      const current = Math.round(q);
      stage.dataset.step = current;
      scenes.forEach((n, i) => {
        n.inert = !still && i !== current;
        n.style.visibility = n.inert ? "hidden" : "visible";
        n.style.opacity = still ? 1 : Math.max(0, 1 - Math.abs(i - q) * 2);
      });
      change(current);
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };
    move();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  function jump(i) {
    const zone = document.querySelector(".story"), stage = zone.firstChild;
    window.scrollTo({ top: scrollY + zone.getBoundingClientRect().top - document.querySelector("header").offsetHeight + (zone.offsetHeight - stage.offsetHeight) * i / 2, behavior: "smooth" });
  }
  return div("story", div(
    "stage",
    div("studio"),
    div("glow"),
    div("socket"),
    div("model", img("tooth.webp", s[1], "heroimg")),
    div("plinth"),
    div(
      "scene one",
      tag(t("\u0645\u0631\u0643\u0632 \u0623\u0648\u0631\u064A\u0644\u064A\u0633 \u0644\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0623\u0633\u0646\u0627\u0646   /   \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|AURELIS DENTAL IMPLANT CENTER  /  NEW CAIRO")),
      el("h1", "", t("\u0643\u064F\u0644 \u0628\u0631\u0627\u062D\u062A\u0643|Enjoy every bite"), el("em", "", t("\u0648\u0627\u0628\u062A\u0633\u0645 \u0628\u062B\u0642\u0629|Smile with confidence"))),
      p(t("\u0632\u0631\u0627\u0639\u0629 \u0623\u0633\u0646\u0627\u0646 \u062A\u0631\u0627\u0639\u064A \u0637\u0631\u064A\u0642\u0629 \u0645\u0636\u063A\u0643 \u0648\u0634\u0643\u0644 \u0627\u0628\u062A\u0633\u0627\u0645\u062A\u0643\u060C \u0628\u062E\u0637\u0629 \u064A\u0636\u0639\u0647\u0627 \u0641\u0631\u064A\u0642 \u0637\u0628\u064A \u0645\u062A\u0643\u0627\u0645\u0644 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629.|Dental implants planned around your bite and the shape of your smile by a multidisciplinary team in Cairo.")),
      div("actions", book(), a("#services", t("\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u2193|All services \u2193"), "under"))
    ),
    div("scene two", tag(t("\u0631\u0627\u062D\u0629 \u0627\u0644\u0645\u0636\u063A|CHEWING COMFORT")), title(t("\u0648\u062D\u0634\u062A\u0643 \u0623\u0643\u0644\u0629 \u0645\u0639\u064A\u0646\u0629\u061F|What food do you miss?")), p(t("\u0644\u0648 \u0628\u062A\u0627\u0643\u0644 \u0639\u0644\u0649 \u0646\u0627\u062D\u064A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0628\u0639\u062F \u0641\u0642\u062F\u0627\u0646 \u0636\u0631\u0633\u060C \u0627\u062D\u0643\u064A \u0644\u0646\u0627 \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u063A\u064A\u0651\u0631. \u0628\u0646\u0631\u0627\u062C\u0639 \u0627\u0644\u0639\u0636\u0629 \u0648\u0646\u0646\u0627\u0642\u0634 \u0645\u0639\u0627\u0643 \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0639\u0648\u064A\u0636.|If you chew on one side after losing a tooth, tell us what changed. We check your bite and talk through replacement options.")), a("#steps", t("\u0634\u0648\u0641 \u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u0632\u0631\u0627\u0639\u0629 \u2193|See the process \u2193"), "under")),
    div("scene three", title(t("\u0627\u0628\u062A\u0633\u0627\u0645\u0629 \u062A\u0646\u0627\u0633\u0628 \u0645\u0644\u0627\u0645\u062D\u0643|A smile that fits your face")), p(t("\u0644\u0648\u0646 \u0627\u0644\u062A\u0627\u062C \u0648\u0634\u0643\u0644\u0647 \u0648\u062E\u0637 \u0627\u0644\u0644\u062B\u0629 \u062A\u0641\u0627\u0635\u064A\u0644 \u0628\u0646\u062E\u062A\u0627\u0631\u0647\u0627 \u0645\u0639\u0627\u0643.|We plan crown shape, shade and gum line with you.")), a("#gallery", t("\u0627\u0633\u062A\u0643\u0634\u0641 \u0635\u0648\u0631 \u0642\u0628\u0644 \u0648\u0628\u0639\u062F \u2193|Explore before and after \u2193"), "under")),
    div("chapters", ...[0, 1, 2].map((i) => h("button", { key: i, "aria-current": active === i ? "step" : void 0, onClick: () => jump(i) }, num(i), el("span", "", t(["\u0627\u0644\u0632\u0631\u0627\u0639\u0629|Implants", "\u0627\u0644\u0645\u0636\u063A|Comfort", "\u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645\u0629|Smile"][i]))))),
    h("button", { className: "skip", onClick: () => go("services") }, t("\u062A\u062E\u0637\u0651\u064E \u0627\u0644\u0639\u0631\u0636  \u2193|Skip story  \u2193"))
  ));
}
const cases = ["\u062A\u0639\u0648\u064A\u0636 \u0633\u0646 \u0623\u0645\u0627\u0645\u064A|Front tooth replacement", "\u062A\u0632\u0627\u062D\u0645 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Crowding", "\u062A\u0631\u0645\u064A\u0645 \u062D\u0627\u0641\u0629 \u0627\u0644\u0633\u0646|Edge repair", "\u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646|Shade change", "\u0641\u0631\u0627\u063A \u0623\u0645\u0627\u0645\u064A|Central gap", "\u062A\u0639\u0648\u064A\u0636 \u0636\u0627\u062D\u0643|Premolar replacement", "\u062F\u0648\u0631\u0627\u0646 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Rotation", "\u062A\u0646\u0627\u0633\u0642 \u0627\u0644\u062D\u0648\u0627\u0641|Edge alignment", "\u062D\u062C\u0645 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629|Lateral proportions", "\u062A\u0648\u062D\u064A\u062F \u0627\u0644\u0644\u0648\u0646|Shade matching"];
function Gallery() {
  const [i, set] = React.useState([0, 1, 2, 5, 3][idx] || 0), [mode, view] = React.useState("slide"), [group, filter] = React.useState(-1), [wide, expand] = React.useState(false);
  const visible = cases.map((_, n) => n).filter((n) => group < 0 || caseServices[n] === group);
  React.useEffect(() => {
    const exit = (e) => {
      if (e.key === "Escape") expand(false);
    };
    document.addEventListener("keydown", exit);
    return () => document.removeEventListener("keydown", exit);
  }, []);
  const label = t(cases[i]), control = (x, f, c = "") => h("button", { onClick: f, className: c }, x);
  function choose(n) {
    set(visible[(visible.indexOf(i) + (n > i ? 1 : -1) + visible.length) % visible.length]);
  }
  return h(
    "section",
    { id: "gallery" },
    tag(t("\u0642\u0628\u0644 \u0648\u0628\u0639\u062F  /  \u0661\u0660 \u0623\u0645\u062B\u0644\u0629|BEFORE & AFTER  /  10 STUDIES")),
    title(t("\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645\u0629|A closer look")),
    p(t("\u0623\u0645\u062B\u0644\u0629 \u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0645\u0648\u0644\u0651\u062F\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A. \u0644\u0627 \u062A\u0645\u062B\u0651\u0644 \u0645\u0631\u0636\u0649 \u0627\u0644\u0645\u0631\u0643\u0632 \u0623\u0648 \u0646\u062A\u064A\u062C\u0629 \u0645\u0636\u0645\u0648\u0646\u0629.|AI-generated illustrations. These are not clinic patients or promised outcomes.")),
    div("compareModes", h("select", { "aria-label": t("\u062A\u0635\u0641\u064A\u0629 \u062D\u0633\u0628 \u0627\u0644\u062E\u062F\u0645\u0629|Filter by service"), value: group, onChange: (e) => {
      const k = Number(e.target.value);
      filter(k);
      set(k < 0 ? 0 : caseServices.indexOf(k));
    } }, h("option", { value: -1 }, t("\u0643\u0644 \u0627\u0644\u0623\u0645\u062B\u0644\u0629|All examples")), ...[0, 1, 2, 4].map((k) => h("option", { value: k, key: k }, t(data[k][1])))), ...["slide", "both", "before", "after"].map((id, k) => h("button", { key: id, "aria-pressed": mode === id, onClick: () => view(id) }, t(["\u0627\u0633\u062D\u0628 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629|Slide", "\u0645\u0642\u0627\u0631\u0646\u0629|Compare", "\u0642\u0628\u0644 \u0641\u0642\u0637|Before", "\u0628\u0639\u062F \u0641\u0642\u0637|After"][k])))),
    div(wide ? "lightbox" : "viewer", control(wide ? t("\u0625\u063A\u0644\u0627\u0642 \xD7|Close \xD7") : t("\u062A\u0643\u0628\u064A\u0631 \u2922|Enlarge \u2922"), () => expand(!wide), "expand"), mode === "slide" ? h(Slider, { id: i, key: i }) : div("frames " + mode, ...[0, 1].filter((n) => mode === "both" || mode === (n ? "after" : "before")).map((n) => h("figure", { key: i + "-" + n }, img("case" + i + "-" + n + ".webp", label), el("figcaption", "", n ? t("\u0628\u0639\u062F|After") : t("\u0642\u0628\u0644|Before")))))),
    div("switch", control(t("\u2192 \u0627\u0644\u0633\u0627\u0628\u0642|\u2190 Previous"), () => choose(i - 1)), h("strong", { "aria-live": "polite" }, num(i) + " / " + label), control(t("\u0627\u0644\u062A\u0627\u0644\u064A \u2190|Next \u2192"), () => choose(i + 1))),
    div("rail", ...visible.map((k) => h("button", { key: k, onClick: () => choose(k), "aria-label": t(cases[k]), "aria-pressed": i === k }, img("case" + k + "-1-thumb.webp"), num(k)))),
    a(detailsUrl("case", "id", i), t("\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u062B\u0627\u0644 \u2197|View example \u2197"), "under"),
    a(url(data[[0, 1, 2, 4, 1, 0, 1, 4, 4, 4][i]][0]), t("\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0627\u0644\u0645\u062B\u0627\u0644 \u2196|Explore the related service \u2197"), "under")
  );
}
const concerns = [
  "\u0641\u0642\u062F\u062A \u0633\u0646 \u0623\u0648 \u0636\u0631\u0633|I have a missing tooth",
  "\u0639\u0646\u062F\u064A \u062A\u0632\u0627\u062D\u0645 \u0623\u0648 \u0641\u0631\u0627\u063A\u0627\u062A|My teeth overlap or have gaps",
  "\u0639\u0646\u062F\u064A \u0643\u0633\u0631 \u0623\u0648 \u062D\u0634\u0648 \u0642\u062F\u064A\u0645|I have a chip or old filling",
  "\u0639\u0646\u062F\u064A \u0648\u062C\u0639 \u0641\u064A \u0623\u0633\u0646\u0627\u0646\u064A|I have tooth pain",
  "\u0639\u0627\u064A\u0632 \u0623\u063A\u064A\u0651\u0631 \u0634\u0643\u0644 \u0627\u0628\u062A\u0633\u0627\u0645\u062A\u064A|I want to change my smile"
];
const descriptions = [
  "\u0646\u0642\u0627\u0631\u0646 \u0637\u0631\u0642 \u062A\u0639\u0648\u064A\u0636 \u0627\u0644\u0633\u0646 \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u062D\u0627\u0644\u0629 \u0627\u0644\u0644\u062B\u0629 \u0648\u0627\u0644\u0639\u0638\u0645 \u0648\u0645\u0643\u0627\u0646 \u0627\u0644\u0641\u0631\u0627\u063A.|Explore ways to replace a tooth based on your gums, bone and the position of the gap.",
  "\u0646\u0631\u0627\u062C\u0639 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0648\u0627\u0644\u0639\u0636\u0629\u060C \u0648\u0646\u0642\u0627\u0631\u0646 \u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0634\u0641\u0627\u0641 \u0648\u0627\u0644\u062B\u0627\u0628\u062A.|Review your bite and alignment, and compare clear aligners with fixed braces.",
  "\u0646\u0641\u062D\u0635 \u0645\u0643\u0627\u0646 \u0627\u0644\u062A\u0644\u0641 \u0648\u0646\u0648\u0636\u062D \u0625\u0645\u062A\u0649 \u064A\u0646\u0641\u0639 \u0625\u0635\u0644\u0627\u062D \u0627\u0644\u062D\u0634\u0648 \u0623\u0648 \u0627\u0633\u062A\u0628\u062F\u0627\u0644\u0647.|Find out what can be repaired and when a replacement might be needed.",
  "\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0632\u064A\u0627\u0631\u0629 \u0647\u062A\u0643\u0648\u0646 \u0639\u0646 \u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0648\u062C\u0639 \u0648\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u0632\u0648\u0651\u062F\u0647\u060C \u062B\u0645 \u0641\u062D\u0635 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.|We start with when the pain occurs and what triggers it, followed by a focused examination.",
  "\u0646\u0646\u0627\u0642\u0634 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 \u0648\u0634\u0643\u0644 \u0627\u0644\u062D\u0648\u0627\u0641 \u0648\u0627\u0644\u062A\u0646\u0627\u0633\u0642 \u0645\u0639 \u0627\u0644\u0634\u0641\u0627\u0647 \u0642\u0628\u0644 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0625\u062C\u0631\u0627\u0621.|Discuss shade, edges and proportions before deciding on a cosmetic option."
];
function Services() {
  const [choice, pick] = React.useState(idx < 0 ? 0 : idx);
  const d = data[choice];
  return h(
    "section",
    { id: "services" },
    tag(t("\u062A\u062E\u0635\u0635\u0627\u062A \u0623\u0648\u0631\u064A\u0644\u064A\u0633  /  \u062F\u0644\u064A\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A|AURELIS  /  SERVICE GUIDE")),
    title(t("\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062C\u0627\u0628\u0643 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647\u061F|What brings you here?")),
    div(
      "finder",
      div("choices", ...concerns.map((item, i) => h("button", { key: i, "aria-pressed": i === choice, onClick: () => pick(i) }, el("span", "", t(item)), el("span", "", i === choice ? "\u2212" : "+")))),
      h("article", { key: choice, className: "feature", "aria-live": "polite" }, img(choice ? "s" + (choice - 1) + ".webp" : "upright.webp"), div("caption", el("h3", "", t(d[1])), p(t(descriptions[choice])), a(url(d[0]), t("\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u062E\u062F\u0645\u0629 \u2196|Explore service \u2197"), "btn"), choice === 3 ? a(call, t("\u0627\u062A\u0635\u0644 \u0628\u0627\u0644\u0645\u0631\u0643\u0632|Call us"), "under") : null))
    ),
    div("directory", ...data.map((d2) => a(url(d2[0]), t(d2[1]))))
  );
}
function Steps() {
  const [step, set] = React.useState(0);
  const pics = idx <= 0 ? ["s2.webp", "upright.webp", "s3.webp"] : ["s2.webp", "s" + (idx - 1) + ".webp", "s3.webp"];
  return h(
    "section",
    { id: "steps", className: "split" },
    div(
      "",
      tag(t("\u0631\u062D\u0644\u0629 \u0627\u0644\u0639\u0644\u0627\u062C|THE TREATMENT JOURNEY")),
      title(s[1] + t(" \u0641\u064A \u0663 \u0645\u0631\u0627\u062D\u0644| in three stages")),
      ...[0, 1, 2].map((i) => div("milestone", h("button", { onClick: () => set(i), "aria-expanded": step === i, "aria-controls": "phase" + i }, el("b", "", num(i)), s[11 + i * 2], el("span", "", i === step ? "\u2212" : "+")), h("p", { id: "phase" + i, hidden: step !== i }, s[12 + 2 * i]))),
      book()
    ),
    h("figure", { key: step, className: "processPhoto" }, img(pics[step], s[11 + step * 2]), el("figcaption", "", num(step) + " / 03"))
  );
}
const topics = [
  ["\u0647\u0644 \u0627\u0644\u0632\u0631\u0627\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0646\u064A\u061F|Could implants suit me?", "\u0625\u064A\u0647 \u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u062A\u0639\u0648\u064A\u0636 \u0633\u0646 \u0648\u0627\u062D\u062F \u0648\u062A\u0639\u0648\u064A\u0636 \u0643\u0630\u0627 \u0633\u0646 \u0641\u064A \u062D\u0627\u0644\u062A\u064A\u061F|How would treatment differ for one missing tooth or several in my case?", "\u0647\u0644 \u0647\u062D\u062A\u0627\u062C \u062A\u0631\u0643\u064A\u0628\u0629 \u0645\u0624\u0642\u062A\u0629 \u0644\u062D\u062F \u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u062A\u0627\u062C\u061F|Will I need a temporary tooth before my crown?"],
  ["\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u064A\u0646\u0627\u0633\u0628 \u064A\u0648\u0645\u064A\u061F|What fits my routine?", "\u0643\u0627\u0645 \u0645\u0631\u0629 \u0647\u062D\u062A\u0627\u062C \u0623\u0632\u0648\u0631 \u0627\u0644\u0645\u0631\u0643\u0632 \u0644\u0636\u0628\u0637 \u0627\u0644\u062A\u0642\u0648\u064A\u0645\u061F|How often would I need adjustments?", "\u0625\u064A\u0647 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646\u064A \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u062A\u0642\u0648\u064A\u0645\u061F|What follow-up will I need after alignment?"],
  ["\u0625\u064A\u0647 \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0631\u0645\u064A\u0645\u061F|Which repairs can I consider?", "\u0647\u0644 \u0623\u0642\u062F\u0631 \u0623\u0635\u0644\u0651\u062D \u0627\u0644\u062D\u0634\u0648 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u061F|Can my current filling be repaired?", "\u0625\u0632\u0627\u064A \u0647\u0646\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u062D\u0634\u0648 \u0645\u0646\u0627\u0633\u0628\u061F|How will you check the bite after a filling?"],
  ["\u0623\u0648\u0635\u0641 \u0627\u0644\u0648\u062C\u0639 \u0625\u0632\u0627\u064A\u061F|How can I describe my pain?", "\u0625\u0645\u062A\u0649 \u0628\u062F\u0623 \u0627\u0644\u0648\u062C\u0639\u061F \u0648\u0647\u0644 \u0628\u064A\u0633\u062A\u0645\u0631 \u0628\u0639\u062F \u0627\u0644\u0623\u0643\u0644 \u0623\u0648 \u0627\u0644\u0634\u0631\u0628\u061F|When did it start and does it persist after meals or drinks?", "\u0647\u0644 \u0641\u064A\u0647 \u0639\u0644\u0627\u062C \u0633\u0627\u0628\u0642 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0643\u0627\u0646\u061F|Has this area been treated before?"],
  ["\u0625\u064A\u0647 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0644\u064A \u064A\u0647\u0645\u0646\u064A\u061F|What matters most to me?", "\u0647\u0644 \u0647\u062F\u0641\u064A \u0644\u0648\u0646 \u0645\u062E\u062A\u0644\u0641 \u0648\u0644\u0627 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062D\u0648\u0627\u0641\u061F|Would I prefer a shade change or a different contour?", "\u0625\u0632\u0627\u064A \u0623\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0639\u062F \u0627\u0644\u062A\u062C\u0645\u064A\u0644\u061F|What care will my preferred option need?"]
];
function Visit() {
  const list = topics[Math.max(idx, 0)].map(t);
  const [selected, mark] = React.useState([]);
  const items = [list[1], list[2], t("\u0625\u064A\u0647 \u062A\u0643\u0644\u0641\u0629 \u0643\u0644 \u0645\u0631\u062D\u0644\u0629 \u0648\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0634\u0627\u0645\u0644\u0647\u0627 \u0627\u0644\u0633\u0639\u0631\u061F|What does each stage cost and what is included?")];
  return h(
    "section",
    { id: "visit", className: "split" },
    div("", tag(t("\u0642\u0628\u0644 \u0627\u0644\u0632\u064A\u0627\u0631\u0629  /  \u0642\u0627\u0626\u0645\u0629 \u0634\u062E\u0635\u064A\u0629|VISIT PLANNER")), title(list[0]), p(t("\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u0646\u0627\u0642\u0634\u0647\u0627 \u0645\u0639 \u0627\u0644\u0637\u0628\u064A\u0628. \u062A\u0642\u062F\u0631 \u062A\u0627\u062E\u062F \u0644\u0642\u0637\u0629 \u0644\u0644\u0634\u0627\u0634\u0629 \u0623\u0648 \u062A\u0636\u064A\u0641\u0647\u0627 \u0644\u0637\u0644\u0628 \u0627\u0644\u062D\u062C\u0632.|Choose questions to discuss with your dentist. Take a screenshot or include your selection in the booking request."))),
    div(
      "checklist",
      ...items.map((x, i) => h("label", { key: i }, h("input", { type: "checkbox", value: x, name: "question", form: "visitForm", checked: selected.includes(i), onChange: () => {
        document.dispatchEvent(new Event("questionchange"));
        mark(selected.includes(i) ? selected.filter((n) => n !== i) : [...selected, i]);
      } }), x)),
      a("#book", selected.length ? t("\u0627\u0644\u062D\u062C\u0632 \u0645\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629|Book with selected questions") : t("\u0627\u062D\u062C\u0632 \u0627\u0633\u062A\u0634\u0627\u0631\u0629|Book a consultation"), "under")
    )
  );
}
function normalizePhone(value) {
  return value.replace(/[٠-٩۰-۹]/g, (x) => String(x.charCodeAt(0) & 15)).replace(/[\s()-]/g, "").replace(/^(?:0020|\+20|20)0?/, "0");
}
function Form() {
  const defaultService = route === "doctor" || route === "article" ? pickId("id", 4) : route === "case" ? caseServices[pickId("id", 9)] : Math.max(idx, 0);
  const [doctor, chooseDoctor] = React.useState(defaultService), [done, finish] = React.useState(false);
  const days = [[6, 1, 3], [0, 2], [6, 2, 4], [0, 1, 4], [1, 3, 4]];
  const [err, fail] = React.useState({}), [draft, review] = React.useState("");
  React.useEffect(() => {
    const clear = () => review("");
    document.addEventListener("questionchange", clear);
    return () => document.removeEventListener("questionchange", clear);
  }, []);
  const today = () => (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE", { timeZone: "Africa/Cairo" });
  function prepare(e) {
    e.preventDefault();
    const f = new FormData(e.target), errors = {}, name = f.get("name").trim(), phone = normalizePhone(f.get("mobile")), date = f.get("date");
    if (name.length < 2) errors.name = t("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0628\u062D\u0631\u0641\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.|Enter at least two characters.");
    if (!/^01[0125]\d{8}$/.test(phone)) errors.mobile = t("\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0645\u0648\u0628\u0627\u064A\u0644 \u0645\u0635\u0631\u064A \u0645\u0646 \u0661\u0661 \u0631\u0642\u0645 \u064A\u0628\u062F\u0623 \u0628\u0640 01.|Enter an Egyptian mobile number with 11 digits starting with 01.");
    if (date && date < today()) errors.date = t("\u0627\u062E\u062A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u064A\u0648\u0645 \u0623\u0648 \u064A\u0648\u0645 \u0628\u0639\u062F\u0647.|Choose today or a future date.");
    if (date && !errors.date && !days[doctor].includes((/* @__PURE__ */ new Date(date + "T12:00:00Z")).getUTCDay())) errors.date = t("\u0627\u062E\u062A\u0627\u0631 \u064A\u0648\u0645 \u0645\u0646 \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0623\u0639\u0644\u0627\u0647.|Choose one of the clinic days above.");
    fail(errors);
    if (Object.keys(errors).length) {
      e.target.elements[Object.keys(errors)[0]].focus();
      return;
    }
    const questions = f.getAll("question");
    review([t("\u0623\u0647\u0644\u064B\u0627 \u0623\u0648\u0631\u064A\u0644\u064A\u0633\u060C \u062D\u0627\u0628\u0628 \u0623\u062D\u062C\u0632 \u0627\u0633\u062A\u0634\u0627\u0631\u0629.|Hello Aurelis, I would like to request a consultation."), name, phone, f.get("service"), t(profiles[doctor][0]), f.get("time"), date || t("\u0623\u0642\u0631\u0628 \u0645\u0648\u0639\u062F \u0645\u062A\u0627\u062D|First available appointment"), ...questions].join("\n"));
  }
  const input = (name, label, props) => h("label", null, t(label), h("input", { name, ...props, "aria-invalid": !!err[name], "aria-describedby": err[name] ? "err" + name : void 0 }), err[name] ? h("span", { id: "err" + name, role: "alert" }, err[name]) : null);
  return h(
    "section",
    { id: "book", className: "split" },
    div(
      "",
      tag(t("\u0627\u0644\u0642\u0627\u0647\u0631\u0629  /  \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|CAIRO  /  FIFTH SETTLEMENT")),
      title(t("\u062D\u062F\u0651\u062F \u0623\u0648\u0644 \u0632\u064A\u0627\u0631\u0629|Plan your first visit")),
      p(t("\u0627\u0639\u0631\u0636 \u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u062C\u0632 \u0628\u0628\u064A\u0627\u0646\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629. \u0644\u0646 \u064A\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0623\u064A \u0631\u0633\u0627\u0644\u0629 \u0623\u0648 \u062D\u062C\u0632 \u0645\u0648\u0639\u062F \u062D\u0642\u064A\u0642\u064A.|Try the booking flow with sample details. No message will be sent and no real appointment will be made.")),
      a(call, "01097000192", "phone"),
      p(t("\u0627\u0644\u0633\u0628\u062A \u0644\u0644\u062E\u0645\u064A\u0633 \u0645\u0646 \u0661\u0660 \u0635\u0628\u0627\u062D\u064B\u0627 \u0625\u0644\u0649 \u0669 \u0645\u0633\u0627\u0621\u064B \xB7 \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633.|Saturday to Thursday, 10 am to 9 pm \xB7 New Cairo."))
    ),
    div(
      "paper",
      h(
        "form",
        { id: "visitForm", onSubmit: prepare, noValidate: true, hidden: !!draft, onInput: () => fail({}) },
        input("name", "\u0627\u0644\u0627\u0633\u0645|Name", { autoComplete: "name", maxLength: 75, required: true }),
        input("mobile", "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644|Mobile number", { type: "tel", autoComplete: "tel", placeholder: "01XXXXXXXXX", dir: "ltr", required: true }),
        h("label", null, t("\u0627\u0644\u062E\u062F\u0645\u0629|Service"), h("select", { name: "service", value: t(data[doctor][1]), onChange: (e) => chooseDoctor(e.target.selectedIndex) }, ...data.map((d) => h("option", { key: d[0] }, t(d[1]))))),
        div("chosenDoctor", img(staffPic(doctor)), div("", el("strong", "", t(profiles[doctor][0])), tag(t(profiles[doctor][3])))),
        h("label", null, t("\u0641\u062A\u0631\u0629 \u0627\u0644\u0632\u064A\u0627\u0631\u0629|Time preference"), h("select", { name: "time" }, ...["\u0635\u0628\u0627\u062D\u064B\u0627|Morning", "\u0628\u0639\u062F \u0627\u0644\u0638\u0647\u0631|Afternoon", "\u0645\u0633\u0627\u0621\u064B|Evening"].map((x) => h("option", { key: x }, t(x))))),
        input("date", "\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u0641\u0636\u0651\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)|Preferred date (optional)", { type: "date", min: today() }),
        el("button", "btn", t("\u0645\u0631\u0627\u062C\u0639\u0629 \u0637\u0644\u0628 \u0627\u0644\u062D\u062C\u0632|Review request"))
      ),
      done ? div("receipt", tag(t("\u0645\u062D\u0627\u0643\u0627\u0629 \u0646\u0627\u062C\u062D\u0629|DEMO COMPLETE")), title(t("\u062A\u0645\u062A \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062D\u062C\u0632|Booking preview complete")), p(t("\u0644\u0645 \u064A\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0623\u0648 \u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0639\u062F \u062D\u0642\u064A\u0642\u064A.|No data was sent and no appointment was created.")), h("button", { className: "btn", onClick: () => {
        finish(false);
        review("");
        document.getElementById("visitForm").reset();
        chooseDoctor(defaultService);
      } }, t("\u062A\u062C\u0631\u0628\u0629 \u062C\u062F\u064A\u062F\u0629|Start again"))) : draft ? h("div", { className: "review", role: "status" }, el("h3", "", t("\u0631\u0627\u062C\u0639 \u0631\u0633\u0627\u0644\u062A\u0643|Review your message")), el("p", "draft", draft), h("button", { className: "btn", onClick: () => finish(true) }, t("\u062A\u0623\u0643\u064A\u062F \u062A\u062C\u0631\u064A\u0628\u064A|Confirm demo")), h("button", { className: "under", onClick: () => review("") }, t("\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A|Edit details"))) : null
    )
  );
}
const guide = guides[Math.max(idx, 0)];
function Why() {
  return h("section", { id: "why", className: "split explanation" }, div("", tag(t("\u0633\u0628\u0628 \u0627\u0644\u0632\u064A\u0627\u0631\u0629|YOUR REASON FOR VISITING")), title(t(guide[0])), p(t(guide[1])), a("#options", t("\u0642\u0627\u0631\u0646 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u2193|Compare options \u2193"), "under")), img(idx === 3 ? "s2.webp" : idx === 1 ? "s0.webp" : idx === 2 ? "s1.webp" : "s3.webp", s[1]));
}
function Options() {
  return h(
    "section",
    { id: "options" },
    tag(s[1]),
    title(t(guide[2])),
    div("optionsList", ...guide[3].map(([label, copy], i) => h("article", { key: i }, el("b", "", num(i)), el("h3", "", t(label)), p(t(copy))))),
    p(t("\u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u062F\u064A \u0644\u0644\u062A\u0648\u0639\u064A\u0629. \u0627\u0633\u0623\u0644 \u0627\u0644\u0645\u0631\u0643\u0632 \u0639\u0646 \u0627\u0644\u0645\u062A\u0627\u062D\u060C \u0648\u0627\u0644\u0637\u0628\u064A\u0628 \u0639\u0646 \u0627\u0644\u0623\u0646\u0633\u0628 \u0628\u0639\u062F \u0627\u0644\u0641\u062D\u0635.|These options are for information. Confirm availability with the centre and suitability with your dentist."))
  );
}
function Impact() {
  const n = guide[8];
  return h(
    "section",
    { id: "impact", className: n < 0 ? "urgent" : "split" },
    div("", tag(t(n < 0 ? "\u062A\u0646\u0628\u064A\u0647 \u0645\u0647\u0645|Important" : "\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629|WHAT MAY CHANGE")), title(t(guide[4])), p(t(guide[5])), n < 0 ? null : a("#gallery", t("\u0627\u0633\u062A\u0639\u0631\u0636 \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0627\u062A \u2193|Explore the gallery \u2193"), "under")),
    n < 0 ? null : div("sample", img("case" + n + "-1.webp", t(cases[n])), tag(t("\u0645\u062D\u0627\u0643\u0627\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A|AI illustration")))
  );
}
function Follow() {
  return h("section", { id: "follow", className: "split" }, div("", tag(t("\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629|AFTERCARE")), title(t(guide[6]))), div("", p(t(guide[7])), a(call, t("\u0627\u062A\u0635\u0644 \u0628\u0627\u0644\u0645\u0631\u0643\u0632  01097000192|Call  01097000192"), "under")));
}
const requested = location.pathname.split("/").pop().split(".")[0] || "index";
const params = new URLSearchParams(location.search);
const pickId = (key, max) => Math.max(0, Math.min(max, Math.trunc(Number(params.get(key)) || 0)));
const detailsUrl = (page, key, id) => url(page) + (en ? "&" : "?") + key + "=" + id;
const caseServices = [0, 1, 2, 4, 1, 0, 1, 4, 4, 4];
const entries = {
  about: "\u0639\u0646 \u0623\u0648\u0631\u064A\u0644\u064A\u0633|About Aurelis",
  doctors: "\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0637\u0628\u064A|Our doctors",
  doctor: "\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0637\u0628\u064A|Specialist profile",
  gallery: "\u0645\u0639\u0631\u0636 \u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645\u0627\u062A|Smile gallery",
  case: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u062B\u0627\u0644|Smile study",
  technology: "\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0639\u0644\u0627\u062C|Treatment technology",
  clinic: "\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u0631\u0643\u0632|Inside Aurelis",
  blog: "\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0631\u064A\u0636|Patient library",
  article: "\u0645\u0642\u0627\u0644 \u0637\u0628\u064A|Patient guide",
  contact: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627|Contact",
  booking: "\u0637\u0644\u0628 \u0645\u0648\u0639\u062F|Appointment request",
  privacy: "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629|Privacy",
  terms: "\u0634\u0631\u0648\u0637 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645|Terms",
  medical: "\u062A\u0646\u0628\u064A\u0647 \u0637\u0628\u064A|Medical disclaimer",
  "404": "\u0627\u0644\u0635\u0641\u062D\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629|Page not found"
};
const route = Object.hasOwn(entries, requested) || requested === "index" || data.some((d) => d[0] === requested) ? requested : "404";
const blocks = (id, eyebrow, name, ...body) => h("section", { id }, tag(t(eyebrow)), title(t(name)), ...body);
const linkPage = (key) => a(url(key), t(entries[key]), "under");
function Anatomy() {
  const [part, change] = React.useState(0);
  const pieces = [
    ["\u0627\u0644\u062A\u0627\u062C|Crown", "\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0638\u0627\u0647\u0631 \u0645\u0646 \u0627\u0644\u0633\u0646. \u0628\u0646\u062E\u062A\u0627\u0631 \u0644\u0648\u0646\u0647 \u0648\u0637\u0648\u0644\u0647 \u0648\u0634\u0643\u0644 \u0633\u0637\u062D\u0647 \u0639\u0634\u0627\u0646 \u064A\u0646\u0633\u062C\u0645 \u0645\u0639 \u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645\u0629 \u0648\u0627\u0644\u0639\u0636\u0629.|The visible tooth. Its shade, length and contours are planned around your smile and bite."],
    ["\u0627\u0644\u062F\u0639\u0627\u0645\u0629|Abutment", "\u0627\u0644\u0648\u0635\u0644\u0629 \u0628\u064A\u0646 \u0627\u0644\u062A\u0627\u062C \u0648\u062C\u0633\u0645 \u0627\u0644\u0632\u0631\u0639\u0629. \u062A\u0635\u0645\u064A\u0645\u0647\u0627 \u064A\u0631\u0627\u0639\u064A \u0645\u0643\u0627\u0646 \u062E\u0631\u0648\u062C \u0627\u0644\u062A\u0627\u062C \u0645\u0646 \u0627\u0644\u0644\u062B\u0629.|The connector between crown and implant. Its shape helps define how the crown emerges from the gum."],
    ["\u062C\u0633\u0645 \u0627\u0644\u0632\u0631\u0639\u0629|Implant body", "\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0645\u062B\u0628\u0651\u062A \u062F\u0627\u062E\u0644 \u0639\u0638\u0645 \u0627\u0644\u0641\u0643. \u0645\u0643\u0627\u0646\u0647 \u0628\u064A\u062A\u062D\u062F\u062F \u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0639\u0638\u0645 \u0648\u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0627\u0644\u0645\u062C\u0627\u0648\u0631\u0629.|The part placed in the jaw. Its position is planned in relation to bone and neighbouring teeth."]
  ];
  return h(
    "section",
    { id: "anatomy", className: "split" },
    div("specimen", img("tooth.webp", s[1]), ...pieces.map(([x], i) => h("button", { key: i, style: { top: [23, 44, 72][i] + "%" }, "aria-label": t(x), "aria-pressed": part === i, onClick: () => change(i) }, num(i)))),
    div("", tag(t("\u062F\u0644\u064A\u0644 \u062A\u0641\u0627\u0639\u0644\u064A|INTERACTIVE GUIDE")), title(t("\u0627\u0644\u0633\u0646\u0651 \u0645\u0646 \u062C\u0648\u0651\u0647|Inside an implant")), div("tabs", ...pieces.map(([x], i) => h("button", { key: i, "aria-pressed": part === i, onClick: () => change(i) }, t(x)))), h("p", { "aria-live": "polite" }, t(pieces[part][1])), a(url("implants"), t("\u062F\u0644\u064A\u0644 \u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u2197|Implant guide \u2197"), "under"))
  );
}
function Slider({ id }) {
  const [split, adjust] = React.useState(48);
  return div("wipe", img("case" + id + "-1.webp", t("\u0628\u0639\u062F|After")), h("div", { className: "over", style: { clipPath: "inset(0 " + (100 - split) + "% 0 0)" } }, img("case" + id + "-0.webp", t("\u0642\u0628\u0644|Before"))), h("span", { style: { left: split + "%" } }, "\u2194"), h("input", { type: "range", min: 0, max: 100, value: split, "aria-label": t("\u0646\u0633\u0628\u0629 \u0638\u0647\u0648\u0631 \u0635\u0648\u0631\u0629 \u0642\u0628\u0644|Before image percentage"), onChange: (e) => adjust(+e.target.value) }));
}
function Trust() {
  return h("section", { id: "shortcuts" }, ...[[url("doctors"), "\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0637\u0628\u064A|Clinical team"], ["#anatomy", "\u0645\u0643\u0648\u0651\u0646\u0627\u062A \u0627\u0644\u0632\u0631\u0639\u0629|Implant guide"], ["#cost", "\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0639\u0644\u0627\u062C|Treatment costs"], [url("clinic"), "\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|New Cairo"]].map(([href, x]) => a(href, t(x) + " \u2197")));
}
function Stories() {
  return blocks("stories", "\u062F\u0631\u0627\u0633\u0627\u062A \u062A\u0648\u0636\u064A\u062D\u064A\u0629|ILLUSTRATED EXAMPLES", "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u063A\u064A\u0651\u0631\u061F|What changed?", p(t("\u0627\u0644\u0623\u0645\u062B\u0644\u0629 \u0645\u0648\u0644\u0651\u062F\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0648\u0644\u0627 \u062A\u0639\u0631\u0636 \u0646\u062A\u0627\u0626\u062C \u0645\u0631\u0636\u0649 \u062D\u0642\u064A\u0642\u064A\u064A\u0646.|AI illustrations, not actual patient outcomes.")), div("cards", ...[0, 1, 3].map((i) => a(detailsUrl("case", "id", i), div("", img("case" + i + "-1.webp"), el("h3", "", t(cases[i]) + " \u2197"))))));
}
function Safety() {
  return blocks("safety", "\u0642\u0628\u0644 \u0623\u064A \u0625\u062C\u0631\u0627\u0621|BEFORE TREATMENT", "\u0623\u0633\u0626\u0644\u0629 \u0639\u0646 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0639\u0642\u064A\u0645|Ask about safety", div("cards", ...[
    ["\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0635\u062D\u064A|Health history", "\u062D\u0636\u0651\u0631 \u0623\u0633\u0645\u0627\u0621 \u0623\u062F\u0648\u064A\u062A\u0643 \u0648\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0627\u062A \u0648\u0623\u064A \u062A\u0642\u0627\u0631\u064A\u0631 \u062D\u062F\u064A\u062B\u0629 \u0644\u0645\u0646\u0627\u0642\u0634\u062A\u0647\u0627 \u0645\u0639 \u0627\u0644\u0637\u0628\u064A\u0628 \u0641\u064A \u0627\u0644\u0639\u064A\u0627\u062F\u0629.|Bring medication names, allergies and recent reports for a private discussion with your clinician."],
    ["\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0623\u062F\u0648\u0627\u062A|Instrument preparation", "\u0627\u0633\u0623\u0644 \u0639\u0646 \u062A\u0639\u0642\u064A\u0645 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0628\u064A\u0646 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0648\u0625\u0632\u0627\u064A \u0628\u064A\u062A\u0623\u0643\u062F \u0627\u0644\u0641\u0631\u064A\u0642 \u0645\u0646 \u0633\u0644\u0627\u0645\u0629 \u0627\u0644\u0639\u0628\u0648\u0627\u062A.|Ask how instruments are sterilised between visits and how packs are checked."],
    ["\u0628\u0639\u062F \u0627\u0644\u0625\u062C\u0631\u0627\u0621|After your visit", "\u0627\u0637\u0644\u0628 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0645\u0643\u062A\u0648\u0628\u0629 \u0648\u0648\u0633\u064A\u0644\u0629 \u062A\u0648\u0627\u0635\u0644 \u0644\u0648 \u0638\u0647\u0631\u062A \u0623\u0639\u0631\u0627\u0636 \u0645\u062D\u062A\u0627\u062C\u0629 \u0645\u0631\u0627\u062C\u0639\u0629.|Ask for written instructions and a contact for concerns after treatment."]
  ].map(([x, y]) => el("article", "", el("h3", "", t(x)), p(t(y))))));
}
function Costs() {
  const [selected, select] = React.useState(Math.max(idx, 0));
  const rows = [
    "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0633\u0639\u0631 \u0627\u0644\u0623\u0634\u0639\u0629 \u0648\u0627\u0644\u0632\u0631\u0639\u0629 \u0648\u0627\u0644\u062F\u0639\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0627\u062C\u060C \u0648\u0647\u0644 \u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u062A\u0634\u0645\u0644 \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u0629 \u0627\u0644\u0645\u0624\u0642\u062A\u0629 \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629.|Ask about imaging, implant body, abutment, crown, temporary teeth and follow-up.",
    "\u0642\u0627\u0631\u0646 \u0633\u0639\u0631 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0636\u0628\u0637 \u0648\u0627\u0644\u0645\u062B\u0628\u0651\u062A \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u0639\u0644\u0627\u062C.|Compare appliance costs, adjustments and retainers.",
    "\u0639\u062F\u062F \u0623\u0633\u0637\u062D \u0627\u0644\u0633\u0646 \u0648\u062D\u062C\u0645 \u0627\u0644\u062A\u0631\u0645\u064A\u0645 \u0648\u0627\u0644\u062E\u0627\u0645\u0629 \u0639\u0648\u0627\u0645\u0644 \u0628\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u062A\u0643\u0644\u0641\u0629.|Ask about surfaces involved, material and restoration size.",
    "\u0627\u0641\u0635\u0644 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0643\u0634\u0641 \u0648\u0627\u0644\u0623\u0634\u0639\u0629 \u0639\u0646 \u0627\u0644\u0625\u062C\u0631\u0627\u0621 \u0627\u0644\u0644\u064A \u0647\u064A\u062A\u062D\u062F\u062F \u0628\u0639\u062F \u0627\u0644\u062A\u0634\u062E\u064A\u0635.|Ask separately about consultation, imaging and treatment after diagnosis.",
    "\u0627\u0637\u0644\u0628 \u062A\u0643\u0644\u0641\u0629 \u0643\u0644 \u0633\u0646 \u0648\u0627\u0644\u0628\u062F\u0627\u0626\u0644 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0648\u0623\u064A \u0635\u064A\u0627\u0646\u0629 \u0645\u062A\u0648\u0642\u0639\u0629.|Request a per-tooth estimate, alternatives and future maintenance."
  ];
  return h("section", { id: "cost", className: "split" }, div("", tag(t("\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0648\u0627\u0644\u062F\u0641\u0639|COSTS & PAYMENT")), title(t("\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062F\u0627\u062E\u0644 \u0641\u064A \u0627\u0644\u0633\u0639\u0631\u061F|What does the quote include?")), p(t("\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0628\u0639\u062F \u0627\u0644\u0641\u062D\u0635. \u0643\u0644 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0647\u0646\u0627 \u0623\u0645\u062B\u0644\u0629 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u0641\u0642\u0637.|Your estimate follows an examination. Prices here are fictional examples only."))), div("paper", h("select", { "aria-label": t("\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u062F\u0645\u0629|Choose service"), value: selected, onChange: (e) => select(+e.target.value) }, ...data.map((d, k) => h("option", { value: k, key: k }, t(d[1])))), h(Estimate, { selected }), p(t(rows[selected])), a(call, "01097000192", "phone")));
}
function Library() {
  return blocks("library", "\u0627\u0642\u0631\u0623 \u0642\u0628\u0644 \u0627\u0644\u0632\u064A\u0627\u0631\u0629|PATIENT LIBRARY", "\u0623\u0633\u0626\u0644\u0629 \u062A\u0633\u062A\u062D\u0642 \u0648\u0642\u062A\u0643|Questions worth asking", div("cards", ...guides.map((g, i) => a(detailsUrl("article", "id", i), el("article", "", tag(t(data[i][1])), el("h3", "", t(g[0]) + " \u2197"))))));
}
function Clinic() {
  return h("section", { id: "clinic", className: "split" }, div("", tag(t("\u0627\u0644\u0642\u0627\u0647\u0631\u0629  /  \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|CAIRO  /  FIFTH SETTLEMENT")), title(t("\u0642\u0628\u0644 \u0645\u0627 \u062A\u062A\u062D\u0631\u0643|Before you travel")), p(t("\u0627\u0644\u0645\u062F\u062E\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0645\u0646 \u0627\u0644\u0633\u0627\u062D\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629. \u0627\u0644\u0645\u0635\u0639\u062F \u0628\u062C\u0648\u0627\u0631 \u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644\u060C \u0648\u0645\u0648\u0627\u0642\u0641 \u0627\u0644\u0632\u0648\u0627\u0631 \u0641\u064A \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0623\u0648\u0644 \u062A\u062D\u062A \u0627\u0644\u0623\u0631\u0636.|Enter through the courtyard. The lift is next to reception, with visitor parking on level B1.")), a(call, "01097000192", "phone")), div("", el("h3", "", t("\u062D\u0636\u0651\u0631 \u0645\u0639\u0627\u0643|Bring along")), p(t("\u0623\u0634\u0639\u0629 \u0633\u0627\u0628\u0642\u0629 \u0625\u0646 \u0648\u064F\u062C\u062F\u062A\u060C \u0648\u0642\u0627\u0626\u0645\u0629 \u0628\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u062E\u0631\u062C \u0628\u0625\u062C\u0627\u0628\u0629 \u0639\u0646\u0647\u0627.|Any previous imaging and a list of questions you want answered.")), h(Published, { field: "address" }), h(Published, { field: "hours" }), h(Published, { field: "map", link: true }), book()));
}
function Technology() {
  return blocks("planning", "\u0645\u0646 \u0627\u0644\u0641\u062D\u0635 \u0625\u0644\u0649 \u0627\u0644\u062E\u0637\u0629|EXAMINATION & PLANNING", "\u0625\u0632\u0627\u064A \u0646\u0641\u0647\u0645 \u062E\u0637\u0629 \u0627\u0644\u0639\u0644\u0627\u062C\u061F|Understanding a treatment plan", p(t("\u0627\u0637\u0644\u0628 \u0645\u0646 \u0627\u0644\u0637\u0628\u064A\u0628 \u064A\u0634\u0631\u062D \u0644\u0643 \u0639\u0644\u0649 \u0627\u0644\u0623\u0634\u0639\u0629 \u0623\u0648 \u0627\u0644\u0635\u0648\u0631 \u0645\u0643\u0627\u0646 \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0648\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0647\u064A\u062A\u063A\u064A\u0651\u0631 \u0645\u0639 \u0643\u0644 \u0628\u062F\u064A\u0644. \u0646\u0648\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u064A\u062A\u062D\u062F\u062F \u062D\u0633\u0628 \u0627\u0644\u0641\u062D\u0635.|Ask your dentist to point out the area of concern on images and explain how each option changes the plan. Imaging depends on the examination.")), h(Published, { field: "technology" }), linkPage("technology"));
}
function Footer() {
  return el("footer", "", div("", a(url("index"), "A U R E L I S"), tag(t(demoLabel)), p(t("\u0645\u0631\u0643\u0632 \u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0623\u0633\u0646\u0627\u0646  \xB7  \u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|Dental Implant Center \xB7 New Cairo")), a(call, "01097000192")), div("", ...data.map((d) => a(url(d[0]), t(d[1])))), div("", ...["about", "doctors", "gallery", "technology", "clinic", "blog"].map(linkPage)), div("", ...["booking", "contact", "privacy", "terms", "medical"].map(linkPage), a("#", t("\u0644\u0644\u0623\u0639\u0644\u0649 \u2191|Top \u2191"))));
}
const profiles = [["\u062F. \u0633\u0644\u064A\u0645 \u0645\u0631\u0627\u062F|Dr Salim Mourad", "\u0627\u0633\u062A\u0634\u0627\u0631\u064A \u0632\u0631\u0627\u0639\u0629 \u0648\u062A\u0631\u0643\u064A\u0628\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Implant & restorative consultant", "\u0661\u0668 \u0633\u0646\u0629 \u062E\u0628\u0631\u0629 \xB7 \u062F\u0643\u062A\u0648\u0631\u0627\u0647 \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629|18 years \xB7 Doctorate in fixed prosthodontics", "\u0627\u0644\u0633\u0628\u062A \u0648\u0627\u0644\u0625\u062B\u0646\u064A\u0646 \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621|Saturday, Monday & Wednesday", "\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0632\u0631\u0639\u0629 \u0645\u0646 \u0645\u0643\u0627\u0646 \u0627\u0644\u062A\u0627\u062C \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u060C \u0645\u0639 \u0627\u0647\u062A\u0645\u0627\u0645 \u062E\u0627\u0635 \u0628\u062A\u0646\u0627\u0633\u0642 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0627\u0644\u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u062F\u0639\u0645 \u0627\u0644\u0645\u0636\u063A.|Plans implant position around the final crown, with a focus on front-tooth aesthetics and chewing support."], ["\u062F. \u0644\u064A\u0644\u0649 \u0646\u0627\u062F\u0631|Dr Laila Nader", "\u0623\u062E\u0635\u0627\u0626\u064A\u0629 \u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Orthodontist", "\u0661\u0662 \u0633\u0646\u0629 \u062E\u0628\u0631\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|12 years \xB7 MSc Orthodontics", "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621|Sunday & Tuesday", "\u062A\u0639\u0645\u0644 \u0645\u0639 \u0627\u0644\u0628\u0627\u0644\u063A\u064A\u0646 \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0648\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0639\u0636\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u062B\u0627\u0628\u062A \u0648\u0627\u0644\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0641\u0627\u0641\u0629.|Works with adults on alignment and bite using fixed braces and clear aligners."], ["\u062F. \u064A\u0627\u0633\u064A\u0646 \u0631\u0627\u0645\u064A|Dr Yassin Ramy", "\u0623\u062E\u0635\u0627\u0626\u064A \u0627\u0644\u0639\u0644\u0627\u062C \u0627\u0644\u062A\u062D\u0641\u0638\u064A|Restorative dentist", "\u0669 \u0633\u0646\u0648\u0627\u062A \u062E\u0628\u0631\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0627\u0644\u0639\u0644\u0627\u062C \u0627\u0644\u062A\u062D\u0641\u0638\u064A|9 years \xB7 MSc Restorative Dentistry", "\u0627\u0644\u0633\u0628\u062A \u0648\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621 \u0648\u0627\u0644\u062E\u0645\u064A\u0633|Saturday, Tuesday & Thursday", "\u064A\u0631\u0643\u0651\u0632 \u0639\u0644\u0649 \u062A\u0631\u0645\u064A\u0645 \u0627\u0644\u062D\u0648\u0627\u0641 \u0627\u0644\u0645\u0643\u0633\u0648\u0631\u0629 \u0648\u0627\u062E\u062A\u064A\u0627\u0631 \u0644\u0648\u0646 \u0627\u0644\u062D\u0634\u0648 \u0628\u0645\u0627 \u064A\u0646\u0627\u0633\u0628 \u0634\u0641\u0627\u0641\u064A\u0629 \u0627\u0644\u0633\u0646 \u0627\u0644\u0637\u0628\u064A\u0639\u064A\u0629.|Focuses on chipped edges and matching restoration colour to natural translucency."], ["\u062F. \u0647\u0627\u0644\u0629 \u0639\u0627\u062F\u0644|Dr Hala Adel", "\u0627\u0633\u062A\u0634\u0627\u0631\u064A\u0629 \u0639\u0644\u0627\u062C \u0627\u0644\u062C\u0630\u0648\u0631|Endodontic consultant", "\u0661\u0665 \u0633\u0646\u0629 \u062E\u0628\u0631\u0629 \xB7 \u062F\u0643\u062A\u0648\u0631\u0627\u0647 \u0639\u0644\u0627\u062C \u0627\u0644\u062C\u0630\u0648\u0631|15 years \xB7 Doctorate in Endodontics", "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u0625\u062B\u0646\u064A\u0646 \u0648\u0627\u0644\u062E\u0645\u064A\u0633|Sunday, Monday & Thursday", "\u062A\u0628\u062F\u0623 \u0628\u062A\u062D\u062F\u064A\u062F \u0645\u0635\u062F\u0631 \u0627\u0644\u0623\u0644\u0645\u060C \u062B\u0645 \u062A\u0634\u0631\u062D \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u0633\u0646 \u0648\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0639\u0644\u0627\u062C \u0648\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629.|Identifies the source of pain and explains tooth preservation, treatment and follow-up."], ["\u062F. \u0646\u0648\u0631 \u0639\u0632\u0645\u064A|Dr Nour Azmy", "\u0623\u062E\u0635\u0627\u0626\u064A\u0629 \u062A\u062C\u0645\u064A\u0644 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Cosmetic dentist", "\u0661\u0660 \u0633\u0646\u0648\u0627\u062A \u062E\u0628\u0631\u0629 \xB7 \u0645\u0627\u062C\u0633\u062A\u064A\u0631 \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629|10 years \xB7 MSc Fixed Prosthodontics", "\u0627\u0644\u0625\u062B\u0646\u064A\u0646 \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621 \u0648\u0627\u0644\u062E\u0645\u064A\u0633|Monday, Wednesday & Thursday", "\u062A\u0647\u062A\u0645 \u0628\u062A\u0646\u0627\u0633\u0642 \u0627\u0644\u062D\u0648\u0627\u0641 \u0648\u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646 \u0645\u0639 \u062D\u0631\u0643\u0629 \u0627\u0644\u0634\u0641\u0627\u0647 \u0641\u064A \u0627\u0644\u0643\u0644\u0627\u0645 \u0648\u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645\u0629.|Considers tooth contours and shade alongside lip movement when speaking and smiling."]];
const staffPic = (i) => "proto" + i + ".webp";
const demoLabel = "\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \xB7 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0635\u0648\u0631 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629|Concept site \xB7 Fictional profiles and imagery";
const rooms = [
  ["\u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644|Reception", "\u0639\u0646\u062F \u0648\u0635\u0648\u0644\u0643\u060C \u064A\u0631\u0627\u062C\u0639 \u0645\u0646\u0633\u0651\u0642 \u0627\u0644\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u0639\u062F \u0648\u0627\u0644\u062A\u062E\u0635\u0635 \u0645\u0639\u0643.|Your visit coordinator checks the appointment and specialty with you."],
  ["\u063A\u0631\u0641\u0629 \u0627\u0644\u0639\u0644\u0627\u062C|Treatment suite", "\u0645\u0633\u0627\u062D\u0629 \u062E\u0627\u0635\u0629 \u0644\u0644\u0641\u062D\u0635 \u0648\u0645\u0646\u0627\u0642\u0634\u0629 \u0627\u0644\u062E\u0637\u0629 \u0645\u0639 \u0627\u0644\u0637\u0628\u064A\u0628.|A private space for examination and discussing your plan."],
  ["\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0639\u0642\u064A\u0645|Sterilisation area", "\u0645\u0633\u0627\u062D\u0629 \u0645\u062E\u0635\u0635\u0629 \u0644\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0648\u062A\u063A\u0644\u064A\u0641\u0647\u0627 \u0628\u064A\u0646 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A.|A dedicated space for instrument preparation and packaging between visits."],
  ["\u0627\u0633\u062A\u0631\u0627\u062D\u0629 \u0627\u0644\u0632\u0648\u0627\u0631|Guest lounge", "\u0627\u0633\u062A\u0631\u0627\u062D\u0629 \u0647\u0627\u062F\u0626\u0629 \u0644\u0643 \u0648\u0644\u0645\u0646 \u064A\u0631\u0627\u0641\u0642\u0643 \u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u0639\u062F.|A quiet area for you and your companion before the visit."]
];
const experiences = [
  ["\u0646\u062F\u0649 \u0645. \xB7 \u0663\u0668 \u0633\u0646\u0629|Nada M. \xB7 38", "\u0643\u0646\u062A \u0641\u0627\u0643\u0631\u0629 \u0625\u0646 \u0627\u0644\u062D\u0644 \u0627\u0644\u0648\u062D\u064A\u062F \u0644\u0641\u0631\u0627\u063A \u0627\u0644\u0633\u0646 \u0647\u0648 \u0627\u0644\u0632\u0631\u0627\u0639\u0629. \u0623\u0643\u062A\u0631 \u062D\u0627\u062C\u0629 \u0631\u064A\u0651\u062D\u062A\u0646\u064A \u0625\u0646 \u0627\u0644\u062F\u0643\u062A\u0648\u0631 \u0634\u0631\u062D \u0644\u064A \u0627\u0644\u0628\u062F\u0627\u0626\u0644 \u0648\u0627\u062D\u062F\u0629 \u0648\u0627\u062D\u062F\u0629 \u0642\u0628\u0644 \u0645\u0627 \u0623\u062E\u062A\u0627\u0631.|I thought an implant was my only option. What helped most was hearing the alternatives one by one before deciding.", 0],
  ["\u0639\u0645\u0631 \u0641. \xB7 \u0664\u0662 \u0633\u0646\u0629|Omar F. \xB7 42", "\u0643\u0646\u062A \u0642\u0644\u0642\u0627\u0646 \u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u064A\u0628\u0627\u0646 \u0641\u064A \u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A \u0627\u0644\u0634\u063A\u0644. \u062C\u0631\u0651\u0628\u0646\u0627 \u0634\u0643\u0644 \u0627\u0644\u0642\u0627\u0644\u0628 \u0648\u0646\u0627\u0642\u0634\u0646\u0627 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0642\u0628\u0644 \u0627\u0644\u0628\u062F\u0627\u064A\u0629.|I worried about braces showing during meetings. We looked at a sample tray and talked through follow-up visits first.", 1],
  ["\u0631\u064A\u0645 \u0633. \xB7 \u0663\u0664 \u0633\u0646\u0629|Reem S. \xB7 34", "\u0643\u0627\u0646 \u064A\u0647\u0645\u0646\u064A \u0623\u0635\u0644\u062D \u0637\u0631\u0641 \u0627\u0644\u0633\u0646 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u064A\u062A\u063A\u064A\u0631 \u0634\u0643\u0644 \u0636\u062D\u0643\u062A\u064A. \u0634\u0648\u0641\u0646\u0627 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 \u0641\u064A \u0636\u0648\u0621 \u0627\u0644\u0646\u0647\u0627\u0631 \u0642\u0628\u0644 \u0645\u0627 \u0646\u0642\u0631\u0631.|I wanted the chipped edge repaired without changing my smile. We checked the shade in daylight before deciding.", 2],
  ["\u0643\u0631\u064A\u0645 \u0639. \xB7 \u0664\u0666 \u0633\u0646\u0629|Karim A. \xB7 46", "\u0648\u0642\u062A \u0627\u0644\u0643\u0634\u0641 \u0639\u0631\u0641\u062A \u0623\u0634\u0631\u062D \u0625\u0645\u062A\u0649 \u0627\u0644\u0648\u062C\u0639 \u0628\u064A\u0632\u064A\u062F. \u062E\u0631\u062C\u062A \u0641\u0627\u0647\u0645 \u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0648\u0625\u0645\u062A\u0649 \u0623\u0631\u062C\u0639 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629.|I could explain when the pain got worse. I left knowing what came next and when to return.", 3],
  ["\u0645\u0631\u064A\u0645 \u0646. \xB7 \u0663\u0666 \u0633\u0646\u0629|Mariam N. \xB7 36", "\u0643\u0646\u062A \u0639\u0627\u064A\u0632\u0629 \u0644\u0648\u0646 \u0637\u0628\u064A\u0639\u064A\u060C \u0648\u0641\u0631\u0642 \u0645\u0639\u0627\u064A\u0627 \u0625\u0646\u0646\u0627 \u0642\u0627\u0631\u0646\u0627 \u062F\u0631\u062C\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u062C\u0646\u0628 \u0623\u0633\u0646\u0627\u0646\u064A.|I wanted a natural look. Comparing shades against my own teeth made the choice easier.", 4]
];
const studies = [
  ["\u0641\u0631\u0627\u063A \u0638\u0627\u0647\u0631 \u0648\u0642\u062A \u0627\u0644\u0643\u0644\u0627\u0645|A visible gap when speaking", "\u062A\u062E\u0637\u064A\u0637 \u062A\u0627\u062C \u0623\u0645\u0627\u0645\u064A \u0645\u062A\u0646\u0627\u0633\u0642 \u0645\u0639 \u0627\u0644\u0633\u0646 \u0627\u0644\u0645\u0642\u0627\u0628\u0644|Matching a front crown to its neighbour", "\u0664 \u0623\u0634\u0647\u0631|4 months"],
  ["\u062A\u062F\u0627\u062E\u0644 \u0641\u064A \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0627\u0644\u0623\u0645\u0627\u0645\u064A\u0629|Overlapping front teeth", "\u062A\u0642\u0648\u064A\u0645 \u062A\u062F\u0631\u064A\u062C\u064A \u0645\u0639 \u0645\u0631\u062D\u0644\u0629 \u062A\u062B\u0628\u064A\u062A|Gradual alignment followed by retention", "\u0661\u0664 \u0634\u0647\u0631\u064B\u0627|14 months"],
  ["\u0643\u0633\u0631 \u0641\u064A \u0637\u0631\u0641 \u0627\u0644\u0633\u0646|A chipped edge", "\u062A\u0631\u0645\u064A\u0645 \u0645\u0648\u0636\u0639\u064A \u0628\u0627\u0644\u0643\u0648\u0645\u0628\u0648\u0632\u064A\u062A|Local composite repair", "\u0632\u064A\u0627\u0631\u0629 \u0648\u0627\u062D\u062F\u0629|1 visit"],
  ["\u062A\u0641\u0627\u0648\u062A \u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0644\u0648\u0646|Uneven shade", "\u062A\u0628\u064A\u064A\u0636 \u062A\u062D\u062A \u0625\u0634\u0631\u0627\u0641 \u0627\u0644\u0637\u0628\u064A\u0628|Clinician-supervised whitening", "\u0632\u064A\u0627\u0631\u062A\u0627\u0646|2 visits"],
  ["\u0641\u0631\u0627\u063A \u0628\u064A\u0646 \u0627\u0644\u0642\u0627\u0637\u0639\u064A\u0646|A central gap", "\u062A\u0642\u0648\u064A\u0645 \u0644\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u062B\u0645 \u0627\u0644\u062A\u062B\u0628\u064A\u062A|Spacing correction and retention", "\u0669 \u0623\u0634\u0647\u0631|9 months"],
  ["\u0636\u0627\u062D\u0643 \u0645\u0641\u0642\u0648\u062F|Missing premolar", "\u062A\u062E\u0637\u064A\u0637 \u0632\u0631\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0639\u0636\u0629 \u0639\u0646\u062F \u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u062A\u0627\u062C|Implant planning and crown bite check", "\u0665 \u0623\u0634\u0647\u0631|5 months"],
  ["\u0627\u0644\u062A\u0641\u0627\u0641 \u0633\u0646 \u0623\u0645\u0627\u0645\u064A|Rotated front tooth", "\u062A\u0635\u062D\u064A\u062D \u0645\u0648\u0636\u0639 \u0627\u0644\u0633\u0646 \u0628\u0627\u0644\u062A\u0642\u0648\u064A\u0645|Orthodontic realignment", "\u0661\u0661 \u0634\u0647\u0631\u064B\u0627|11 months"],
  ["\u062A\u0628\u0627\u064A\u0646 \u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u062D\u0648\u0627\u0641|Uneven edges", "\u062A\u0634\u0643\u064A\u0644 \u0627\u0644\u062D\u0648\u0627\u0641 \u0628\u0627\u0644\u0628\u0648\u0646\u062F\u0646\u062C|Edge bonding", "\u0632\u064A\u0627\u0631\u062A\u0627\u0646|2 visits"],
  ["\u0635\u063A\u0631 \u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629|Small lateral incisors", "\u0625\u0639\u0627\u062F\u0629 \u0628\u0646\u0627\u0621 \u0627\u0644\u0634\u0643\u0644 \u0628\u0645\u0627\u062F\u0629 \u0628\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0646\u0627\u0646|Tooth-coloured contouring", "\u0632\u064A\u0627\u0631\u062A\u0627\u0646|2 visits"],
  ["\u0627\u062E\u062A\u0644\u0627\u0641 \u0644\u0648\u0646 \u0633\u0646 \u0623\u0645\u0627\u0645\u064A|One darker tooth", "\u062A\u0642\u064A\u064A\u0645 \u0633\u0628\u0628 \u0627\u0644\u062A\u0635\u0628\u063A \u0648\u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0644\u0648\u0646|Assessing discolouration and matching shade", "\u0663 \u0632\u064A\u0627\u0631\u0627\u062A|3 visits"]
];
function Team() {
  return blocks(
    "team",
    "\u0641\u0631\u064A\u0642 \u0623\u0648\u0631\u064A\u0644\u064A\u0633  /  \u0634\u062E\u0635\u064A\u0627\u062A \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629|OUR CLINICIANS  /  FICTIONAL PROFILES",
    "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0637\u0628\u064A\u0628\u0643|Meet your dentist",
    h(Published, { field: "team" }),
    div("portraits", ...profiles.map((r, i) => a(detailsUrl("doctor", "id", i), div("profile", img(staffPic(i), t(r[0])), el("h3", "", t(r[0])), tag(t(r[1])), el("span", "", t("\u0627\u0644\u0645\u0644\u0641 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u2197|Profile & hours \u2197"))))))
  );
}
function Profile({ i }) {
  const r = profiles[i];
  return h("section", { className: "split bio" }, img(staffPic(i), t(r[0])), div("", tag(t(r[1])), title(t("\u0639\u0646 \u0627\u0644\u0637\u0628\u064A\u0628|Clinical background")), p(t(r[2])), h(Published, { field: "doctor" + i }), el("h3", "", t("\u0623\u064A\u0627\u0645 \u0627\u0644\u0639\u064A\u0627\u062F\u0629|Clinic days")), p(t(r[3])), a("#book", t("\u062C\u0631\u0651\u0628 \u0627\u0644\u062D\u062C\u0632 \u0645\u0639 \u0627\u0644\u0637\u0628\u064A\u0628|Try booking this dentist"), "btn"), a(url(data[i][0]), t(data[i][1]), "under")));
}
function Tour() {
  const [current, set] = React.useState(0);
  return h(
    "section",
    { id: "tour", className: "split tour" },
    div(
      "",
      tag(t("\u062C\u0648\u0644\u0629 \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629  /  \u0635\u0648\u0631 \u0645\u0648\u0644\u0651\u062F\u0629|VIRTUAL VISIT  /  AI IMAGES")),
      title(t("\u062F\u0627\u062E\u0644 \u0623\u0648\u0631\u064A\u0644\u064A\u0633|Inside Aurelis")),
      ...rooms.map(([name], i) => h("button", { key: i, "aria-pressed": i === current, onClick: () => set(i) }, el("b", "", num(i)), t(name), el("span", "", i === current ? "\u25CF" : "\u25CB"))),
      h("p", { "aria-live": "polite" }, t(rooms[current][1]))
    ),
    h("figure", { key: current }, img(staffPic(5 + current), t(rooms[current][0])))
  );
}
function Voices() {
  const [k, choose] = React.useState(Math.max(idx, 0)), v = experiences[k];
  return h(
    "section",
    { className: "voices", id: "reviews" },
    tag(t("\u062A\u062C\u0627\u0631\u0628 \u0645\u0643\u062A\u0648\u0628\u0629 \u0644\u0644\u062F\u064A\u0645\u0648 \xB7 \u0644\u064A\u0633\u062A \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629|FICTIONAL REVIEWS FOR THIS DEMO")),
    title(t("\u0627\u0644\u0632\u064A\u0627\u0631\u0629 \u0628\u0639\u064A\u0648\u0646 \u0627\u0644\u0645\u0631\u064A\u0636|In their own words")),
    h("blockquote", { key: k, "aria-live": "polite" }, "\u201C" + t(v[1]) + "\u201D"),
    el("strong", "", t(v[0]) + " \xB7 " + t(data[v[2]][1])),
    div("tabs", ...experiences.map((r, i) => h("button", { key: i, onClick: () => choose(i), "aria-pressed": k === i }, num(i)))),
    h(Published, { field: "reviews", link: true })
  );
}
function CaseInfo({ i }) {
  const row = studies[i], j = caseServices[i];
  return div("caseInfo", ...["\u0633\u0628\u0628 \u0627\u0644\u0632\u064A\u0627\u0631\u0629|Concern", "\u0627\u0644\u062E\u0637\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629|Illustrative plan", "\u0645\u062F\u0629 \u0627\u0644\u0645\u062B\u0627\u0644 \u0641\u0642\u0637|Example duration"].map((x, k) => div("", tag(t(x)), p(t(row[k])))), div("", tag(t("\u0627\u0644\u0637\u0628\u064A\u0628 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A|Demo dentist")), a(detailsUrl("doctor", "id", j), t(profiles[j][0]) + " \u2197")));
}
function DemoNote() {
  return div("demoNotice", t(demoLabel));
}
function Estimate({ selected }) {
  const fee = [18500, 32e3, 1550, 700, 4500][selected] || 700;
  return div("estimate", tag(t("\u0633\u0639\u0631 \u062A\u062C\u0631\u064A\u0628\u064A \u0644\u0644\u0639\u0631\u0636 \u0641\u0642\u0637|SAMPLE PRICE FOR DEMO ONLY")), el("strong", "", fee.toLocaleString(en ? "en-US" : "ar-EG") + t(" \u062C\u0646\u064A\u0647| EGP")), p(t(["\u0644\u0644\u0632\u0631\u0639\u0629 \u0648\u0627\u0644\u062A\u0627\u062C \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644|Implant and crown example", "\u0644\u062E\u0637\u0629 \u062A\u0642\u0648\u064A\u0645 \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644|Fixed braces example", "\u0644\u062A\u0631\u0645\u064A\u0645 \u0633\u0646 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644|One filling example", "\u0644\u0644\u0643\u0634\u0641 \u0641\u0642\u0637 \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644|Consultation only", "\u0644\u062C\u0644\u0633\u0629 \u062A\u0628\u064A\u064A\u0636 \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644|Whitening session example"][selected])), tag(t("\u0646\u0642\u062F\u064B\u0627 \u0623\u0648 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629 \xB7 \u062A\u0642\u0633\u064A\u0637 \u062A\u062C\u0631\u064A\u0628\u064A \u0639\u0644\u0649 \u0664 \u062F\u0641\u0639\u0627\u062A|Cash or card \xB7 Example four-part payment plan")));
}
let info;
function Published({ field, link = false }) {
  const [content, set] = React.useState("");
  React.useEffect(() => {
    info ?? (info = location.protocol === "file:" ? Promise.resolve(window["demoInfo"] || {}) : fetch("clinic.json", { cache: "no-store" }).then((r) => r.ok ? r.json() : {}).catch(() => ({})));
    info.then((x) => set(x[field + (link ? "" : en ? "En" : "Ar")] || ""));
  }, [field]);
  if (!content) return null;
  return link ? /^https:\/\//.test(content) ? a(content, t(field === "tour" ? "\u062C\u0648\u0644\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0631\u0643\u0632 \u2197|Clinic tour \u2197" : field === "map" ? "\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0631\u0643\u0632 \u2197|Directions \u2197" : "\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u062C\u0648\u062C\u0644 \u2197|Google reviews \u2197"), "under") : null : p(content);
}
const policies = {
  privacy: ["\u0646\u0645\u0648\u0630\u062C \u0639\u0631\u0636 \u0641\u0642\u0637. \u0627\u0633\u062A\u062E\u062F\u0645 \u0628\u064A\u0627\u0646\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629. \u0627\u0644\u062D\u062C\u0632 \u0645\u062D\u0644\u064A \u0648\u0644\u0627 \u064A\u0631\u0633\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0644\u0623\u064A \u062C\u0647\u0629. \u0639\u062F\u0651\u0627\u062F\u0627\u062A \u0627\u0644\u0636\u063A\u0637\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u0628\u0648\u064A\u0628 \u0641\u0642\u0637.|Demo only. Use sample data. Booking is simulated locally and sends no personal data. Click counts stay in this tab."],
  terms: ["\u0643\u0644 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629. \u0644\u0627 \u064A\u062A\u0631\u062A\u0628 \u0639\u0644\u0649 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062D\u062C\u0632 \u0623\u064A \u0627\u0644\u062A\u0632\u0627\u0645.|All names, images, prices, schedules and reviews are fictional. Demo bookings create no obligation."],
  medical: ["\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0644\u0644\u062A\u0648\u0639\u064A\u0629 \u0648\u0644\u0627 \u062A\u063A\u0646\u064A \u0639\u0646 \u0641\u062D\u0635 \u0637\u0628\u064A\u0628 \u0627\u0644\u0623\u0633\u0646\u0627\u0646. \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0645\u0648\u0644\u062F\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u0644\u0627 \u062A\u0636\u0645\u0646 \u0646\u062A\u064A\u062C\u0629 \u0645\u062D\u062F\u062F\u0629. \u0641\u064A \u0627\u0644\u0637\u0648\u0627\u0631\u0626 \u062A\u0648\u062C\u0651\u0647 \u0644\u0644\u0631\u0639\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u062C\u0644\u0629 \u0648\u0644\u0627 \u062A\u0646\u062A\u0638\u0631 \u0631\u062F \u0627\u0644\u0645\u0648\u0642\u0639.|This educational material cannot replace a dental examination. AI illustrations do not guarantee results. In an emergency seek urgent care rather than awaiting a website reply."],
  "404": ["\u0627\u0644\u0631\u0627\u0628\u0637 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D. \u0627\u0631\u062C\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062E\u062F\u0645\u0629.|This link is unavailable. Return home to find a service."]
};
const observations = ["\u0627\u0644\u0645\u062B\u0627\u0644 \u0628\u064A\u0642\u0627\u0631\u0646 \u0641\u0631\u0627\u063A \u0623\u0645\u0627\u0645\u064A \u0628\u0634\u0643\u0644\u0647 \u0628\u0639\u062F \u0627\u0644\u062A\u0639\u0648\u064A\u0636.|Compare an anterior gap with a simulated replacement.", "\u0644\u0627\u062D\u0638 \u062A\u062F\u0627\u062E\u0644 \u0627\u0644\u062D\u0648\u0627\u0641\u060C \u062B\u0645 \u0627\u0646\u062A\u0638\u0627\u0645\u0647\u0627 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629.|Notice the overlapping edges and their alignment in the second image.", "\u0642\u0627\u0631\u0646 \u0637\u0648\u0644 \u0627\u0644\u062D\u0627\u0641\u0629 \u0627\u0644\u0645\u0643\u0633\u0648\u0631\u0629 \u0628\u0627\u0644\u0633\u0646 \u0627\u0644\u0645\u062C\u0627\u0648\u0631.|Compare the chipped edge with the neighbouring tooth.", "\u0642\u0627\u0631\u0646 \u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u0648\u0646 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u062A\u064A\u0646.|Compare the shade across both images.", "\u0631\u0643\u0651\u0632 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u064A\u0646 \u0627\u0644\u0642\u0627\u0637\u0639\u064A\u0646.|Look at the gap between the central incisors.", "\u0644\u0627\u062D\u0638 \u0627\u0644\u0641\u0631\u0627\u063A \u0627\u0644\u062C\u0627\u0646\u0628\u064A \u0641\u064A \u0635\u0641 \u0627\u0644\u0623\u0633\u0646\u0627\u0646.|Look at the side gap in the dental arch.", "\u0642\u0627\u0631\u0646 \u0627\u062A\u062C\u0627\u0647 \u0633\u0637\u062D \u0627\u0644\u0633\u0646 \u0627\u0644\u0623\u0645\u0627\u0645\u064A.|Compare the angle of the front tooth.", "\u062A\u0627\u0628\u0639 \u062E\u0637 \u0627\u0644\u062D\u0648\u0627\u0641 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0627\u0628\u062A\u0633\u0627\u0645.|Follow the line of the incisal edges.", "\u0642\u0627\u0631\u0646 \u0639\u0631\u0636 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629.|Compare the width of the lateral teeth.", "\u0644\u0627\u062D\u0638 \u062F\u0631\u062C\u0629 \u0644\u0648\u0646 \u0627\u0644\u0633\u0646 \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u062C\u064A\u0631\u0627\u0646\u0647.|Compare tooth colour with adjacent teeth."];
function Page() {
  const i = pickId("id", route === "case" ? 9 : 4), g = guides[i], d = data[i];
  const heading = route === "case" ? cases[i] : route === "article" ? g[0] : route === "doctor" ? profiles[i][0] : entries[route];
  document.title = t(heading) + " \u2022 AURELIS";
  let body;
  switch (route) {
    case "gallery":
      body = h(Gallery);
      break;
    case "case":
      body = h("section", null, p(t("\u0645\u062D\u0627\u0643\u0627\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u0644\u064A\u0633\u062A \u062D\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0631\u0643\u0632. \u062D\u0631\u0651\u0643 \u0627\u0644\u0641\u0627\u0635\u0644 \u0644\u0644\u0645\u0642\u0627\u0631\u0646\u0629.|AI illustration, not a clinic patient. Drag to compare.")), h(Slider, { id: i }), h(CaseInfo, { i }), p(t(observations[i])), a(url(data[caseServices[i]][0]), t(data[caseServices[i]][1]), "btn"), linkPage("gallery"));
      break;
    case "doctors":
      body = h(Team);
      break;
    case "doctor":
      body = h(Profile, { i });
      break;
    case "technology":
      body = h(React.Fragment, null, h(Anatomy), h(Steps), h(Safety));
      break;
    case "clinic":
      body = h(React.Fragment, null, h(Tour), h(Clinic), h(Published, { field: "tour", link: true }), h(Safety));
      break;
    case "blog":
      body = h(Library);
      break;
    case "article":
      body = h("section", null, p(t(g[1])), title(t(g[2])), ...g[3].map(([q, r]) => div("", el("h3", "", t(q)), p(t(r)))), title(t(g[4])), p(t(g[5])), title(t(g[6])), p(t(g[7])), a(url(d[0]), t(d[1]), "btn"), linkPage("blog"));
      break;
    case "contact":
      body = h(Clinic);
      break;
    case "booking":
      body = h(Costs);
      break;
    case "about":
      body = h(React.Fragment, null, h(Why), h(Options), h(Team), h(Stories), h(Voices), h(Tour), h(Clinic));
      break;
    default:
      body = h("section", null, p(t((policies[route] || policies["404"])[0])), a(url("index"), t("\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629|Home"), "btn"));
  }
  return h(React.Fragment, null, h(DemoNote), h(Header), h("main", null, div("pageTop", tag("AURELIS"), el("h1", "", t(heading))), body, !policies[route] ? h(Form) : null), h(Footer));
}
function App() {
  const cards = (start) => div("cards", ...[0, 1, 2].map((i) => h("article", { key: i }, el("b", "", num(i)), el("h3", "", s[start + i * 2]), p(s[start + i * 2 + 1]))));
  return h(
    React.Fragment,
    null,
    h(DemoNote),
    h(Header),
    home ? h(Story) : div("intro split", div("", tag("AURELIS  /  " + t("\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633|NEW CAIRO")), el("h1", "", s[1], el("em", "", s[2])), p(s[4]), div("actions", book(), a("#options", t("\u0627\u0639\u0631\u0641 \u0627\u0644\u0623\u0646\u0648\u0627\u0639 \u2193|Explore options \u2193"), "under"))), img(idx ? "s" + (idx - 1) + ".webp" : "upright.webp", s[1], "heroimg")),
    !home ? div("quick", a("#why", t("\u0627\u0644\u0623\u0633\u0628\u0627\u0628|Why")), a("#options", t("\u0627\u0644\u0623\u0646\u0648\u0627\u0639|Options")), a("#steps", t("\u0627\u0644\u0645\u0631\u0627\u062D\u0644|Stages")), a("#gallery", t("\u0627\u0644\u0646\u062A\u0627\u0626\u062C|Gallery")), a("#cost", t("\u0627\u0644\u062A\u0643\u0644\u0641\u0629|Fees"))) : null,
    home ? h(React.Fragment, null, h(Trust), h(Services)) : el("section", "needs", tag(s[1]), title(home ? t("\u0623\u0643\u062A\u0631 \u0645\u0646 \u0645\u062C\u0631\u062F \u062A\u0639\u0648\u064A\u0636 \u0633\u0646|Beyond replacing a tooth") : t("\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062D\u0627\u0628\u0628 \u062A\u063A\u064A\u0651\u0631\u0647\u061F|What brings you in?")), cards(5)),
    h(Why),
    idx <= 0 ? h(Anatomy) : null,
    idx === 3 ? h(Impact) : null,
    h(Options),
    h(Steps),
    idx === 3 ? null : h(Impact),
    h(Gallery),
    h(Stories),
    h(Follow),
    !home ? h(Services) : null,
    h(Team),
    h(Technology),
    h(Tour),
    h(Clinic),
    h(Safety),
    h(Voices),
    h(Costs),
    h(Library),
    h("section", { id: "faq" }, tag("FAQ"), title(t("\u0642\u0628\u0644 \u0645\u0627 \u062A\u062D\u062C\u0632|Before you book")), ...[[s[17], s[18]], [s[19], s[20]], [t("\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0628\u062A\u062A\u062D\u062F\u062F \u0625\u0632\u0627\u064A\u061F|How is cost determined?"), t("\u062D\u0633\u0628 \u0627\u0644\u0641\u062D\u0635 \u0648\u0639\u062F\u062F \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0648\u0627\u0644\u062E\u0627\u0645\u0627\u062A \u0648\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u0639\u0644\u0627\u062C. \u0627\u0637\u0644\u0628 \u062A\u0641\u0635\u064A\u0644 \u062A\u0643\u0644\u0641\u0629 \u0643\u0644 \u0645\u0631\u062D\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0629.|Cost varies with the examination, teeth involved, materials and stages. Ask for an itemised estimate at your consultation.")], [t("\u0641\u064A\u0646 \u0627\u0644\u0645\u0631\u0643\u0632\u061F|Where are you located?"), t("\u0627\u0644\u062A\u062C\u0645\u0639 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0627\u0644\u0642\u0627\u0647\u0631\u0629. \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A \u0641\u064A \u0645\u0628\u0646\u0649 \u0623\u0648\u0631\u064A\u0644\u064A\u0633 \u0628\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062B\u0627\u0646\u064A.|Fifth Settlement, Cairo. Demo location at Aurelis Building, level two.")]].map(([q, r]) => h("details", { key: q }, h("summary", null, q), p(r)))),
    h(Visit),
    h(Form),
    h(Footer)
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(entries[route] ? Page : App));
if (typeof window !== "undefined") {
  const canonical = document.querySelector("link[rel=canonical]");
  const share = new URL(canonical.href);
  if (["article", "case", "doctor"].includes(route)) share.searchParams.set("id", String(pickId("id", route === "case" ? 9 : 4)));
  document.querySelectorAll("link[hreflang]").forEach((el2) => {
    const target = new URL(share);
    if (el2.hreflang === "en") target.searchParams.set("lang", "en");
    el2.href = target.href;
  });
  if (en) {
    share.searchParams.set("lang", "en");
    const desc = t(entries[route] || data[Math.max(idx, 0)][1]) + " \xB7 Aurelis Dental Implant Center, Fifth Settlement, Cairo. 01097000192";
    document.querySelector("meta[name=description]").content = desc;
    document.querySelector('meta[property="og:description"]').content = desc;
    document.querySelector('meta[property="og:title"]').content = desc.split(" \xB7 ")[0];
  }
  canonical.href = share.href;
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const category = link.href.startsWith("tel:") ? "call" : link.href.startsWith("https://wa.me/") ? "whatsapp" : link.hash === "#book" ? "booking" : null;
    if (category) try {
      const key = "aurelis:" + category;
      sessionStorage.setItem(key, String(Number(sessionStorage.getItem(key) || 0) + 1));
    } catch {
    }
  });
}
if (typeof window !== "undefined" && route === "index" && location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());

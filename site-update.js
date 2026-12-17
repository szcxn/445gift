// Compare the release served to this tab with the latest published Pages build.
// A different tab's storage, or a bookmarked URL, cannot identify this document.
(() => {
  if (typeof window === "undefined" || !/^https?:$/.test(window.location?.protocol) ||
      typeof document === "undefined" || !document.getElementById?.("workspace")) return;
  const current = Number(document.querySelector('meta[name="gift-build"]')?.content);
  if (!Number.isSafeInteger(current) || current <= 0) return; // Unbuilt local preview.

  const url = new URL(window.location.href);
  const marker = url.searchParams.get("gift_build");
  if (marker !== null) {
    const course = url.searchParams.get("gift_course");
    url.searchParams.delete("gift_build");
    url.searchParams.delete("gift_course");
    history.replaceState(history.state, "", url);
    if (course && marker === String(current)) window.GIFT445_RESTORE_SUBJECT?.(course);
  }

  const period = 5 * 60 * 1000;
  let checking = false;
  let leaving = false;
  let pending = 0;
  let retry;

  function online() {
    return document.visibilityState === "visible" && navigator.onLine !== false;
  }

  // Only the home page and a plain subject menu may be replaced. Keep quiz,
  // explanation, mistake review, search, filters and lecture selections intact.
  function safeMenu() {
    if (document.querySelector('dialog[open], #updates:not([hidden]), input:focus, select:focus, .question-list')) return null;
    const workspace = document.querySelector("#workspace.visible");
    if (!workspace) return document.getElementById("lookup")?.value ? null : "";
    const course = workspace.querySelector(".workspace-head[data-course]")?.dataset.course;
    if (!course || workspace.querySelector('[aria-expanded="true"]')) return null;
    return course;
  }

  async function check() {
    if (checking || leaving || !online()) return;
    checking = true;
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 15000);
    const options = { cache: "no-store", signal: abort.signal, redirect: "error" };
    try {
      const response = await fetch("release.json?check=" + Date.now(), options);
      if (!response.ok) return;
      const { built } = await response.json();
      if (!Number.isSafeInteger(built) || built <= current || built < pending || built > 9999999999) return;
      pending = built;
      const course = safeMenu();
      if (!online() || course === null || !window.GIFT445_CAN_UPDATE?.()) return;

      // Don't leave the working page if a CDN edge still serves the old HTML.
      const next = new URL(window.location.href);
      next.searchParams.set("gift_build", String(built));
      if (course) next.searchParams.set("gift_course", course);
      const page = await fetch(next.href, { ...options, cache: "reload" });
      if (!page.ok) return;
      const html = await page.text();
      if (!html.includes('<meta name="gift-build" content="' + built + '">') ||
          !html.includes('id="subjects"') || !html.includes('</html>')) return;
      if (!online() || safeMenu() !== course || !window.GIFT445_CAN_UPDATE?.()) return;
      leaving = true;
      window.location.replace(next.href);
    } catch (_) {
      // An offline or incomplete response is retried on the next check.
      leaving = false;
    } finally {
      clearTimeout(timeout);
      checking = false;
    }
  }

  function whenIdle() {
    if (!pending) return;
    clearTimeout(retry);
    retry = setTimeout(() => { if (safeMenu() !== null) check(); }, 500);
  }

  window.addEventListener("online", check);
  window.addEventListener("pageshow", event => {
    if (event.persisted) { leaving = false; check(); }
  });
  document.addEventListener("visibilitychange", check);
  document.addEventListener("focusout", whenIdle);
  document.addEventListener("click", whenIdle);
  window.addEventListener("gift-home", whenIdle);
  setInterval(check, period);
  check();
})();

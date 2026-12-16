// One PostHog instance for the public Gift site. Previews must never contribute visits.
(() => {
  const location = window.location;
  if (location?.origin !== "https://szcxn.github.io" ||
      !/^\/445gift(?:\/index\.html|\/)?$/.test(location.pathname) ||
      window.navigator?.webdriver || window.GIFT445_CAPTURE) return;

  const pulseMs = 30_000;
  const idleMs = 60_000;
  const pulseKey = "gift445-presence-last-sent";
  let started = false;

  // The project SDK manages anonymous identity and opt-out. Never send a question,
  // answer, URL from another tab, or student identifier as a presence property.
  function capture(event, properties = {}) {
    try {
      const ph = window.posthog;
      if (typeof ph?.capture !== "function" || (Array.isArray(ph) && ph.length >= 50)) return false;
      ph.capture(event, { ...properties, app: "gift445", measurement_version: 2 });
      return true;
    } catch (_) {
      return false; // Analytics must not interrupt a quiz.
    }
  }

  function startPresence() {
    if (started) return;
    started = true;
    let lastActive = null;
    let lastSent = null;
    let timer = null;

    function foreground() {
      return document.visibilityState === "visible" &&
        (!document.hasFocus || document.hasFocus()) && window.navigator.onLine !== false;
    }

    function stop() {
      clearTimeout(timer);
      timer = null;
      lastActive = null;
    }

    function pulse() {
      timer = null;
      const now = Date.now();
      if (!foreground() || lastActive === null || now - lastActive >= idleMs) return stop();
      // Suppress rapid reloads and tab switches. The live query also counts
      // DISTINCT browser IDs, so simultaneous tabs are safe without storage.
      let previous = lastSent;
      try {
        const shared = Number(window.localStorage.getItem(pulseKey));
        if (shared > 0 && shared <= now && (!previous || shared > previous)) previous = shared;
      } catch (_) {}
      if (previous === null || previous > now || now - previous >= pulseMs) {
        if (capture("gift_active")) {
          lastSent = now;
          try { window.localStorage.setItem(pulseKey, String(now)); } catch (_) {}
        }
        previous = now;
      }
      timer = setTimeout(pulse, pulseMs - (now - previous));
    }

    function active(event) {
      if (event && (!event.isTrusted || event.repeat)) return;
      if (!foreground()) return stop();
      lastActive = Date.now();
      if (timer === null) pulse();
    }

    for (const name of ["pointerdown", "keydown", "touchstart", "touchmove", "wheel"]) {
      window.addEventListener(name, active, { capture: true, passive: true });
    }
    window.addEventListener("focus", active);
    window.addEventListener("pageshow", active);
    window.addEventListener("blur", stop);
    window.addEventListener("pagehide", stop);
    window.addEventListener("offline", stop);
    document.addEventListener("visibilitychange", () => foreground() ? active() : stop());
    active();
  }

  // Keep the standard asynchronous PostHog snippet and the existing public project token.
  window.GIFT445_CAPTURE = capture;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  window.posthog.init("phc_ppYgmak7fUuL82DoFMm2bpbWqTzeMMeUo6bjWe2a4Ej3", {
    api_host: "https://us.i.posthog.com",
    defaults: "2026-05-30",
    autocapture: false,
    rageclick: false,
    capture_heatmaps: false,
    disable_session_recording: true,
    person_profiles: "identified_only",
    capture_pageview: true,
    capture_pageleave: true,
    loaded: startPresence,
    before_send(event) {
      if (event?.properties) {
        event.properties.app = "gift445";
        event.properties.measurement_version = 2;
      }
      return event;
    }
  });
})();

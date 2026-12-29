// Site-wide scripts: shared header and footer, mobile menu, quick exit.
// Edit NAV or the footer here once, and every page updates.

(function () {
  var SITE_NAME = "Screen to Treat";

  var NAV = [
    { href: "#about", label: "About", rule: true },
    { href: "#key-messages", label: "Key Messages" },
    { href: "#the-case", label: "The case" },
    { href: "#objections", label: "Common objections" },
    { href: "#response", label: "Six Components" },
    { href: "#path", label: "WHO 90-70-90" },
    { href: "#hpv-testing", label: "HPV Testing" },
    { href: "#evidence", label: "Latest evidence" },
    { href: "#resources", label: "Resources", rule: true },
    { href: "#get-involved", label: "Get involved" },
    { href: "#contact", label: "Contact" },
    { href: "#references", label: "References", menu: false },
    { href: "#figures", label: "List of Figures", menu: false }
  ];
  // Menu labels always match each section's label on the page.
  NAV.forEach(function (item) {
    var el = document.querySelector(item.href + " .eyebrow");
    if (el && el.textContent.trim()) item.label = el.textContent.trim();
  });
  // Footer only. The footer's first row always mirrors NAV above.
  var LEGAL = [
    { href: "#privacy", label: "Privacy Notice" },
    { href: "#terms", label: "Terms of Use" }
  ];


  // ---------- Header ----------
  var headerSlot = document.querySelector('[data-include="header"]');
  if (headerSlot) {
    // Menu items in groups; each group ends at an item marked with a rule
    var groups = [[]];
    NAV.filter(function (item) { return item.menu !== false; }).forEach(function (item) {
      groups[groups.length - 1].push(item);
      if (item.rule) groups.push([]);
    });
    var links = groups.filter(function (g) { return g.length; }).map(function (g, i, all) {
      return '<li class="nav-group ng' + (i + 1) + (i < all.length - 1 ? " nav-rule" : "") + '"><ul>' + g.map(function (item) {
        return '<li><a href="' + item.href + '">' + item.label + "</a></li>";
      }).join("") + "</ul></li>";
    }).join("");

    headerSlot.outerHTML =
      '<header class="site-header">' +
      '  <div class="container header-inner">' +
      '    <div class="logo-wrap"><a class="logo head-logo" href="#home" aria-label="' + SITE_NAME + ', home" aria-controls="site-nav" aria-expanded="false">' + SITE_NAME + '<span class="logo-dots" aria-hidden="true"><i></i><i></i><i></i></span></a><span class="current-section" aria-hidden="true"><span class="cs-sep">·</span><span class="cs-name"></span></span>' +
      '    <nav class="site-nav" id="site-nav" aria-label="Main"><ul>' + links + '</ul><a class="logo nav-logo" href="#home" aria-label="' + SITE_NAME + ', home">' + SITE_NAME + '<span class="logo-dots" aria-hidden="true"><i></i><i></i><i></i></span></a></nav></div>' +
      '    <div class="nav-wrap"><div class="search-box" role="search"><input class="site-search" id="site-search" type="search" placeholder="Find" aria-label="Find on this site" autocomplete="off" spellcheck="false" aria-controls="search-results" aria-expanded="false"></div>' +
      '    <div class="search-results" id="search-results" role="listbox" aria-label="Search results"></div></div>' +
      "  </div>" +
      "</header>";
  }

  // ---------- Footer ----------
  var footerSlot = document.querySelector('[data-include="footer"]');
  if (footerSlot) {
    footerSlot.outerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <a class="logo foot-logo" href="#home" aria-label="' + SITE_NAME + ', home">' + SITE_NAME + '<span class="logo-dots" aria-hidden="true"><i></i><i></i><i></i></span></a>' +
      '    <div class="footer-grid">' +
      "      <div><strong>" + SITE_NAME + "</strong>" +
      "        <p>The ethical case for eliminating cervical cancer.</p></div>" +
      '      <div><strong>Sections</strong><ul>' +
      NAV.map(function (item) { return '<li><a href="' + item.href + '">' + item.label + "</a></li>"; }).join("") +
      "      </ul></div>" +
      '      <div><strong>Legal</strong><ul>' +
      LEGAL.map(function (item) { return '<li><a href="' + item.href + '">' + item.label + "</a></li>"; }).join("") +
      "      </ul></div>" +
      "    </div>" +
      '    <div class="footer-bottom">© ' + new Date().getFullYear() + " <span class=\"brand\">" + SITE_NAME + "</span>" +
      ". Educational content, not medical advice.</div>" +
      "  </div>" +
      "</footer>";
  }

  // ---------- Mobile navigation ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Close the mobile menu after choosing a section
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (nav) nav.classList.remove("open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      var w = document.querySelector(".logo-wrap");
      if (w) { w.classList.add("closed"); if (document.activeElement) document.activeElement.blur(); }
    });
  });

  // ---------- Highlight the section in view ----------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var blocks = document.querySelectorAll(".page-block");
  if ("IntersectionObserver" in window && blocks.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    blocks.forEach(function (b) { observer.observe(b); });
  }

  // ---------- Smooth, eased scrolling to sections ----------
  function reduceMotionOn() { return document.documentElement.getAttribute("data-motion") === "reduced"; }
  function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function headerOffset() {
    var h = document.querySelector(".site-header");
    return h ? h.getBoundingClientRect().height + 16 : 0;
  }
  function scrollToTarget(target, hash) {
    var start = window.pageYOffset;
    var end = target.getBoundingClientRect().top + start - headerOffset();
    if (target.id === "home") end = 0;
    var distance = end - start;
    if (reduceMotionOn() || Math.abs(distance) < 2) {
      window.scrollTo({ top: end, left: 0, behavior: "instant" });
    } else {
      var duration = Math.min(1100, Math.max(450, Math.abs(distance) * 0.25));
      var t0 = null;
      var step = function (now) {
        if (t0 === null) t0 = now;
        var p = Math.min((now - t0) / duration, 1);
        window.scrollTo(0, start + distance * easeInOutCubic(p));
        if (p < 1) requestAnimationFrame(step);
        else target.classList.add("arrived");
      };
      requestAnimationFrame(step);
    }
    if (history.pushState) history.pushState(null, "", hash);
    setTimeout(function () { target.classList.remove("arrived"); }, 2200);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var hash = a.getAttribute("href");
    if (hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target, hash);
  });

  // ---------- Count-up numbers in the Evidence section ----------
  (function () {
    var stats = document.querySelectorAll("#evidence .stat:not(.flip)");
    if (!stats.length || !("IntersectionObserver" in window)) return;
    var noMotion = document.documentElement.getAttribute("data-motion") === "reduced";
    if (noMotion) return;
    var NUM = /\d[\d,]*(?:\.\d+)?/g;

    function format(value, template) {
      var decimals = (template.split(".")[1] || "").length;
      var fixed = value.toFixed(decimals);
      if (template.indexOf(",") === -1) return fixed;
      var parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return parts.join(".");
    }

    function animate(el) {
      var original = el.getAttribute("data-final");
      var tokens = original.match(NUM) || [];
      var targets = tokens.map(function (tk) { return parseFloat(tk.replace(/,/g, "")); });
      var duration = 1600, t0 = null;
      function frame(now) {
        if (t0 === null) t0 = now;
        var p = Math.min((now - t0) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var k = 0;
        el.textContent = original.replace(NUM, function (tk) {
          var v = targets[k++] * eased;
          return format(v, tk);
        });
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = original;
      }
      requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        animate(entry.target);
      });
    }, { threshold: 0.6 });

    stats.forEach(function (el) {
      var original = el.textContent;
      if (!NUM.test(original)) return;
      NUM.lastIndex = 0;
      el.setAttribute("data-final", original);
      el.setAttribute("aria-label", original);
      el.textContent = original.replace(NUM, function (tk) { return format(0, tk); });
      io.observe(el);
    });
  })();

  // ---------- Split-flap scoreboard for the 90 70 90 targets ----------
  (function () {
    var row = document.querySelector(".target-row");
    if (!row) return;
    var cards = Array.prototype.slice.call(row.querySelectorAll(".stat.flip"));
    if (!cards.length) return;
    var noMotion = document.documentElement.getAttribute("data-motion") === "reduced";
    var STEP = 300;

    function half(cls, ch) {
      var h = document.createElement("span");
      h.className = "half " + cls;
      var s = document.createElement("span");
      s.textContent = ch;
      h.appendChild(s);
      return h;
    }
    function makeFlap(ch) {
      var f = document.createElement("span");
      f.className = "flap";
      f.setAttribute("aria-hidden", "true");
      f.appendChild(half("up", ch));
      f.appendChild(half("down", ch));
      f.dataset.value = ch;
      return f;
    }
    function setStatic(f, ch) {
      f.querySelector(".half.up span").textContent = ch;
      f.querySelector(".half.down span").textContent = ch;
      f.dataset.value = ch;
    }
    function flipTo(f, ch) {
      var from = f.dataset.value;
      if (from === ch) return;
      f.querySelectorAll(".anim").forEach(function (n) { n.remove(); });
      f.querySelector(".half.up span").textContent = ch;
      var topLeaf = half("up anim", from);
      var bottomLeaf = half("down anim", ch);
      f.appendChild(topLeaf);
      f.appendChild(bottomLeaf);
      f.dataset.value = ch;
      setTimeout(function () {
        f.querySelector(".half.down span").textContent = ch;
        topLeaf.remove();
        bottomLeaf.remove();
      }, STEP);
    }

    var boards = cards.map(function (el) {
      var target = el.getAttribute("data-target");
      el.textContent = "";
      var wrap = document.createElement("span");
      wrap.className = "flip-num";
      var flaps = target.split("").map(function (d) { var f = makeFlap(d); wrap.appendChild(f); return f; });
      var pct = document.createElement("span");
      pct.className = "flip-pct";
      pct.setAttribute("aria-hidden", "true");
      pct.textContent = "%";
      wrap.appendChild(pct);
      el.appendChild(wrap);
      return { target: target, flaps: flaps };
    });
    if (noMotion || !("IntersectionObserver" in window)) return;

    var run = 0;
    function reset() {
      boards.forEach(function (b) { b.flaps.forEach(function (f) { setStatic(f, "0"); }); });
    }
    function play() {
      var token = ++run;
      reset();
      var delay = 300;
      boards.forEach(function (b) {
        b.flaps.forEach(function (f, i) {
          var digit = b.target.charAt(i);
          setTimeout(function () { if (token === run) flipTo(f, digit); }, delay);
        });
        delay += 550;
      });
    }
    reset();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) play();
        else { run++; reset(); }
      });
    }, { threshold: 0.5 });
    io.observe(row);
  })();

  // ---------- Dartboards for the 90 70 90 targets ----------
  (function () {
    var row = document.querySelector(".target-row");
    if (!row) return;
    var boards = Array.prototype.slice.call(row.querySelectorAll(".board"));
    if (!boards.length || !("IntersectionObserver" in window)) return;
    var run = 0;
    function count(b, token, delay) {
      var el = b.querySelector(".board-num"), target = +b.getAttribute("data-target"), start = null;
      setTimeout(function () {
        function tick(t) {
          if (token !== run) return;
          if (start === null) start = t;
          var k = Math.min(1, (t - start) / 900), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(target * e) + "%";
          if (k < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }, delay);
    }
    boards.forEach(function (b) { b.classList.add("armed"); });
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var token = ++run;
          boards.forEach(function (b, i) {
            
            setTimeout(function () { if (token === run) { b.classList.add("play"); } }, 0);
          });
        } else { run++; boards.forEach(function (b) { b.classList.remove("play"); }); }
      });
    }, { threshold: 0.5 }).observe(row);
  })();

  // ---------- People figure: 9 in 10 cannot access radiotherapy ----------
  (function () {
    var rows = document.querySelectorAll(".people-row");
    if (!rows.length) return;
    if (!("IntersectionObserver" in window)) return;
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;
    rows.forEach(function (row) {
      var people = Array.prototype.slice.call(row.querySelectorAll(".human"));
      var no = people.filter(function (h) { return h.classList.contains("no"); });
      var timers = [];
      function clear() { timers.forEach(clearTimeout); timers = []; }
      function reset() { people.forEach(function (h) { h.classList.remove("in", "lit", "pulse"); }); }
      function cycle() {
        reset();
        people.forEach(function (h, i) { timers.push(setTimeout(function () { h.classList.add("in"); }, 120 * i)); });
        var start = 120 * people.length + 500;
        no.forEach(function (h, i) {
          timers.push(setTimeout(function () { h.classList.add("lit"); }, start + 180 * i));
        });
        timers.push(setTimeout(cycle, start + 180 * no.length + 3500));
      }
      row.classList.add("animated");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          clear();
          if (entry.isIntersecting) cycle();
          else { reset(); }
        });
      }, { threshold: 0.4 });
      io.observe(row);
    });
  })();

  // ---------- Contact form: show the chosen file name ----------
  (function () {
    var input = document.getElementById("attachment");
    var label = document.getElementById("attachment-name");
    if (!input || !label) return;
    var hint = label.textContent;
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (file && file.size > 10 * 1024 * 1024) {
        input.value = "";
        label.textContent = "The file is larger than 10 MB. Please choose a smaller file.";
        label.classList.remove("chosen");
        return;
      }
      label.textContent = file ? file.name : hint;
      label.classList.toggle("chosen", !!file);
    });
  })();

  // ---------- Contact form: the privacy tick is required ----------
  (function () {
    var box = document.getElementById("consent");
    if (!box) return;
    var label = box.closest("label");
    var msg = "Please tick to accept the privacy notice before sending.";
    function check() {
      box.setCustomValidity(box.checked ? "" : msg);
      if (box.checked) label.classList.remove("invalid");
    }
    check();
    box.addEventListener("change", check);
    box.addEventListener("invalid", function () { label.classList.add("invalid"); });
  })();

  // ---------- The six grounds open as dropdowns; links to a ground open it ----------
  (function () {
    function openFor(hash) {
      if (!hash) return;
      var el = document.getElementById(hash.slice(1));
      var d = el && (el.matches("details.ground") ? el : el.querySelector("details.ground"));
      if (d) d.open = true;
      for (var p = el && el.closest("details"); p; p = p.parentElement && p.parentElement.closest("details")) p.open = true;
    }
    openFor(location.hash);
    window.addEventListener("hashchange", function () { openFor(location.hash); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (a) openFor(a.getAttribute("href"));
    }, true);
  })();

  // ---------- Count how often each ground is opened (off until a GoatCounter code is set) ----------
  (function () {
    var GOATCOUNTER_CODE = ""; // e.g. "screentotreat" for https://screentotreat.goatcounter.com
    if (!GOATCOUNTER_CODE) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
    document.head.appendChild(s);
    document.querySelectorAll("details.ground").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open || !window.goatcounter || !window.goatcounter.count) return;
        window.goatcounter.count({ path: "open-ground-" + d.getAttribute("data-ground"), title: "Opened ground: " + d.getAttribute("data-ground"), event: true });
      });
    });
  })();

  // ---------- Bars grow to their final length when scrolled into view ----------
  (function () {
    var bars = document.querySelectorAll(".hbar-fill, .thr-fill, .target-bar span");
    if (!bars.length || !("IntersectionObserver" in window)) return;
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var group = entry.target.querySelectorAll("[data-final-width]");
        group.forEach(function (bar, i) {
          setTimeout(function () { bar.style.width = bar.getAttribute("data-final-width"); }, i * 120);
        });
      });
    }, { threshold: 0.4 });

    var containers = new Set();
    bars.forEach(function (bar) {
      var w = bar.style.width;
      if (!w) return;
      bar.setAttribute("data-final-width", w);
      bar.style.width = "0%";
      bar.classList.add("grow");
      containers.add(bar.closest("figure, .target-row") || bar.parentNode);
    });
    containers.forEach(function (c) { io.observe(c); });
  })();

  // ---------- Looping waffle animation (inequity) ----------
  (function () {
    var grid = document.querySelector(".waffle-grid");
    if (!grid || !("IntersectionObserver" in window)) return;
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;
    var on = Array.prototype.slice.call(grid.querySelectorAll(".on"));
    var timers = [], running = false;
    grid.classList.add("animated");

    function clear() { timers.forEach(clearTimeout); timers = []; }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

    function cycle() {
      on.forEach(function (c) { c.classList.remove("lit", "pulse"); c.style.animationDelay = ""; });
      grid.classList.remove("settled");
      // 1. Fill the 94 squares one by one
      on.forEach(function (c, i) { later(function () { c.classList.add("lit"); }, 200 + i * 16); });
      var filled = 200 + on.length * 16;
      // 2. A wave runs across the 94 squares, then the 6 empty squares fade back
      later(function () {
        grid.classList.add("settled");
        var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length || 10;
        on.forEach(function (c, i) {
          var row = Math.floor(i / cols), col = i % cols;
          c.style.animationDelay = ((row + col) * 45) + "ms";
          c.classList.add("pulse");
        });
      }, filled + 300);
      // 3. Hold, then repeat
      later(cycle, filled + 4200);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !running) { running = true; cycle(); }
        else if (!entry.isIntersecting && running) { running = false; clear(); }
      });
    }, { threshold: 0.3 });
    io.observe(grid);
  })();

  // ---------- Screening maps: constant fill loop showing 84% against 9% ----------
  (function () {
    var maps = document.querySelectorAll(".smap");
    if (!maps.length) return;
    var reduce = document.documentElement.getAttribute("data-motion") === "reduced";
    var setup = Array.prototype.map.call(maps, function (m) {
      var dots = Array.prototype.slice.call(m.querySelectorAll(".m-dot"));
      var rate = parseFloat(m.getAttribute("data-rate"));
      var n = Math.round(dots.length * rate / 100);
      return { dots: dots, n: n, rate: rate, pct: m.querySelector(".smap-pct") };
    });
    if (reduce || !("IntersectionObserver" in window)) {
      setup.forEach(function (s) { s.dots.slice(0, s.n).forEach(function (d) { d.classList.add("on"); }); });
      return;
    }
    var timers = [], running = false;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    var FILL = 2200, HOLD = 2600, CLEAR = 900;
    function cycle() {
      setup.forEach(function (s) {
        s.dots.forEach(function (d) { d.classList.remove("on"); });
        s.pct.textContent = "0%";
        var pick = shuffle(s.dots).slice(0, s.n);
        pick.forEach(function (d, i) { later(function () { d.classList.add("on"); }, (i / pick.length) * FILL * (s.rate / 84)); });
        var steps = 30;
        for (var k = 1; k <= steps; k++) (function (k) {
          later(function () { s.pct.textContent = Math.round(s.rate * k / steps) + "%"; }, (k / steps) * FILL * (s.rate / 84));
        })(k);
      });
      later(function () { setup.forEach(function (s) { s.dots.forEach(function (d) { d.classList.remove("on"); }); }); }, FILL + HOLD);
      later(cycle, FILL + HOLD + CLEAR);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !running) { running = true; cycle(); }
        else if (!e.isIntersecting && running) { running = false; timers.forEach(clearTimeout); timers = []; }
      });
    }, { threshold: 0.25 });
    io.observe(maps[0].closest("figure"));
  })();

  // ---------- Quick exit ----------
  // Leaves for a neutral site and replaces this page in the tab history,
  // so Back doesn't return here. It cannot erase browser history.
  var EXIT_URL = "https://www.google.com/search?q=weather";

  function quickExit() {
    try { document.body.innerHTML = ""; } catch (e) {}
    window.location.replace(EXIT_URL);
  }

  var exitButtons = document.querySelectorAll("[data-quick-exit]");
  exitButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      quickExit();
    });
  });
  if (exitButtons.length) {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") quickExit();
    });
  }
})();

/* Header becomes semi-translucent after scrolling */
(function () {
  var h = document.querySelector(".site-header");
  if (!h) return;
  function set() { h.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", set, { passive: true });
  set();
})();

/* Section menu under the header logo: hover on computers, tap on touch screens */
(function () {
  var w = document.querySelector(".logo-wrap");
  var headLogo = w && w.querySelector(".head-logo");
  var menu = w && w.querySelector(".site-nav");
  if (headLogo && menu) {
    var touch = window.matchMedia && window.matchMedia("(hover: none)");
    document.addEventListener("click", function (e) {
      if (!headLogo.contains(e.target) || !(touch && touch.matches)) return;
      if (!menu.classList.contains("open")) {
        e.preventDefault(); e.stopImmediatePropagation();
        menu.classList.add("open"); headLogo.setAttribute("aria-expanded", "true");
      } else {
        menu.classList.remove("open"); headLogo.setAttribute("aria-expanded", "false");
      }
    }, true);
  }
  if (!w) return;
  w.addEventListener("mouseleave", function () { w.classList.remove("closed"); });
  document.addEventListener("click", function (e) {
    var nav = document.querySelector(".site-nav"), t = document.querySelector(".head-logo");
    if (nav && nav.classList.contains("open") && !w.contains(e.target)) {
      nav.classList.remove("open"); if (t) t.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var nav = document.querySelector(".site-nav"), t = document.querySelector(".head-logo");
    if (nav) nav.classList.remove("open"); if (t) t.setAttribute("aria-expanded", "false");
    w.classList.add("closed"); setTimeout(function(){ w.classList.remove("closed"); }, 0);
  });
})();

/* Site search under Find: searches all text on this website, with typo tolerance */
(function () {
  var wrap = document.querySelector(".nav-wrap");
  var input = document.getElementById("site-search");
  var box = document.getElementById("search-results");
  if (!wrap || !input || !box) return;

  var LIMIT = 8;
  var index = null, vocab = null, vocabList = null;
  function clean(t) { return (t || "").replace(/\s+/g, " ").trim(); }

  // Character-by-character normalisation, so positions in the normalised text match the original
  function norm(t) {
    var out = "";
    for (var i = 0; i < t.length; i++) {
      var c = t[i], d = c.normalize ? c.normalize("NFD")[0] : c;
      d = d.toLowerCase();
      if (d.length !== 1) d = c;
      if (/[‐-―\-\/]/.test(d)) d = " ";
      else if (/[‘’ʼ`]/.test(d)) d = "'";
      else if (/[“”]/.test(d)) d = '"';
      out += d;
    }
    return out;
  }

  // Abbreviations and alternative names that appear on the site
  var SYN = {
    "hpv": ["human papillomavirus", "papillomavirus"],
    "human papillomavirus": ["hpv"],
    "papillomavirus": ["hpv"], "papilloma": ["hpv"], "papilloma virus": ["hpv"], "pap test": ["papanicolaou"],
    "cancer of the cervix": ["cervical cancer"], "precancerous lesions": ["pre cancerous lesions"],
    "who": ["world health organization", "world health assembly"],
    "pap": ["papanicolaou", "cytology"],
    "pap smear": ["papanicolaou", "cytology"],
    "smear": ["cytology", "papanicolaou"],
    "via": ["visual inspection with acetic acid"],
    "leep": ["large loop excision"], "lletz": ["large loop excision"],
    "cin": ["pre cancerous", "precancer"],
    "precancer": ["pre cancerous"], "precancerous": ["pre cancerous"],
    "gbv": ["gender based violence"],
    "mgh": ["massachusetts general hospital"],
    "lmic": ["low and middle income", "low income"], "lmics": ["low and middle income", "low income"],
    "hiv": ["human immunodeficiency virus"],
    "cervix": ["cervical"],
    "vaccine": ["vaccination"], "vaccines": ["vaccination"], "jab": ["vaccination"],
    "radiation": ["radiotherapy"], "chemo": ["chemotherapy"],
    "surgery": ["surgical"], "biopsy": ["biopsies"],
    "self test": ["self sampling", "self collected"], "self sample": ["self sampling"],
    "elimination": ["eliminate", "eliminating"],
    "90 70 90": ["90 70 90"], "907090": ["90 70 90"]
  };
  // American to British spellings used on this site
  var SPELL = [[/gynecolog/g, "gynaecolog"], [/behavior/g, "behaviour"], [/\bprogram\b/g, "programme"], [/\bprograms\b/g, "programmes"],
    [/organiz/g, "organis"], [/recogniz/g, "recognis"], [/anesthe/g, "anaesthe"], [/\bcenter/g, "centre"], [/hemorrh/g, "haemorrh"],
    [/\bcolor/g, "colour"], [/favor/g, "favour"], [/\bpediatric/g, "paediatric"], [/estrogen/g, "oestrogen"], [/\bfetal/g, "foetal"]];
  // Spellings the site itself uses in proper names, kept as alternatives
  function variants(w) {
    var v = [w];
    SPELL.forEach(function (p) { var x = w.replace(p[0], p[1]); if (v.indexOf(x) < 0) v.push(x); });
    if (w.length > 4 && /ies$/.test(w)) v.push(w.slice(0, -3) + "y");
    else if (w.length > 4 && /es$/.test(w)) v.push(w.slice(0, -2));
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) v.push(w.slice(0, -1));
    (SYN[w] || []).forEach(function (s) { if (v.indexOf(s) < 0) v.push(s); });
    return v;
  }

  function sectionTitle(el) {
    var block = el.closest(".page-block");
    var label = block && block.querySelector(".eyebrow");
    return label ? clean(label.textContent) : "";
  }
  function headingFor(el) {
    var pop = el.closest(".tl-pop");
    if (pop) { var pt = pop.querySelector(".tl-pop-title"); if (pt) return clean(pt.textContent); }
    var g = el.closest("details.ground");
    if (g) { var h = g.querySelector("summary h2, summary h3"); if (h) return clean(h.textContent); }
    var li = el.closest(".timeline > li");
    if (li) { var t = li.querySelector(".tl-title"); if (t && t !== el) return clean(t.textContent); }
    var node = el;
    while (node && node !== document.body) {
      var prev = node.previousElementSibling;
      while (prev) {
        if (/^H[1-4]$/.test(prev.tagName)) return clean(prev.textContent);
        var inner = prev.querySelectorAll && prev.querySelectorAll("h1,h2,h3,h4");
        if (inner && inner.length) return clean(inner[inner.length - 1].textContent);
        prev = prev.previousElementSibling;
      }
      node = node.parentElement;
      if (node && node.classList && node.classList.contains("page-block")) break;
    }
    return "";
  }
  var BREAK = ".tl-who, .lab-home, .lab-tag, .lab-name, .fig-num, .tl-title, .tl-text, .tl-pop-title, p, li, div, h1, h2, h3, h4, h5, summary, td, th, dt, dd, figcaption";
  function textOf(el) {
    var out = "", last = null, w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement, b = p && p.closest(BREAK);
      if (b && !el.contains(b)) b = el;
      if (last !== null && b !== last) out += " ";
      out += n.nodeValue; last = b;
    }
    return out;
  }
  function build() {
    index = []; vocab = {};
    var seen = [];
    var sel = "h1, h2, h3, h4, h5, p, li, figcaption, summary, blockquote, td, th, dt, dd, .stat-label, .lab-name, .lab-home, .tl-who";
    var skip = ".search-results, form, .visually-hidden, .read-time, .nav-time, [aria-hidden='true'], script, style, noscript";
    function add(el, text, weight) {
      text = clean(text);
      if (text.length < 2) return;
      var isHead = /^H[1-5]$/.test(el.tagName) || el.classList.contains("tl-title") || el.classList.contains("lab-name");
      seen.push(el);
      var n = norm(text);
      index.push({ el: el, text: text, lower: n, head: isHead, weight: weight || 0,
        section: sectionTitle(el), title: isHead ? text : headingFor(el) });
      (n.match(/[a-z0-9']{3,}/g) || []).forEach(function (w) { w = w.replace(/'s?$/, ""); vocab[w] = (vocab[w] || 0) + 1; });
    }
    document.querySelectorAll("main .page-block").forEach(function (block) {
      var low = (block.id === "figures" || block.id === "references" || block.id === "privacy" || block.id === "terms") ? 5 : 0;
      block.querySelectorAll("[role='img'][aria-label]").forEach(function (fig) {
        if (fig.closest(skip)) return;
        add(fig, fig.getAttribute("aria-label") + " " + textOf(fig), low);
      });
      block.querySelectorAll("img[alt]").forEach(function (img) { if (!img.closest(skip) && img.alt) add(img, img.alt, low + 2); });
      block.querySelectorAll(sel).forEach(function (el) {
        if (el.closest(skip)) return;
        if (el.tagName === "LI" && el.querySelector("p, li, details, .lab-name, .tl-who")) return;
        if (el.tagName === "SUMMARY" && el.querySelector(sel)) return;
        if (el.tagName === "P" && el.classList.contains("tl-pop-title")) return;
        if (el.tagName !== "FIGCAPTION" && !el.classList.contains("fig-label") && el.closest("[role='img']")) return;
        if (el.matches(".lab-home") && el.querySelector(".lab-home")) return;
        add(el, textOf(el), low);
      });
      // Any remaining text not inside an indexed element
      var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      var node, parents = [];
      while ((node = walker.nextNode())) {
        if (clean(node.nodeValue).length < 2) continue;
        var el = node.parentElement;
        if (!el || el.closest(skip) || el.closest("[role='img']")) continue;
        if (parents.indexOf(el) !== -1) continue;
        var inIndexed = false;
        for (var k = 0; k < seen.length; k++) if (seen[k] === el || seen[k].contains(el)) { inIndexed = true; break; }
        if (inIndexed) continue;
        parents.push(el);
        add(el, textOf(el), low);
      }
    });
    Object.keys(SYN).forEach(function (k) { if (k.indexOf(" ") < 0 && !vocab[k]) vocab[k] = 1; });
    vocabList = Object.keys(vocab);
  }

  // Damerau-Levenshtein distance with an early exit
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev2 = null, prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v; if (v < best) best = v;
      }
      if (best > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[b.length];
  }
  function allowance(w) { return w.length <= 3 ? 0 : w.length <= 5 ? 1 : w.length <= 9 ? 2 : 3; }
  // Closest words on the site to a word that matches nothing
  function corrections(w) {
    var max = allowance(w); if (!max) return [];
    var out = [];
    vocabList.forEach(function (v) {
      if (v[0] !== w[0] && v[1] !== w[1]) return;
      var d = dist(w, v, max);
      // Also treat the word as a prefix still being typed
      if (d > max && v.length > w.length) d = Math.min(d, dist(w, v.slice(0, w.length), max) + 0.5);
      if (d <= max) out.push({ w: v, d: d, f: vocab[v] });
    });
    out.sort(function (a, b) { return a.d - b.d || b.f - a.f || a.w.length - b.w.length; });
    return out.filter(function (o) { return o.d <= out[0].d; }).slice(0, 3).map(function (o) { return o.w; });
  }

  function matchesWord(lower, w) {
    var vs = variants(w);
    for (var i = 0; i < vs.length; i++) if (lower.indexOf(vs[i]) >= 0) return vs[i];
    return null;
  }
  function search(words, phrase) {
    var seenKey = {}, hits = [];
    index.forEach(function (it) {
      var used = [], score = it.weight + (it.head ? 0 : 10), first = 1e9;
      for (var i = 0; i < words.length; i++) {
        var m = matchesWord(it.lower, words[i]);
        if (!m) return;
        used.push(m);
        var at = it.lower.indexOf(m); if (at < first) first = at;
        if (m !== words[i]) score += 1;
        if (new RegExp("(^|[^a-z0-9])" + m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(it.lower)) score -= 1.5;
      }
      if (phrase && words.length > 1 && it.lower.indexOf(phrase) >= 0) score -= 4;
      var key = it.text.slice(0, 80);
      if (seenKey[key]) return; seenKey[key] = 1;
      hits.push({ it: it, score: score + first / 1000 + it.text.length / 20000, used: used });
    });
    hits.sort(function (a, b) { return a.score - b.score; });
    return hits;
  }

  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function snippet(it, terms) {
    var text = it.text, lower = it.lower, ranges = [];
    terms.forEach(function (t) {
      var from = 0, at;
      while (t && (at = lower.indexOf(t, from)) >= 0) { ranges.push([at, at + t.length]); from = at + t.length; }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var first = ranges.length ? ranges[0][0] : 0;
    var start = Math.max(0, first - 50), end = Math.min(text.length, first + 120);
    var out = start > 0 ? "…" : "", pos = start;
    ranges.forEach(function (r) {
      if (r[1] <= pos || r[0] >= end) return;
      var a = Math.max(r[0], pos), b = Math.min(r[1], end);
      out += esc(text.slice(pos, a)) + "<mark>" + esc(text.slice(a, b)) + "</mark>"; pos = b;
    });
    return out + esc(text.slice(pos, end)) + (end < text.length ? "…" : "");
  }

  var results = [], active = -1, shown = LIMIT, lastQ = "";
  function hitHtml(h, i) {
    var it = h.it;
    var meta = [it.section, it.head ? "" : it.title].filter(Boolean).filter(function (v, j, a) { return a.indexOf(v) === j; }).join(" · ");
    return '<button type="button" class="search-hit" role="option" data-i="' + i + '">' +
      (meta ? '<span class="search-where">' + esc(meta) + "</span>" : "") +
      '<span class="search-text">' + snippet(it, h.used) + "</span></button>";
  }
  function suggestHtml(list, label) {
    return '<p class="search-suggest">' + label + " " + list.map(function (s) {
      return '<button type="button" class="search-sugg" data-q="' + esc(s) + '">' + esc(s) + "</button>";
    }).join(" ") + "</p>";
  }
  function render(q, keepShown) {
    lastQ = q;
    var nq = norm(q).replace(/["']/g, " ");
    var words = nq.split(/\s+/).filter(Boolean);
    if (!words.length) { wrap.classList.remove("searching"); box.innerHTML = ""; input.setAttribute("aria-expanded", "false"); return; }
    if (!index) build();
    if (!keepShown) shown = LIMIT;
    wrap.classList.add("searching");
    input.setAttribute("aria-expanded", "true");
    var phrase = words.join(" ");
    // Multi-word abbreviations such as "pap smear" or "self test"
    if (SYN[phrase] && words.length > 1) words = [phrase];
    var hits = search(words, phrase), head = "";

    // Correct any word that matches nothing on the site
    var fixed = words.slice(), changed = false, alts = [];
    words.forEach(function (w, i) {
      if (vocabHas(w)) return;
      var c = corrections(w);
      if (c.length) { fixed[i] = c[0]; changed = true; c.slice(1).forEach(function (x) { var a = words.slice(); a[i] = x; alts.push(a.join(" ")); }); }
    });
    if (!hits.length && changed) {
      var fixedHits = search(fixed, fixed.join(" "));
      if (fixedHits.length) {
        hits = fixedHits;
        head = '<p class="search-note">Showing results for <button type="button" class="search-sugg is-current" data-q="' + esc(fixed.join(" ")) + '">' + esc(fixed.join(" ")) + "</button></p>";
        alts = alts.filter(function (a) { return search(a.split(" "), a).length; });
        if (alts.length) head += suggestHtml(alts.slice(0, 2), "Or try");
      }
    } else if (hits.length && changed && hits.length < 3) {
      var alt = fixed.join(" ");
      if (search(fixed, alt).length > hits.length) head = suggestHtml([alt], "Did you mean");
    }

    results = hits.slice(0, shown).map(function (h) { return h.it; });
    active = -1;
    if (!hits.length) {
      box.innerHTML = '<p class="search-empty">No matches on this site.</p>' +
        suggestHtml(["HPV", "screening", "treatment", "90-70-90", "self-sampling"], "Try");
      return;
    }
    var count = '<p class="search-count">' + hits.length + (hits.length === 1 ? " result" : " results") + "</p>";
    box.innerHTML = head + count + hits.slice(0, shown).map(hitHtml).join("") +
      (hits.length > shown ? '<button type="button" class="search-all">Show all ' + hits.length + " results</button>" : "");
  }
  function vocabHas(w) {
    var vs = variants(w);
    for (var i = 0; i < vs.length; i++) {
      if (vocab[vs[i]]) return true;
      for (var k = 0; k < index.length; k++) if (index[k].lower.indexOf(vs[i]) >= 0) return true;
    }
    return false;
  }
  function go(i) {
    var it = results[i]; if (!it) return;
    var el = it.el, pop = el.closest(".tl-pop"), popBtn = null;
    if (pop) { popBtn = document.querySelector('button.tl-num[aria-controls="' + pop.id + '"]'); }
    var anc = popBtn || el;
    for (var d = anc.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    var folded = anc.closest(".tl-folded");
    if (folded) { var fb = document.querySelector('button.tl-more[data-fold="' + folded.id + '"]'); if (fb) fb.click(); else folded.classList.remove("tl-folded"); }
    var rc = el.closest(".res-collapsed");
    if (rc) { var rt = rc.querySelector(".res-toggle"); if (rt) rt.click(); }
    var pf = el.closest(".is-folded");
    if (pf) { var pb = pf.querySelector("button.tl-more"); if (pb) pb.click(); else pf.classList.remove("is-folded"); }
    var target = popBtn ? popBtn.closest("li") : el;
    var h = document.querySelector(".site-header");
    var y = target.getBoundingClientRect().top + window.pageYOffset - (h ? h.getBoundingClientRect().height : 0) - 24;
    var reduce = document.documentElement.getAttribute("data-motion") === "reduced";
    window.scrollTo({ top: y, behavior: reduce ? "instant" : "smooth" });
    setTimeout(function () {
      if (popBtn && popBtn.getAttribute("aria-expanded") !== "true") popBtn.click();
      el.classList.remove("search-flash"); void el.offsetWidth; el.classList.add("search-flash");
    }, 0);
    input.value = ""; render(""); input.blur();
    wrap.classList.add("closed");
  }
  function setActive(n) {
    var btns = box.querySelectorAll(".search-hit");
    if (!btns.length) return;
    active = (n + btns.length) % btns.length;
    btns.forEach(function (b, j) { b.classList.toggle("active", j === active); b.setAttribute("aria-selected", j === active ? "true" : "false"); });
    btns[active].scrollIntoView({ block: "nearest" });
  }
  input.addEventListener("input", function () { wrap.classList.remove("closed"); render(input.value); });
  input.addEventListener("focus", function () { wrap.classList.remove("closed"); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); go(active >= 0 ? active : 0); }
    else if (e.key === "Escape") { input.value = ""; render(""); input.blur(); }
  });
  box.addEventListener("mousedown", function (e) { e.preventDefault(); });
  box.addEventListener("click", function (e) {
    var s = e.target.closest(".search-sugg");
    if (s) { input.value = s.getAttribute("data-q"); render(input.value); input.focus(); return; }
    if (e.target.closest(".search-all")) { shown = 1e6; render(lastQ, true); input.focus(); return; }
    var b = e.target.closest(".search-hit"); if (b) go(+b.getAttribute("data-i"));
  });
  wrap.addEventListener("mouseleave", function () { if (document.activeElement !== input) wrap.classList.remove("closed"); });
  window.__siteSearch = function (q) { if (!index) build(); return { count: index.length, run: function () { render(q); return box.innerText; } }.run(); };
})();

/* Get involved buttons preselect the matching contact topic */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[data-topic]");
  var sel = document.getElementById("topic");
  if (a && sel) sel.value = a.getAttribute("data-topic");
});

/* Back to top button */
(function () {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "to-top";
  b.setAttribute("aria-label", "Back to top");
  b.innerHTML = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><polygon points="16,14 6,24 7.4,25.4 16,16.8 24.6,25.4 26,24" fill="currentColor"/><rect x="4" y="8" width="24" height="2" fill="currentColor"/></svg>';
  b.insertAdjacentHTML("afterbegin", '<svg class="to-top-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="ring-track" cx="50" cy="50" r="46"/><circle class="ring-fill" cx="50" cy="50" r="46" pathLength="100"/></svg>');
  document.body.appendChild(b);
  var fill = b.querySelector(".ring-fill");
  function set() {
    b.classList.toggle("on", window.scrollY > window.innerHeight);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    fill.style.strokeDashoffset = (100 - p * 100).toFixed(2);
  }
  window.addEventListener("resize", set, { passive: true });
  window.addEventListener("scroll", set, { passive: true });
  set();
  b.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: (document.documentElement.getAttribute("data-motion") === "reduced" ? "instant" : "smooth") });
    b.blur();
  });
})();

/* Chat bubbles: sent one after the other, then delivered, then (if set) seen */
(function () {
  var heads = document.querySelectorAll("h1.chat, div.chat");
  if (!heads.length) return;
  document.documentElement.classList.add("js");
  heads.forEach(function (h) {
    var bubbles = h.querySelectorAll(".bubble");
    var status = h.nextElementSibling && h.nextElementSibling.classList.contains("chat-seen") ? h.nextElementSibling : null;
    var finalText = status ? status.textContent.trim() : "";
    var played = false;
    function play() {
      if (played) return; played = true;
      if (document.documentElement.getAttribute("data-motion") === "reduced") {
        bubbles.forEach(function (b) { b.classList.add("sent"); });
        if (status) { status.textContent = finalText; status.classList.add("on"); }
        return;
      }
      var t = 250;
      bubbles.forEach(function (b, i) {
        setTimeout(function () { b.classList.add("sent"); }, t);
        if (i < bubbles.length - 1) t += 1350;
      });
      t += 650;
      setTimeout(function () { if (status) { status.textContent = "Delivered"; status.classList.add("on"); } }, t);
      if (status && finalText !== "Delivered") {
        t += 1750;
        setTimeout(function () {
          status.classList.remove("on");
          setTimeout(function () { status.textContent = finalText; status.classList.add("on"); }, 250);
        }, t);
      }
    }
    if (!("IntersectionObserver" in window)) { play(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: 0.6 });
    io.observe(h);
  });
})();

/* Current section name beside the header logo */
(function () {
  var box = document.querySelector(".current-section");
  var nameEl = box && box.querySelector(".cs-name");
  if (!box || !nameEl) return;
  var labels = {};
  (typeof NAV !== "undefined" ? NAV : []).forEach(function (n) { labels[n.href.slice(1)] = n.label; });
  document.querySelectorAll(".site-nav a[href^='#']").forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    if (!labels[id] && a.textContent.trim()) labels[id] = a.textContent.trim();
  });
  labels.privacy = labels.privacy || "Privacy Notice";
  labels.terms = labels.terms || "Terms of Use";
  var blocks = Array.prototype.slice.call(document.querySelectorAll("main .page-block[id]"));
  var current = null, timer = null, ticking = false;
  function pick() {
    ticking = false;
    var header = document.querySelector(".site-header");
    var line = (header ? header.getBoundingClientRect().bottom : 0) + window.innerHeight * 0.25;
    var id = null;
    blocks.forEach(function (b) { if (b.getBoundingClientRect().top <= line) id = b.id; });
    var label = id && id !== "home" ? labels[id] || "" : "";
    if (label === current) return;
    current = label;
    box.classList.remove("on");
    clearTimeout(timer);
    timer = setTimeout(function () {
      nameEl.textContent = label;
      if (label) box.classList.add("on");
    }, 180);
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }, { passive: true });
  window.addEventListener("resize", pick);
  pick();
})();

/* Copy citation button */
document.addEventListener("click", function (e) {
  var btn = e.target.closest && e.target.closest(".copy-cite");
  if (!btn) return;
  var src = document.getElementById(btn.getAttribute("data-copy"));
  if (!src) return;
  var text = src.textContent.trim();
  function done() {
    btn.textContent = "Copied";
    btn.classList.add("done");
    setTimeout(function () { btn.textContent = "Copy citation"; btn.classList.remove("done"); }, 2000);
  }
  function fallback() {
    var t = document.createElement("textarea");
    t.value = text; t.setAttribute("readonly", ""); t.style.position = "absolute"; t.style.left = "-9999px";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); done(); } catch (err) {}
    document.body.removeChild(t);
  }
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else { fallback(); }
});

/* Elimination goal chart animation */
(function () {
  var charts = document.querySelectorAll(".goal-chart");
  if (!charts.length) return;
  if (!("IntersectionObserver" in window)) { charts.forEach(function (c) { c.classList.add("play"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("play"); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  charts.forEach(function (c) { io.observe(c); });
})();

/* Night mode and colour-accessible palette toggles */
(function () {
  var root = document.documentElement;
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var moon = '<svg class="when-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var sun = '<svg class="when-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>';
  var eye = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 9v6" /></svg>';
  var undoIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4.5 9.5L9 5"/><path d="M4.5 9.5H14a5 5 0 0 1 0 10h-3"/></svg>';
  var still = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M6.6 17.4L17.4 6.6"/></svg>';
  var chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
  var box = document.createElement("div");
  box.className = "tools";
  box.innerHTML =
    '<button type="button" class="tool-btn" id="toggle-motion" aria-pressed="false" aria-label="Reduce motion" title="Reduce motion">' + still + '</button>' +
    '<button type="button" class="tool-btn" id="toggle-theme" aria-pressed="false" aria-label="Night mode" title="Night mode">' + moon + sun + '</button>' +
    '<button type="button" class="tool-btn" id="toggle-palette" aria-pressed="false" aria-label="Colour-accessible palette" title="Colour-accessible palette">' + eye + '</button>' +
    '<button type="button" class="tool-btn" id="undo-jump" aria-label="Back to where you were" title="Back to where you were" disabled>' + undoIcon + '</button>' +
    '<button type="button" class="tool-btn" id="section-top" aria-label="Go to top of section" title="Go to top of section">' + chev + '</button>';
  document.body.appendChild(box);
  var tBtn = document.getElementById("toggle-theme"), pBtn = document.getElementById("toggle-palette");
  var mBtn = document.getElementById("toggle-motion");
  function sync() {
    tBtn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark" ? "true" : "false");
    pBtn.setAttribute("aria-pressed", root.getAttribute("data-palette") === "cvd" ? "true" : "false");
    mBtn.setAttribute("aria-pressed", root.getAttribute("data-motion") === "reduced" ? "true" : "false");
  }
  function animate() { root.classList.add("theme-anim"); setTimeout(function () { root.classList.remove("theme-anim"); }, 400); }
  tBtn.addEventListener("click", function () {
    animate();
    var dark = root.getAttribute("data-theme") !== "dark";
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    save("s2t-theme", dark ? "dark" : "light"); sync();
  });
  pBtn.addEventListener("click", function () {
    animate();
    var on = root.getAttribute("data-palette") !== "cvd";
    if (on) root.setAttribute("data-palette", "cvd"); else root.removeAttribute("data-palette");
    save("s2t-palette", on ? "cvd" : "default"); sync();
  });
  mBtn.addEventListener("click", function () {
    var on = root.getAttribute("data-motion") !== "reduced";
    if (on) root.setAttribute("data-motion", "reduced"); else root.removeAttribute("data-motion");
    save("s2t-motion", on ? "reduced" : "full"); sync();
    try { document.dispatchEvent(new CustomEvent("s2t-motion", { detail: { reduced: on } })); } catch (e) {}
  });
  sync();
  // Go to the top of the current section, or the previous one if already there
  document.getElementById("section-top").addEventListener("click", function () {
    var h = document.querySelector(".site-header");
    var off = (h ? h.getBoundingClientRect().height : 0) + 8;
    var blocks = Array.prototype.slice.call(document.querySelectorAll("main .page-block"));
    var target = null;
    for (var i = blocks.length - 1; i >= 0; i--) {
      var top = blocks[i].getBoundingClientRect().top + window.pageYOffset - off;
      if (top < window.pageYOffset - 40) { target = top; break; }
    }
    window.scrollTo({ top: Math.max(0, target === null ? 0 : target), behavior: (document.documentElement.getAttribute("data-motion") === "reduced" ? "instant" : "smooth") });
    this.blur();
  });
})();

// ---------- Estimated reading time under each section title ----------
(function () {
  var WPM = 200;
  document.querySelectorAll("main .page-block").forEach(function (block) {
    var eyebrow = block.querySelector(".page-header .eyebrow");
    if (!eyebrow || block.querySelector(".read-time")) return;
    if (["about", "resources", "get-involved", "contact", "references", "figures", "privacy", "terms"].indexOf(block.id) !== -1) return;
    var copy = block.cloneNode(true);
    copy.querySelectorAll("script, style, svg, [aria-hidden='true'], .read-time, .eyebrow, .cite, .fig-label, button").forEach(function (n) { n.remove(); });
    var words = (copy.textContent || "").trim().split(/\s+/).filter(function (w) { return /[A-Za-z0-9]/.test(w); }).length;
    var mins = Math.max(1, Math.round(words / WPM));
    var p = document.createElement("p");
    p.className = "read-time";
    p.textContent = mins + "-minute read";
    eyebrow.insertAdjacentElement("afterend", p);
    document.querySelectorAll('.site-nav a[href="#' + block.id + '"]').forEach(function (link) {
      if (link.querySelector(".nav-time")) return;
      var t = document.createElement("span");
      t.className = "nav-time";
      t.textContent = " · " + mins + "-minute";
      link.appendChild(t);
    });
  });
})();

// ---------- Link in-text citations to the reference list ----------
(function () {
  var list = document.querySelector(".ref-list");
  if (!list) return;
  var ALIAS = { "who": "world health organization" };
  function norm(t) { return (t || "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim(); }
  var refs = [];
  list.querySelectorAll(":scope > li").forEach(function (li, i) {
    var txt = li.textContent.replace(/\s+/g, " ").trim();
    var m = txt.match(/^(.*?)\s\((\d{4}[a-z]?|n\.d\.[a-z]?)\)/);
    if (!m) return;
    li.id = li.id || "ref-" + (i + 1);
    refs.push({ li: li, authors: norm(m[1]), year: m[2].toLowerCase() });
  });
  function find(author, year) {
    var full = norm(author);
    for (var j = 0; j < refs.length; j++) if (refs[j].year === year.toLowerCase() && refs[j].authors.indexOf(full) === 0) return refs[j].li;
    var a = full.replace(/ et al\.?$/, "").replace(/ and .*$/, "");
    a = ALIAS[a] || a;
    year = year.toLowerCase();
    for (var k = 0; k < refs.length; k++) {
      var r = refs[k];
      if (r.year !== year) continue;
      if (r.authors.indexOf(a) === 0) return r.li;
    }
    return null;
  }
  window.__unmatchedCites = [];
  document.querySelectorAll("main .cite").forEach(function (span) {
    if (span.closest(".ref-list")) return;
    var raw = span.textContent.trim();
    var inner = raw.replace(/^\(/, "").replace(/\)$/, "");
    var parts = inner.split(/;\s*/);
    var lastAuthor = "";
    var html = parts.map(function (part) {
      var m = part.match(/^(.*?),?\s*(\d{4}[a-z]?|n\.d\.[a-z]?)$/);
      if (!m) { window.__unmatchedCites.push(part); return part; }
      var author = m[1].replace(/,\s*$/, "").trim() || lastAuthor;
      lastAuthor = author;
      var li = find(author, m[2]);
      if (!li) { window.__unmatchedCites.push(part); return part; }
      return '<a class="cite-link" href="#' + li.id + '">' + part + "</a>";
    }).join("; ");
    span.innerHTML = (raw.charAt(0) === "(" ? "(" : "") + html + (raw.slice(-1) === ")" ? ")" : "");
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.cite-link");
    if (!a) return;
    var li = document.getElementById(a.getAttribute("href").slice(1));
    if (!li) return;
    e.preventDefault();
    var d = li.closest("details");
    if (d && !d.open) d.open = true;
    var h = document.querySelector(".site-header");
    var off = (h ? h.getBoundingClientRect().height : 0) + 24;
    window.scrollTo({ top: li.getBoundingClientRect().top + window.pageYOffset - off, behavior: (document.documentElement.getAttribute("data-motion") === "reduced" ? "instant" : "smooth") });
    li.classList.remove("ref-flash");
    setTimeout(function () { void li.offsetWidth; li.classList.add("ref-flash"); }, 450);
    setTimeout(function () { li.classList.remove("ref-flash"); }, 2400);
  });

  /* Reference bubble on hover or keyboard focus */
  var bubble = document.createElement("div");
  bubble.className = "ref-bubble";
  bubble.setAttribute("role", "tooltip");
  bubble.id = "ref-bubble";
  document.body.appendChild(bubble);
  var current = null;
  function showBubble(a) {
    var li = document.getElementById(a.getAttribute("href").slice(1));
    if (!li) return;
    current = a;
    bubble.innerHTML = li.innerHTML;
    a.setAttribute("aria-describedby", "ref-bubble");
    bubble.classList.add("show");
    var r = a.getBoundingClientRect(), bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(12, r.left + r.width / 2 - bw / 2), vw - bw - 12);
    var top = r.top - bh - 10;
    var below = top < 70;
    if (below) top = r.bottom + 10;
    if (top + bh > vh - 8 && !below) top = Math.max(8, vh - bh - 8);
    bubble.style.left = left + "px";
    bubble.style.top = top + "px";
  }
  function hideBubble() {
    if (current) current.removeAttribute("aria-describedby");
    current = null;
    bubble.classList.remove("show");
  }
  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  if (canHover) {
    document.addEventListener("mouseover", function (e) {
      var a = e.target.closest && e.target.closest("a.cite-link");
      if (a && a !== current) showBubble(a);
    });
    document.addEventListener("mouseout", function (e) {
      var a = e.target.closest && e.target.closest("a.cite-link");
      if (a && !(e.relatedTarget && a.contains(e.relatedTarget))) hideBubble();
    });
  }
  document.addEventListener("focusin", function (e) {
    var a = e.target.closest && e.target.closest("a.cite-link");
    if (a) showBubble(a);
  });
  document.addEventListener("focusout", function (e) {
    if (e.target.closest && e.target.closest("a.cite-link")) hideBubble();
  });
  window.addEventListener("scroll", hideBubble, { passive: true });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a.cite-link")) hideBubble();
  });
})();

// ---------- Undo the last jump: return to where the reader was ----------
(function () {
  var btn = document.getElementById("undo-jump");
  if (!btn) return;
  var stack = [];
  function sync() { btn.disabled = stack.length === 0; }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest('a[href^="#"], #section-top, .to-top, .search-hit, a.cite-link');
    if (!t || t.id === "undo-jump") return;
    var y = window.pageYOffset;
    if (!stack.length || Math.abs(stack[stack.length - 1] - y) > 4) stack.push(y);
    if (stack.length > 50) stack.shift();
    sync();
  }, true);
  btn.addEventListener("click", function () {
    if (!stack.length) return;
    var y = stack.pop();
    window.scrollTo({ top: y, behavior: (document.documentElement.getAttribute("data-motion") === "reduced" ? "instant" : "smooth") });
    sync();
    this.blur();
  });
  sync();
})();

// ---------- Quick tooltips for the floating buttons ----------
(function () {
  document.querySelectorAll(".tools .tool-btn, .to-top").forEach(function (b) {
    var tip = b.getAttribute("title") || b.getAttribute("aria-label");
    if (!tip) return;
    b.setAttribute("data-tip", tip);
    b.removeAttribute("title");
  });
  var undo = document.getElementById("undo-jump");
  if (undo) {
    var sync = function () { undo.setAttribute("data-tip", undo.disabled ? "Nothing to go back to yet" : "Back to where you were"); };
    new MutationObserver(sync).observe(undo, { attributes: true, attributeFilter: ["disabled"] });
    sync();
  }
})();

// ---------- Logo dots bounce every 3 seconds while the reader is on the site ----------
(function () {
  var logo = document.querySelector(".head-logo");
  if (!logo) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var timer = null;
  function bounce() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") return;
    logo.classList.remove("dots-bounce");
    void logo.offsetWidth;
    logo.classList.add("dots-bounce");
  }
  function start() { if (!timer) timer = setInterval(bounce, 3000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } logo.classList.remove("dots-bounce"); }
  setTimeout(function () {
    logo.classList.add("dots-ready");
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  }, 3600);
})();


// ---------- About headline typed as if by a person ----------
(function () {
  var h = document.querySelector("#about h1.about-question");
  if (!h || !("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var lines = ["A test is half a step.", "Care must follow."];
  h.setAttribute("aria-label", lines.join(" "));
  h.innerHTML = "";
  var chars = [], starts = [];
  lines.forEach(function (line, li) {
    var wrap = document.createElement("span");
    wrap.className = "tw-line"; wrap.setAttribute("aria-hidden", "true");
    starts.push(chars.length);
    line.split("").forEach(function (c) {
      var s = document.createElement("span");
      s.className = "tw-ch"; s.textContent = c;
      wrap.appendChild(s); chars.push(s);
    });
    h.appendChild(wrap);
    if (li < lines.length - 1) h.appendChild(document.createElement("br"));
  });
  var caret = document.createElement("span");
  caret.className = "tw-caret"; caret.setAttribute("aria-hidden", "true");
  var run = 0, playing = false, shown = false;
  function placeAfter(i) {
    var el = chars[i];
    el.parentNode.insertBefore(caret, el.nextSibling);
  }
  function placeAtLineStart(li) {
    var first = chars[starts[li]];
    first.parentNode.insertBefore(caret, first);
  }
  function reset() {
    run++; playing = false;
    chars.forEach(function (c) { c.classList.remove("on"); });
    caret.classList.remove("done"); placeAtLineStart(0);
  }
  function delayFor(c, line) {
    if (line === 0) {
      var f = 16 + Math.random() * 22;
      if (c === " ") f += 10 + Math.random() * 20;
      if (/[,.?]/.test(c)) f += 60;
      return f;
    }
    var d = 55 + Math.random() * 75;
    if (c === " ") d += 25 + Math.random() * 60;
    if (/[,.?]/.test(c)) d += 120 + Math.random() * 120;
    if (Math.random() < 0.06) d += 180 + Math.random() * 220;
    return d;
  }
  function showAll() {
    run++; playing = false; shown = true;
    chars.forEach(function (c) { c.classList.add("on"); });
    caret.classList.add("done");
  }
  document.addEventListener("s2t-motion", function (e) { if (e.detail && e.detail.reduced) showAll(); });
  function play() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") { showAll(); return; }
    reset(); playing = true; shown = true;
    var my = run, i = 0;
    caret.classList.remove("idle");
    function step() {
      if (my !== run) return;
      if (i >= chars.length) {
        playing = false; caret.classList.add("idle");
        setTimeout(function () { if (my === run) caret.classList.add("done"); }, 2600);
        return;
      }
      if (i === starts[1]) {
        caret.classList.add("idle");
        setTimeout(function () {
          if (my !== run) return;
          placeAtLineStart(1); caret.classList.remove("idle");
          setTimeout(type, 420);
        }, 1100);
        return;
      }
      type();
    }
    function type() {
      if (my !== run) return;
      var c = chars[i]; c.classList.add("on"); placeAfter(i);
      var slowFrom = starts[1];
      var d = delayFor(c.textContent, i < slowFrom ? 0 : 1);
      i++;
      setTimeout(step, d);
    }
    caret.classList.add("idle");
    setTimeout(function () { if (my === run) { caret.classList.remove("idle"); type(); } }, 650);
  }
  reset();
  new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio >= 0.6) { if (!playing && !shown) play(); }
      else if (!e.isIntersecting && !(document.documentElement.getAttribute("data-motion") === "reduced")) { shown = false; reset(); }
    });
  }, { threshold: [0, 0.6, 1] }).observe(h);
})();

// ---------- Reference count, kept in step with the list ----------
(function () {
  var sum = document.getElementById("reference-list");
  var n = document.querySelectorAll(".ref-list > li").length;
  if (sum && n) sum.textContent = "Reference List (" + n + ")";
})();

// ---------- Project Progress: See more / See less ----------
(function () {
  var list = document.getElementById("progress-list");
  var btn = list && list.querySelector(".tl-more");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var open = list.classList.toggle("is-folded") === false;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "See less" : "See more";
  });
})();

// ---------- Pathway: component cards on hover, pinned on click ----------
(function () {
  var nums = Array.prototype.slice.call(document.querySelectorAll(".timeline button.tl-num"));
  if (!nums.length) return;
  function close(except) {
    nums.forEach(function (b) {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      var p = document.getElementById(b.getAttribute("aria-controls"));
      if (p) p.classList.remove("is-pinned");
    });
  }
  function place(b) {
    var p = document.getElementById(b.getAttribute("aria-controls"));
    var li = b.closest("li");
    if (!p || !li) return;
    var r = li.getBoundingClientRect(), z = (r.width && li.offsetWidth) ? r.width / li.offsetWidth : 1;
    var room = r.left / z - 40;
    p.classList.remove("at-left", "as-sheet", "as-inline", "as-window", "as-overlay");
    p.style.width = "";
    p._home = b;
    var side = sideRoom(b);
    if (side >= 200) {
      if (p.parentNode !== document.body) document.body.appendChild(p);
      p.classList.add("as-window"); p.style.width = Math.min(side, 380) + "px";
    } else {
      var anchor = li.querySelector(".tl-text") || li.querySelector(".tl-title");
      if (anchor && p.previousElementSibling !== anchor) anchor.insertAdjacentElement("afterend", p);
      p.classList.add("as-inline");
    }
  }
  function sideRoom(b) { var n = b.getBoundingClientRect(), z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1; var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; return (n.left - 1.25 * rem * z - 16 * z) / z; }
  function roomy(b) { return sideRoom(b) >= 200; }
  document.querySelectorAll(".timeline .tl-pop").forEach(function (p) {
    new MutationObserver(function () {
      if (!p.classList.contains("is-pinned") && !p.classList.contains("is-hover") && p._home && p.previousElementSibling !== p._home) {
        p._home.insertAdjacentElement("afterend", p);
      }
    }).observe(p, { attributes: true, attributeFilter: ["class"] });
  });
  document.querySelectorAll(".timeline .tl-pop").forEach(function (p) {
    if (p.querySelector(".tl-pop-close")) return;
    var x = document.createElement("button");
    x.type = "button"; x.className = "tl-pop-close"; x.setAttribute("aria-label", "Close"); x.innerHTML = "&times;";
    x.addEventListener("click", function (e) { e.stopPropagation(); p.classList.remove("is-hover"); close(null); });
    p.insertBefore(x, p.firstChild);
  });
  nums.forEach(function (b) {
    b.addEventListener("mouseenter", function () { if (!roomy(b)) return; place(b); var p = document.getElementById(b.getAttribute("aria-controls")); if (p) p.classList.add("is-hover"); });
    b.addEventListener("mouseleave", function () { var p = document.getElementById(b.getAttribute("aria-controls")); if (p) setTimeout(function () { if (!p.matches(":hover")) p.classList.remove("is-hover"); }, 120); });
    b.addEventListener("focus", function () { place(b); });
  });
  window.addEventListener("resize", function () { nums.forEach(function (b) { if (b.getAttribute("aria-expanded") === "true") place(b); }); });
  nums.forEach(function (b) {
    b.addEventListener("click", function (e) {
      place(b);
      e.stopPropagation();
      var p = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") !== "true";
      close(b);
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (p) p.classList.toggle("is-pinned", open);
    });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".tl-pop")) close(null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(null); });
})();

// ---------- "See more" folds (any button.tl-more with data-fold) ----------
(function () {
  document.querySelectorAll("button.tl-more[data-fold]").forEach(function (btn) {
    var list = document.getElementById(btn.getAttribute("data-fold"));
    if (!list) return;
    btn.addEventListener("click", function () {
      var open = list.classList.toggle("tl-folded") === false;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "See less" : "See more";
    });
  });
})();

// ---------- Pathway overview stays open ----------
(function () {
  document.querySelectorAll("details.is-static").forEach(function (d) {
    d.open = true;
    var s = d.querySelector(":scope > summary");
    if (s) { s.setAttribute("tabindex", "-1"); s.addEventListener("click", function (e) { if (!e.target.closest("a")) e.preventDefault(); }); }
    d.addEventListener("toggle", function () { if (!d.open) d.open = true; });
  });
})();
document.querySelectorAll(".tl-pop").forEach(function (p) { p.addEventListener("mouseleave", function () { p.classList.remove("is-hover"); }); });

// ---------- Landing statement: both lines share one size; the second line wraps to two lines at most ----------
(function () {
  var h = document.querySelector(".statement");
  var top = h && h.querySelector("span:not(.quiet)"), q = h && h.querySelector(".quiet");
  if (!top || !q) return;
  function lines(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = {}; Array.prototype.forEach.call(r.getClientRects(), function (x) { s[Math.round(x.top)] = 1; });
    return Object.keys(s).length;
  }
  function fit() {
    q.style.fontSize = top.style.fontSize = "";
    var size = parseFloat(getComputedStyle(q).fontSize);
    for (var i = 0; i < 40; i++) {
      q.style.fontSize = top.style.fontSize = size + "px";
      if (lines(top) <= 1 && lines(q) <= 2) break;
      size = Math.floor(size * 0.96 * 10) / 10;
    }
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
})();

// ---------- Resources: print one subsection with its full references ----------
(function () {
  var groups = document.querySelectorAll("#resources .res-group");
  if (!groups.length) return;
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="1.5"/><path d="M6 14h12v7H6z"/></svg>';
  var SITE = "https://dawnp0h.github.io/screen2treat/#resources";
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function build(group) {
    var title = group.querySelector("h3").textContent.trim();
    var clone = group.cloneNode(true);
    clone.querySelectorAll(".res-print, .res-toggle").forEach(function (b) { b.remove(); });
    clone.classList.remove("res-collapsed");
    // Full references for the citations in this subsection only, in reference-list order
    var all = Array.prototype.slice.call(document.querySelectorAll(".ref-list > li"));
    var found = [], missing = [];
    group.querySelectorAll(".cite").forEach(function (span) {
      var parts = span.textContent.replace(/^\(|\)$/g, "").split(/;\s*/);
      var links = span.querySelectorAll("a.cite-link");
      links.forEach(function (a) {
        var li = document.getElementById(a.getAttribute("href").slice(1));
        if (li && found.indexOf(li) === -1) found.push(li);
      });
      if (links.length < parts.length) parts.forEach(function (p) {
        var linked = Array.prototype.some.call(links, function (a) { return a.textContent.trim() === p.trim(); });
        if (!linked && missing.indexOf(p) === -1) missing.push(p.trim());
      });
    });
    found.sort(function (a, b) { return all.indexOf(a) - all.indexOf(b); });
    var refs = found.map(function (li) { return "<li>" + li.innerHTML + "</li>"; }).join("") +
      missing.map(function (p) { return "<li>" + esc(p) + ". Reference not found.</li>"; }).join("");
    var date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    var sheet = document.createElement("div");
    sheet.id = "print-sheet";
    sheet.innerHTML =
      '<header class="ps-head"><span class="ps-site">Screen to Treat<span class="ps-dots" aria-hidden="true"><i></i><i></i><i></i></span></span><span class="ps-title">' + esc(title) + "</span></header>" +
      '<div class="ps-body"></div>' +
      (refs ? '<section class="ps-refs"><h4>References</h4><ol>' + refs + "</ol></section>" : "") +
      '<footer class="ps-foot"><span>' + SITE + "</span><span>Printed " + date + "</span></footer>";
    sheet.querySelector(".ps-body").appendChild(clone);
    return sheet;
  }
  function cleanup() {
    var s = document.getElementById("print-sheet");
    if (s) s.remove();
    document.documentElement.classList.remove("print-res");
  }
  window.addEventListener("afterprint", cleanup);
  groups.forEach(function (group) {
    var list = group.querySelector(".res-secs") || group.querySelector(".res-list"), sub = group.querySelector(".res-sub");
    if (list && sub) {
      if (!list.id) list.id = "res-list-" + Math.random().toString(36).slice(2, 8);
      group.classList.add("res-collapsed");
      var tog = document.createElement("button");
      tog.type = "button";
      tog.className = "res-toggle";
      tog.setAttribute("aria-expanded", "false");
      tog.setAttribute("aria-controls", list.id);
      tog.textContent = "Show";
      sub.insertAdjacentElement("afterend", tog);
      tog.addEventListener("click", function () {
        var open = group.classList.toggle("res-collapsed") === false;
        tog.setAttribute("aria-expanded", open ? "true" : "false");
        tog.textContent = open ? "Hide" : "Show";
      });
    }
    var h = group.querySelector("h3");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "res-print";
    btn.setAttribute("aria-label", "Print this list: " + h.textContent.trim());
    btn.title = "Print this list";
    btn.innerHTML = ICON;
    group.insertBefore(btn, group.firstChild);
    btn.addEventListener("click", function () {
      cleanup();
      document.body.appendChild(build(group));
      document.documentElement.classList.add("print-res");
      window.print();
    });
  });
})();


/* Screening map tooltip */
(function () {
  document.querySelectorAll(".map-wrap").forEach(function (wrap) {
    var tip = wrap.querySelector(".map-tip"), cur = null;
    function show(el, x, y) {
      if (cur && cur !== el) cur.classList.remove("on");
      cur = el; el.classList.add("on"); wrap.classList.add("hover-on");
      tip.innerHTML = "";
      var b = document.createElement("b"); b.textContent = el.getAttribute("data-n");
      var s = document.createElement("span"); s.textContent = el.getAttribute("data-v");
      tip.appendChild(b); tip.appendChild(s); tip.hidden = false;
      var r = wrap.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = Math.min(Math.max(x - r.left + 12, 0), r.width - tw);
      var top = y - r.top - th - 12; if (top < 0) top = y - r.top + 16;
      tip.style.left = left + "px"; tip.style.top = top + "px";
    }
    function hide() { tip.hidden = true; if (cur) cur.classList.remove("on"); cur = null; wrap.classList.remove("hover-on"); if (window.__mapRetip) window.__mapRetip(); }
    wrap.addEventListener("pointermove", function (e) { var t = e.target.closest("path[data-n]"); if (t) show(t, e.clientX, e.clientY); else hide(); });
    wrap.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hide(); });
    document.addEventListener("pointerdown", function (e) { if (!wrap.contains(e.target)) hide(); });
  });
})();

/* Figure 1 numbers jump to the matching pathway component, opening its interventions and pop-up */
(function () {
  var tl = document.getElementById("pathway-timeline");
  if (!tl) return;
  var items = tl.querySelectorAll(":scope > li");
  document.querySelectorAll(".comp-tl li").forEach(function (li, i) {
    var n = li.querySelector(".cl-n"), t = items[i];
    if (!n || !t) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "cl-n cl-btn"; b.textContent = n.textContent;
    var label = li.querySelector(".cl-t");
    b.setAttribute("aria-label", "Go to component " + (i + 1) + (label ? ", " + label.textContent.replace(/\s+/g, " ").trim() : ""));
    n.replaceWith(b);
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      if (tl.classList.contains("tl-folded")) {
        var fb = document.querySelector('button.tl-more[data-fold="pathway-timeline"]');
        if (fb) fb.click(); else tl.classList.remove("tl-folded");
      }
      t.querySelectorAll("details.tl-more").forEach(function (d) { d.open = true; });
      var h = document.querySelector(".site-header");
      var y = t.getBoundingClientRect().top + window.pageYOffset - (h ? h.getBoundingClientRect().height : 0) - 24;
      var reduce = document.documentElement.getAttribute("data-motion") === "reduced";
      window.scrollTo({ top: y, behavior: reduce ? "instant" : "smooth" });
      var nb = t.querySelector("button.tl-num");
      setTimeout(function () { if (nb && nb.getAttribute("aria-expanded") !== "true") nb.click(); }, reduce ? 0 : 550);
    });
  });
})();

/* Map table opens in its own window */
(function () {
  var btn = document.querySelector(".map-table-btn"), d = document.getElementById("map-table");
  if (!btn || !d) return;
  var close = d.querySelector(".md-close");
  function open() { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); btn.setAttribute("aria-expanded", "true"); document.documentElement.classList.add("map-full-lock"); }
  function shut() { if (d.close) d.close(); else d.removeAttribute("open"); }
  btn.addEventListener("click", function (e) { e.stopPropagation(); open(); });
  if (close) close.addEventListener("click", shut);
  d.addEventListener("click", function (e) { if (e.target === d) shut(); });
  d.addEventListener("close", function () { btn.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("map-full-lock"); btn.focus(); });
})();

/* Map full screen */
(function () {
  var shell = document.querySelector(".map-shell"), btn = shell && shell.querySelector(".map-fs");
  if (!shell || !btn) return;
  var native = !!(shell.requestFullscreen || shell.webkitRequestFullscreen);
  function isFull() { return document.fullscreenElement === shell || document.webkitFullscreenElement === shell || shell.classList.contains("map-full"); }
  function sync() {
    var on = isFull();
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Exit full screen" : "View map in full screen");
    shell.classList.toggle("is-full", on);
  }
  function enter() {
    if (native) {
      var r = shell.requestFullscreen ? shell.requestFullscreen() : shell.webkitRequestFullscreen();
      if (r && r.catch) r.catch(function () { shell.classList.add("map-full"); document.documentElement.classList.add("map-full-lock"); sync(); });
    } else { shell.classList.add("map-full"); document.documentElement.classList.add("map-full-lock"); sync(); }
  }
  function exit() {
    if (shell.classList.contains("map-full")) { shell.classList.remove("map-full"); document.documentElement.classList.remove("map-full-lock"); sync(); return; }
    if (document.exitFullscreen) document.exitFullscreen(); else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); isFull() ? exit() : enter(); });
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("webkitfullscreenchange", sync);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && shell.classList.contains("map-full")) exit(); });
  sync();
})();

/* Map country search, grouped by WHO region; several countries can be selected, and the rest of the map dims */
(function () {
  var q = document.getElementById("map-q"), list = document.getElementById("map-q-list");
  var wrap = document.querySelector(".map-wrap"), tip = wrap && wrap.querySelector(".map-tip");
  if (!q || !list || !wrap) return;
  var ORDER = ["African Region", "Region of the Americas", "Eastern Mediterranean Region", "European Region", "South-East Asia Region", "Western Pacific Region"];
  var norm = function (t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
  var data = [].map.call(document.querySelectorAll("#map-table tbody tr"), function (tr) {
    var td = tr.querySelectorAll("td");
    return { n: td[0].textContent, v: td[1].textContent, r: td[2].textContent, region: tr.getAttribute("data-r") };
  });
  var byName = {}; data.forEach(function (d) { byName[d.n] = d; });
  var paths = {};
  wrap.querySelectorAll("path[data-n]").forEach(function (p) { paths[p.getAttribute("data-n")] = p; });
  var opts = [], active = -1, chosen = [], PH = q.getAttribute("placeholder") || "";
  list.setAttribute("aria-multiselectable", "true");
  function isOn(n) { return chosen.indexOf(n) !== -1; }
  function render(f) {
    var keep = list.scrollTop;
    list.innerHTML = ""; opts = []; active = -1;
    if (chosen.length) {
      var top = document.createElement("li"); top.className = "ms-top"; top.setAttribute("role", "presentation");
      var c = document.createElement("span"); c.textContent = chosen.length + (chosen.length === 1 ? " country selected" : " countries selected");
      var x = document.createElement("button"); x.type = "button"; x.className = "ms-clear"; x.textContent = "Clear";
      x.addEventListener("mousedown", function (e) { e.preventDefault(); clearAll(); render(q.value); });
      top.appendChild(c); top.appendChild(x); list.appendChild(top);
    }
    var nf = norm(f.trim());
    ORDER.forEach(function (rg) {
      var items = data.filter(function (d) { return d.region === rg && (!nf || norm(d.n).indexOf(nf) !== -1); });
      if (!items.length) return;
      var h = document.createElement("li"); h.className = "ms-group"; h.setAttribute("role", "presentation");
      h.textContent = "WHO " + rg; list.appendChild(h);
      items.forEach(function (d) {
        var li = document.createElement("li"); li.className = "ms-opt" + (isOn(d.n) ? " is-on" : ""); li.setAttribute("role", "option");
        li.setAttribute("aria-selected", isOn(d.n) ? "true" : "false");
        li.id = "ms-o-" + opts.length;
        var k = document.createElement("span"); k.className = "ms-chk"; k.setAttribute("aria-hidden", "true");
        var a = document.createElement("span"); a.className = "ms-n"; a.textContent = d.n;
        var b = document.createElement("span"); b.className = "ms-v"; b.textContent = d.v + "%";
        li.appendChild(k); li.appendChild(a); li.appendChild(b);
        li.addEventListener("mousedown", function (e) { e.preventDefault(); toggle(d); });
        list.appendChild(li); opts.push({ el: li, d: d });
      });
    });
    if (!opts.length) { var e = document.createElement("li"); e.className = "ms-none"; e.textContent = "No matching country"; list.appendChild(e); }
    list.scrollTop = keep;
  }
  function open() { render(q.value); list.hidden = false; q.setAttribute("aria-expanded", "true"); }
  function close() { list.hidden = true; q.setAttribute("aria-expanded", "false"); q.removeAttribute("aria-activedescendant"); }
  function move(k) {
    if (!opts.length) return;
    if (active >= 0) opts[active].el.classList.remove("is-active");
    active = (active + k + opts.length) % opts.length;
    var o = opts[active].el; o.classList.add("is-active"); q.setAttribute("aria-activedescendant", o.id);
    o.scrollIntoView({ block: "nearest" });
  }
  function showTip(d) {
    var p = paths[d.n];
    tip.innerHTML = "";
    var b = document.createElement("b"); b.textContent = d.n;
    var s = document.createElement("span"); s.textContent = d.v + "% (" + d.r + ")" + (p ? "" : ", not visible at this map scale");
    tip.appendChild(b); tip.appendChild(s); tip.hidden = false;
    var wr = wrap.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, x, y;
    if (p) { var pr = p.getBoundingClientRect(); x = pr.left + pr.width / 2 - wr.left; y = pr.top + pr.height / 2 - wr.top; }
    else { x = wr.width / 2; y = th + 24; }
    tip.style.left = Math.min(Math.max(x - tw / 2, 0), wr.width - tw) + "px";
    tip.style.top = Math.max(y - th - 12, 0) + "px";
  }
  function sync(last) {
    Object.keys(paths).forEach(function (n) { paths[n].classList.toggle("chosen", isOn(n)); });
    wrap.classList.toggle("pick-on", chosen.length > 0);
    q.setAttribute("placeholder", chosen.length ? chosen.length + " selected" : PH);
    if (last && isOn(last.n)) showTip(last);
    else if (chosen.length) showTip(byName[chosen[chosen.length - 1]]);
    else tip.hidden = true;
  }
  function toggle(d, only) {
    var i = chosen.indexOf(d.n);
    if (only) { if (i === -1) chosen.push(d.n); }
    else if (i === -1) chosen.push(d.n); else chosen.splice(i, 1);
    sync(d);
    if (!list.hidden) render(q.value);
  }
  function clearAll() { chosen = []; sync(); }
  window.__mapPick = function (d) { toggle(d, true); };
  window.__mapClearPick = clearAll;
  window.__mapRetip = function () { if (chosen.length) showTip(byName[chosen[chosen.length - 1]]); };
  q.addEventListener("focus", open);
  q.addEventListener("click", open);
  q.addEventListener("input", function () { open(); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (list.hidden) open(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") { if (active >= 0) { e.preventDefault(); var a = active; toggle(opts[a].d); if (opts[a]) { active = a; opts[a].el.classList.add("is-active"); q.setAttribute("aria-activedescendant", opts[a].el.id); } } else if (opts.length === 1) { e.preventDefault(); toggle(opts[0].d); } }
    else if (e.key === "Escape") { if (!list.hidden) close(); else if (chosen.length) clearAll(); }
  });
  q.addEventListener("blur", function () { setTimeout(close, 120); });
})();

/* Legend filter: show one coverage band, label it on the map and list it on the right */
(function () {
  var legend = document.querySelector(".map-head .map-legend"), panel = document.getElementById("map-band");
  var wrap = document.querySelector(".map-wrap"), svg = wrap && wrap.querySelector("svg.map-svg");
  var q = document.getElementById("map-q"), qlist = document.getElementById("map-q-list");
  if (!legend || !panel || !svg) return;
  var NS = "http://www.w3.org/2000/svg";
  var ORDER = ["African Region", "Region of the Americas", "Eastern Mediterranean Region", "European Region", "South-East Asia Region", "Western Pacific Region"];
  var title = panel.querySelector(".mb-title"), items = panel.querySelector(".mb-items"), note = panel.querySelector(".mb-note");
  var band = function (v) { return v < 10 ? "mb1" : v < 50 ? "mb2" : v < 70 ? "mb3" : "mb4"; };
  var data = [].map.call(document.querySelectorAll("#map-table tbody tr"), function (tr) {
    var td = tr.querySelectorAll("td");
    return { n: td[0].textContent, v: td[1].textContent, r: td[2].textContent, region: tr.getAttribute("data-r"), b: band(parseFloat(td[1].textContent)) };
  });
  var paths = {};
  wrap.querySelectorAll(".map-countries path[data-n]").forEach(function (p) {
    paths[p.getAttribute("data-n")] = p;
    var m = (p.getAttribute("class") || "").match(/mb\d/);
    if (m && m[0] === "mb0") data.push({ n: p.getAttribute("data-n"), v: null, region: null, b: "mb0" });
  });
  /* Largest ring of each country gives the label anchor */
  var geo = {};
  function anchor(p) {
    var n = p.getAttribute("data-n");
    if (geo[n]) return geo[n];
    var best = null;
    p.getAttribute("d").split("M").forEach(function (s) {
      if (!s) return;
      var pts = s.replace(/Z/g, "").split("L").map(function (c) { var a = c.split(","); return [+a[0], +a[1]]; });
      var A = 0, cx = 0, cy = 0;
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], f = a[0] * b[1] - b[0] * a[1];
        A += f; cx += (a[0] + b[0]) * f; cy += (a[1] + b[1]) * f;
      }
      if (!A) return;
      var g = { a: Math.abs(A / 2), x: cx / (3 * A), y: cy / (3 * A) };
      if (!best || g.a > best.a) best = g;
    });
    return (geo[n] = best);
  }
  var layer = document.createElementNS(NS, "g"); layer.setAttribute("class", "map-labels"); layer.setAttribute("aria-hidden", "true");
  var annot = svg.querySelector(".map-annot");
  svg.insertBefore(layer, annot || null);
  var FS = 9.5, VW = 960, VH = 372, cur = null, extra = [];
  var blocked = [[0, 205, 125, 372], [0, 0, 50, 45], [800, 330, 960, 372]];
  function hit(r, list) { return list.some(function (o) { return r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]; }); }
  var SMALL = {"Maldives":[674.8,206.5],"Comoros":[595.6,254.1],"Tuvalu":[957.9,245.7],"Kiribati":[60.3,218.1],"Sao Tome and Principe":[497.6,222.4],"Samoa":[20.2,259.4],"Niue":[27,273.9],"American Samoa":[24.8,261.2],"Marshall Islands":[936.5,204.1],"Cook Islands":[53.9,279.6],"Hong Kong":[784.4,163.3],"Cabo Verde":[417,182.8],"Bahrain":[614.8,153.6],"Tonga":[12.8,279.5],"Mauritius":[633.5,277.1],"French Polynesia":[81.5,270.2],"Nauru":[925.2,224.4],"Micronesia":[902,204.7],"Singapore":[756.8,219.4],"Monaco":[499.7,106.4],"Seychelles":[627.9,235.5],"Saint Lucia":[317.4,186],"Antigua and Barbuda":[315.2,177.5],"Grenada":[315.5,190.7],"Andorra":[484.2,109.6],"Palau":[838.9,203],"Dominica":[316.4,181.9],"Saint Vincent and the Grenadines":[316.8,187.7],"Saint Kitts and Nevis":[312.6,176.8],"Malta":[518.5,127.3],"San Marino":[513.2,105.9],"Barbados":[321.2,187.9],"Bermuda":[307.3,136.9],"Tokelau":[21.9,247.6]};
  function label(sel) {
    layer.innerHTML = "";
    var hard = blocked.concat(extra), placed = [], shown = 0, dots = [];
    var items = sel.map(function (d) {
      var g = paths[d.n] ? anchor(paths[d.n]) : SMALL[d.n] ? { a: 0, x: SMALL[d.n][0], y: SMALL[d.n][1], pt: true } : null;
      return { d: d, g: g };
    }).filter(function (o) { return o.g; });
    items.forEach(function (o) { dots.push([o.g.x - 2, o.g.y - 2, o.g.x + 2, o.g.y + 2]); });
    items.sort(function (a, b) { return b.g.a - a.g.a; });
    var R = [11, 17, 24], ANG = [];
    for (var k = 0; k < 16; k++) ANG.push(-Math.PI / 2 + k * Math.PI / 8);
    function overlap(r, list) { var s = 0; list.forEach(function (o) { var w = Math.min(r[2], o[2]) - Math.max(r[0], o[0]), h = Math.min(r[3], o[3]) - Math.max(r[1], o[1]); if (w > 0 && h > 0) s += w * h; }); return s; }
    items.forEach(function (o) {
      var g = o.g, w = o.d.n.length * FS * 0.62 + 4, h = FS + 2, best = null;
      for (var ri = 0; ri < R.length && !(best && best.s === 0); ri++) {
        for (var ai = 0; ai < ANG.length; ai++) {
          var dx = Math.cos(ANG[ai]), dy = Math.sin(ANG[ai]), ex = g.x + dx * R[ri], ey = g.y + dy * R[ri];
          var tx = dx > 0.3 ? ex + 2 : dx < -0.3 ? ex - 2 - w : ex - w / 2;
          var ty = dy < -0.3 ? ey - h : dy > 0.3 ? ey : ey - h / 2;
          var r = [tx, ty, tx + w, ty + h];
          if (r[0] < 2 || r[2] > VW - 2 || r[1] < 2 || r[3] > VH - 2 || hit(r, hard)) continue;
          var sc = overlap(r, placed) * 4 + overlap(r, dots);
          if (sc > 0) continue;
          if (!best) best = { s: sc, ex: ex, ey: ey, r: r };
          if (sc === 0) break;
        }
      }
      if (!best) return;
      placed.push(best.r);
      var ln = document.createElementNS(NS, "line");
      ln.setAttribute("x1", g.x); ln.setAttribute("y1", g.y); ln.setAttribute("x2", best.ex); ln.setAttribute("y2", best.ey);
      var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", g.x); c.setAttribute("cy", g.y); c.setAttribute("r", g.pt ? 2.4 : 1.6);
      if (g.pt) c.setAttribute("class", "pt");
      var t = document.createElementNS(NS, "text"); t.textContent = o.d.n;
      t.setAttribute("x", best.r[0] + 2); t.setAttribute("y", best.r[1] + FS);
      layer.appendChild(ln); layer.appendChild(c); layer.appendChild(t); shown++;
    });
    return shown;
  }
  function list(sel, lab) {
    items.innerHTML = "";
    var groups = ORDER.concat([null]);
    groups.forEach(function (rg) {
      var g = sel.filter(function (d) { return d.region === rg; }).sort(function (a, b) { return a.n.localeCompare(b.n); });
      if (!g.length) return;
      var h = document.createElement("li"); h.className = "ms-group"; h.textContent = rg ? "WHO " + rg : "Not assessed"; items.appendChild(h);
      g.forEach(function (d) {
        var li = document.createElement("li"); li.className = "ms-opt"; li.tabIndex = 0;
        var a = document.createElement("span"); a.textContent = d.n;
        var b = document.createElement("span"); b.className = "ms-v"; b.textContent = d.v === null ? "No data" : d.v + "%";
        li.appendChild(a); li.appendChild(b);
        var go = function () { if (window.__mapPick && d.v !== null) window.__mapPick(d, true); };
        li.addEventListener("click", go);
        li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
        items.appendChild(li);
      });
    });
    note.hidden = lab >= sel.length;
  }
  var btns = [];
  legend.querySelectorAll("li").forEach(function (li) {
    var sw = li.querySelector(".map-sw"), m = sw && (sw.getAttribute("class") || "").match(/mb\d/);
    if (!m) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "ml-btn"; b.setAttribute("aria-pressed", "false");
    b.dataset.band = m[0]; b.dataset.label = li.textContent.trim();
    while (li.firstChild) b.appendChild(li.firstChild);
    li.appendChild(b); btns.push(b);
    b.addEventListener("click", function (e) { e.stopPropagation(); cur === b.dataset.band ? clear() : set(b); });
  });
  function set(b) {
    cur = b.dataset.band;
    btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    var sel = data.filter(function (d) { return d.b === cur; });
    wrap.classList.add("band-on");
    Object.keys(paths).forEach(function (n) { paths[n].classList.remove("in-band"); });
    sel.forEach(function (d) { if (paths[d.n]) paths[d.n].classList.add("in-band"); });
    if (qlist) qlist.hidden = true;
    panel.hidden = false; panel.scrollTop = 0;
    var sr = svg.getBoundingClientRect(), k = VW / sr.width;
    if (window.__mapFit) window.__mapFit();
    var pr = panel.getBoundingClientRect(), sb = panel.parentNode.getBoundingClientRect();
    extra = (panel.classList.contains("ms-over") && pr.left < sr.right && pr.right > sr.left && pr.top < sr.bottom && pr.bottom > sr.top) ? [[(pr.left - sr.left) * k - 4, 0, VW, Math.min((pr.bottom - sr.top) * k + 4, VH)]] : [];
    var lab = label(sel);
    title.textContent = b.dataset.label + ", " + sel.length + (sel.length === 1 ? " country or area" : " countries and areas");
    list(sel, lab);
  }
  function clear() {
    cur = null; btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    wrap.classList.remove("band-on"); layer.innerHTML = ""; panel.hidden = true;
    Object.keys(paths).forEach(function (n) { paths[n].classList.remove("in-band"); });
  }
  panel.querySelector(".mb-close").addEventListener("click", clear);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur && !document.querySelector("dialog[open]")) clear(); });
  if (q) {
    q.addEventListener("focus", function () { panel.hidden = true; });
    q.addEventListener("blur", function () { setTimeout(function () { if (cur && qlist.hidden) panel.hidden = false; }, 160); });
  }
})();

/* In full screen the legend and search move into the map; result lists open in a column to the right of the map */
(function () {
  var fig = document.querySelector(".map-fig"), shell = fig && fig.querySelector(".map-shell"), head = fig && fig.querySelector(".map-head");
  if (!shell || !head) return;
  var wrap = shell.querySelector(".map-wrap"), lists = [document.getElementById("map-q-list"), document.getElementById("map-band")].filter(Boolean);
  var mq = window.matchMedia("(max-width: 760px)");
  var vis = true;
  function fit() {
    var z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    var full = shell.classList.contains("is-full");
    var r = wrap.getBoundingClientRect(), room = (window.innerWidth - r.right) / z - 1.25 * rem - 16;
    var mode = mq.matches ? "flow" : room >= 180 ? "win" : full ? "over" : "flow";
    var hb = document.querySelector(".site-header"), top = full ? 0.9 * rem + 2.6 * rem : (hb ? hb.getBoundingClientRect().bottom / z : 0) + 0.75 * rem;
    if (full) { var hd = head.getBoundingClientRect(); top = hd.bottom / z + 0.5 * rem; }
    lists.forEach(function (l) {
      if (!l._home) l._home = l.parentNode;
      if (mode === "win" && !full) { if (l.parentNode !== document.body) document.body.appendChild(l); }
      else if (l.parentNode !== l._home) { var ref = l.id === "map-q-list" ? l._home.querySelector("#map-band") : null; l._home.insertBefore(l, ref); }
      l.classList.remove("ms-win", "ms-over");
      l.style.width = ""; l.style.top = ""; l.style.maxHeight = "";
      if (mode === "flow") return;
      l.classList.add(mode === "win" ? "ms-win" : "ms-over");
      l.style.width = Math.min(mode === "win" ? room : 320, 320) + "px";
      l.style.top = top + "px";
      l.style.maxHeight = "calc(100vh - " + (top + 1.25 * rem) + "px)";
      if (l.id === "map-band" && !full && !vis) l.style.visibility = "hidden"; else l.style.visibility = "";
    });
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; fit(); }).observe(fig);
  function refit() { fit(); setTimeout(fit, 260); }
  window.__mapFit = fit;
  lists.forEach(function (l) { new MutationObserver(refit).observe(l, { attributes: true, attributeFilter: ["hidden"] }); });
  new MutationObserver(function () {
    var full = shell.classList.contains("is-full");
    if (full && head.parentNode !== shell) shell.insertBefore(head, shell.firstChild);
    else if (!full && head.parentNode !== fig) fig.insertBefore(head, shell);
    setTimeout(refit, 50);
  }).observe(shell, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", fit);
})();

/* HPV timeline, descriptions open on hover over the title, dot or ?; click ? to keep open */
(function () {
  var lis = document.querySelectorAll(".hpv-tl > li");
  if (!lis.length) return;
  function close(li) { var p = li.querySelector(".htl-pop"), q = li.querySelector(".htl-q"); p.hidden = true; q.setAttribute("aria-expanded", "false"); li._pin = false; }
  function open(li) {
    lis.forEach(function (o) { if (o !== li && !o._pin) close(o); });
    li.querySelector(".htl-pop").hidden = false; li.querySelector(".htl-q").setAttribute("aria-expanded", "true");
  }
  lis.forEach(function (li) {
    var pop = li.querySelector(".htl-pop"), q = li.querySelector(".htl-q"), t;
    var triggers = [li.querySelector(".htl-dot"), li.querySelector(".htl-t"), q, pop];
    triggers.forEach(function (el) {
      el.addEventListener("mouseenter", function () { clearTimeout(t); open(li); });
      el.addEventListener("mouseleave", function () { t = setTimeout(function () { if (!li._pin) close(li); }, 220); });
    });
    q.addEventListener("click", function (e) { e.stopPropagation(); if (li._pin) close(li); else { open(li); li._pin = true; } });
    q.addEventListener("focus", function () { open(li); });
    q.addEventListener("blur", function () { setTimeout(function () { if (!li._pin && !li.matches(":hover")) close(li); }, 150); });
  });
  document.addEventListener("click", function (e) { lis.forEach(function (li) { if (li._pin && !li.contains(e.target)) close(li); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lis.forEach(close); });
})();

/* Figure 7, hovering the within-goal (green) side dims the above-goal (red) side, and the reverse */
(function () {
  document.querySelectorAll(".goal-chart").forEach(function (fig) {
    var track = fig.querySelector(".gc-track"), ok = fig.querySelector(".gc-ok"), over = fig.querySelector(".gc-over");
    var keys = fig.querySelectorAll(".gc-key > span");
    if (!track || !ok || !over) return;
    function set(m) { if (m) fig.classList.add("ready"); fig.classList.toggle("hl-ok", m === "ok"); fig.classList.toggle("hl-over", m === "over"); }
    track.addEventListener("pointermove", function (e) {
      var r = track.getBoundingClientRect(), x = e.clientX;
      var o = ok.getBoundingClientRect(), v = over.getBoundingClientRect();
      set(x >= r.left && x <= o.right ? "ok" : x > o.right && x <= v.right ? "over" : null);
    });
    track.addEventListener("pointerleave", function () { set(null); });
    keys.forEach(function (k) {
      var m = k.querySelector(".k-ok") ? "ok" : k.querySelector(".k-over") ? "over" : null;
      if (!m) return;
      k.addEventListener("pointerenter", function () { set(m); });
      k.addEventListener("pointerleave", function () { set(null); });
    });
  });
})();

/* HPV timeline, the line draws down when the timeline comes into view, and each node blinks as the line reaches it */
(function () {
  var tl = document.querySelector(".hpv-tl");
  if (!tl || !("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var DUR = 6.5;
  tl.classList.add("anim");
  tl.style.setProperty("--htl-dur", DUR + "s");
  function timings() {
    var r = tl.getBoundingClientRect(), rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    var top = r.top + 0.6 * rem, h = Math.max(r.height - 1.2 * rem, 1);
    tl.querySelectorAll(".htl-dot").forEach(function (d) {
      var b = d.getBoundingClientRect(), f = Math.min(Math.max((b.top + b.height / 2 - top) / h, 0), 1);
      d.style.setProperty("--d", (f * DUR).toFixed(2) + "s");
    });
  }
  timings();
  window.addEventListener("resize", function () { if (!tl.classList.contains("play")) timings(); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { timings(); tl.classList.add("play"); io.disconnect(); }
    });
  }, { threshold: 0.35 });
  io.observe(tl);
})();

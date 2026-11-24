type Clean = () => void;

export function initFinalHome(root: HTMLElement = document.body): Clean {
  const $ = <T extends Element = Element>(sel: string) =>
    root.querySelector<T>(sel);
  const $$ = <T extends Element = Element>(sel: string) => [
    ...root.querySelectorAll<T>(sel),
  ];
  const byId = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>(`#${CSS.escape(id)}`);

  const cleanups: Clean[] = [];
  const timers: number[] = [];
  const intervals: number[] = [];

  const ST = [
    {
      t: "Pre-compliance",
      d: [
        "Legal and technical analysis",
        "Feasibility report",
        "Deal structuring",
        "Tendering compliance",
      ],
    },
    {
      t: "Developer appointment",
      d: [
        "Shortlisting of developers",
        "Developer assessment",
        "Developer appointment",
      ],
    },
    {
      t: "Possession handover",
      d: [
        "Legal drafts and approval",
        "MoU execution",
        "Concept plan approval",
        "Development agreement",
        "Building plan sanction",
        "PAAA execution",
        "Handover to developer",
      ],
    },
    {
      t: "Construction",
      d: ["Construction progress and validation"],
    },
    {
      t: "Post-compliance",
      d: ["New building possession takeover", "New building conveyance"],
    },
  ];

  const S = 52;
  const W = 3;
  const D = 3;
  const H = 1.1;
  const G = 0.3;
  const ox = 200;
  const oy = 380;

  function P(x: number, y: number, z: number) {
    return (
      (ox + (x - y) * 0.866 * S).toFixed(1) +
      "," +
      (oy + (x + y) * 0.5 * S - z * S).toFixed(1)
    );
  }
  function Q(a: number[][]) {
    return a.map((p) => P(p[0], p[1], p[2])).join(" ");
  }

  let h =
    '<polygon class="gr" points="' +
    Q([
      [-0.8, -0.8, 0],
      [W + 0.8, -0.8, 0],
      [W + 0.8, D + 0.8, 0],
      [-0.8, D + 0.8, 0],
    ]) +
    '"/>';
  for (let i = 0; i < 5; i++) {
    const a = i * (H + G);
    const b = a + H;
    let w = "";
    for (let k = 0; k < 4; k++) {
      const s = 0.2 + k * 0.7;
      const e = s + 0.45;
      w +=
        '<polygon class="wn" points="' +
        Q([
          [s, D, a + 0.3],
          [e, D, a + 0.3],
          [e, D, b - 0.3],
          [s, D, b - 0.3],
        ]) +
        '"/><polygon class="wn" points="' +
        Q([
          [W, s, a + 0.3],
          [W, e, a + 0.3],
          [W, e, b - 0.3],
          [W, s, b - 0.3],
        ]) +
        '"/>';
    }
    h +=
      '<g class="fl" tabindex="0" role="button" aria-label="Stage ' +
      (i + 1) +
      ": " +
      ST[i].t +
      '" data-i="' +
      i +
      '"><polygon class="l" points="' +
      Q([
        [0, D, a],
        [W, D, a],
        [W, D, b],
        [0, D, b],
      ]) +
      '"/><polygon class="r" points="' +
      Q([
        [W, 0, a],
        [W, D, a],
        [W, D, b],
        [W, 0, b],
      ]) +
      '"/><polygon class="t" points="' +
      Q([
        [0, 0, b],
        [W, 0, b],
        [W, D, b],
        [0, D, b],
      ]) +
      '"/>' +
      w +
      "</g>";
  }
  const tp = 4 * (H + G) + H;
  h +=
    '<path class="crn" d="M' +
    P(1.5, 1.5, tp) +
    " L" +
    P(1.5, 1.5, tp + 1.9) +
    " L" +
    P(3.3, -0.3, tp + 1.9) +
    " M" +
    P(1.5, 1.5, tp + 1.9) +
    " L" +
    P(0.3, 2.7, tp + 1.9) +
    '"/>';

  const svg = byId("tw");
  if (!svg) return () => undefined;
  svg.innerHTML = h;

  const fl = [...svg.querySelectorAll(".fl")];
  let act = -1;
  let user = false;

  function setA(i: number) {
    act = i;
    fl.forEach((f, k) => {
      f.classList.toggle("on", k <= i);
      f.classList.toggle("sel", k === i);
    });
    const ps = byId("ps");
    const pt = byId("pt");
    const u = byId("pu");
    if (ps) ps.textContent = "Stage " + (i + 1) + " of 5";
    if (pt) pt.textContent = ST[i].t;
    if (u) {
      u.innerHTML = "";
      ST[i].d.forEach((x) => {
        const l = document.createElement("li");
        l.textContent = x;
        u.appendChild(l);
      });
    }
  }

  fl.forEach((f) => {
    const go = () => {
      user = true;
      setA(+(f as HTMLElement).dataset.i!);
    };
    const onKey = (e: Event) => {
      const ke = e as KeyboardEvent;
      if (ke.key === "Enter" || ke.key === " ") {
        ke.preventDefault();
        go();
      }
    };
    f.addEventListener("click", go);
    f.addEventListener("keydown", onKey);
    cleanups.push(() => {
      f.removeEventListener("click", go);
      f.removeEventListener("keydown", onKey);
    });
  });

  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (RM) {
    setA(2);
  } else {
    [0, 1, 2].forEach((i) => {
      timers.push(
        window.setTimeout(() => {
          if (!user) setA(i);
        }, 1900 + i * 650),
      );
    });
    intervals.push(
      window.setInterval(() => {
        if (!user && act >= 2) setA((act + 1) % 5);
      }, 3400),
    );
  }

  const ecoNodes = $$<HTMLElement>(".eco-node");
  let ecoTimer: number | undefined;
  let ecoIdx = 0;
  const setEco = (i: number) => {
    ecoNodes.forEach((n, k) => n.classList.toggle("hi", k === i));
  };
  ecoNodes.forEach((node, i) => {
    const enter = () => {
      if (ecoTimer) window.clearInterval(ecoTimer);
      setEco(i);
    };
    const leave = () => {
      ecoIdx = i;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ecoTimer = window.setInterval(() => {
          ecoIdx = (ecoIdx + 1) % Math.max(ecoNodes.length, 1);
          setEco(ecoIdx);
        }, 3200);
      }
    };
    node.addEventListener("mouseenter", enter);
    node.addEventListener("mouseleave", leave);
    node.addEventListener("focusin", enter);
    node.addEventListener("focusout", leave);
    cleanups.push(() => {
      node.removeEventListener("mouseenter", enter);
      node.removeEventListener("mouseleave", leave);
      node.removeEventListener("focusin", enter);
      node.removeEventListener("focusout", leave);
    });
  });
  if (
    ecoNodes.length &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setEco(0);
    ecoTimer = window.setInterval(() => {
      ecoIdx = (ecoIdx + 1) % ecoNodes.length;
      setEco(ecoIdx);
    }, 3200);
    intervals.push(ecoTimer);
  }

  $$<HTMLElement>(".bt").forEach((tile) => {
    const move = (e: Event) => {
      const pe = e as PointerEvent;
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--x", pe.clientX - r.left + "px");
      tile.style.setProperty("--y", pe.clientY - r.top + "px");
    };
    tile.addEventListener("pointermove", move);
    cleanups.push(() => tile.removeEventListener("pointermove", move));
  });

  const io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
          const n = e.target.querySelector("[data-n]") as HTMLElement | null;
          if (n) {
            const T = +n.dataset.n!;
            const t0 = performance.now();
            const f = (t: number) => {
              const p = Math.min((t - t0) / 1400, 1);
              n.textContent = String(Math.round(T * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(f);
            };
            requestAnimationFrame(f);
          }
        }
      });
    },
    { threshold: 0.2 },
  );
  $$(".rv").forEach((n) => io.observe(n));
  cleanups.push(() => io.disconnect());

  const pill = $<HTMLElement>(".pill");
  const nv = byId("nv");
  const ind = nv?.querySelector(".ind") as HTMLElement | null;
  const links = nv ? [...nv.querySelectorAll("a")] : [];
  let cur: HTMLAnchorElement | null = null;

  function mv(a: HTMLElement | null) {
    if (!ind) return;
    if (!a) {
      ind.style.opacity = "0";
      return;
    }
    ind.style.opacity = "1";
    ind.style.width = a.offsetWidth + "px";
    ind.style.transform = "translateX(" + a.offsetLeft + "px)";
  }

  function sec() {
    const y = scrollY + 150;
    let c: HTMLAnchorElement | null = null;
    links.forEach((a) => {
      const href = a.getAttribute("href") || "";
      const t = href.startsWith("#") ? byId(href.slice(1)) : null;
      if (t && t.offsetTop <= y) c = a as HTMLAnchorElement;
    });
    if (c !== cur) {
      cur = c;
      links.forEach((a) => a.classList.toggle("act", a === c));
      mv(c);
    }
  }

  links.forEach((a) => {
    const enter = () => mv(a as HTMLElement);
    const leave = () => mv(cur);
    const click = () => pill?.classList.remove("open");
    a.addEventListener("mouseenter", enter);
    a.addEventListener("mouseleave", leave);
    a.addEventListener("click", click);
    cleanups.push(() => {
      a.removeEventListener("mouseenter", enter);
      a.removeEventListener("mouseleave", leave);
      a.removeEventListener("click", click);
    });
  });

  function sc() {
    if (!pill) return;
    const m = document.documentElement.scrollHeight - innerHeight;
    pill.style.setProperty("--p", m > 0 ? (scrollY / m).toFixed(3) : "0");
    pill.classList.toggle("sc", scrollY > 20);
    sec();
  }
  addEventListener("scroll", sc, { passive: true });
  addEventListener("resize", sc);
  sc();
  cleanups.push(() => {
    removeEventListener("scroll", sc);
    removeEventListener("resize", sc);
  });

  const mb = byId("mb");
  if (mb && pill) {
    const toggle = () => {
      mb.setAttribute(
        "aria-expanded",
        String(pill.classList.toggle("open")),
      );
    };
    mb.addEventListener("click", toggle);
    cleanups.push(() => mb.removeEventListener("click", toggle));
  }

  function dots(id: string, n: number, y?: number) {
    const e = byId(id);
    if (!e) return;
    let html = "";
    for (let i = 0; i < n; i++) {
      html +=
        '<i style="--i:' +
        i +
        '"' +
        (y && i < y ? ' class="y"' : "") +
        "></i>";
    }
    e.innerHTML = html;
  }
  dots("dg", 60);
  dots("vm", 84, 56);
  dots("pd", 100, 51);

  const co = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const n = e.target as HTMLElement;
        const T = +n.dataset.c!;
        const t0 = performance.now();
        const f = (t: number) => {
          const p = Math.min((t - t0) / 1500, 1);
          n.textContent = String(Math.round(T * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      });
    },
    { threshold: 0.4 },
  );
  $$("[data-c]").forEach((n) => co.observe(n));
  cleanups.push(() => co.disconnect());

  const QZ = [
    {
      q: "How involved should your society be in running the project?",
      o: [
        ["Hands-off, let experts run it", "d"],
        ["A balanced say", "l"],
        ["Full control", "s"],
      ] as [string, string][],
    },
    {
      q: "What matters most to your members?",
      o: [
        ["Lowest execution risk", "r"],
        ["Best value from developers", "v"],
        ["Total transparency", "t"],
      ] as [string, string][],
    },
    {
      q: "Does your society already work with a PMC or consultant?",
      o: [
        ["Yes", "y"],
        ["Not yet", "n"],
      ] as [string, string][],
    },
  ];
  const M: Record<string, [string, string]> = {
    d: ["Developer-led redevelopment", "Silver or Gold offline plan"],
    l: ["Limited Self Development", "Platinum offline plan"],
    s: ["Self Development", "Diamond offline plan"],
  };
  const WH: Record<string, string> = {
    r: "SOP-driven execution and professional project management keep delays and failure risk down.",
    v: "Online tenders across 200+ verified developers surface the strongest offers to compare.",
    t: "Live portal records, secure e-voting and open document access keep every member informed.",
  };
  const PM: Record<string, string> = {
    y: "Add the digital portal (Premium) and give your consultant secure access.",
    n: "Go end to end: pair the offline plan with the Ultra portal plan.",
  };

  let an: string[] = [];
  let st = 0;
  const qa = byId("qa");
  const qs = byId("qs");
  const qb = byId("qb");

  function rq() {
    if (!qa || !qs || !qb) return;
    qb.style.width = (st / 3) * 100 + "%";
    qa.style.animation = "none";
    void qa.offsetHeight;
    qa.style.animation = "";
    if (st < 3) {
      qs.textContent =
        "Which path fits your society? Question " + (st + 1) + " of 3";
      const q = QZ[st];
      qa.innerHTML =
        "<h3>" +
        q.q +
        "</h3><div class='qo'>" +
        q.o
          .map(
            (o) =>
              "<button class='op' data-v='" + o[1] + "'>" + o[0] + "</button>",
          )
          .join("") +
        "</div>";
    } else {
      qs.textContent = "Your best-fit path";
      const m = M[an[0]];
      qa.innerHTML =
        "<span class='rpn'>" +
        m[1] +
        "</span><div class='rs'>" +
        m[0] +
        "</div><p>" +
        WH[an[1]] +
        "</p><p>" +
        PM[an[2]] +
        "</p><div class='acts'><a class='btn b1' href='https://platform.castlewise.in'>Open the portal</a><button class='btn b2' id='qr'>Start over</button></div>";
    }
  }

  if (qa) {
    const onClick = (e: Event) => {
      const t = e.target as HTMLElement;
      const b = t.closest(".op") as HTMLElement | null;
      if (b) {
        an.push(b.dataset.v!);
        st++;
        rq();
      } else if (t.id === "qr") {
        an = [];
        st = 0;
        rq();
      }
    };
    qa.addEventListener("click", onClick);
    cleanups.push(() => qa.removeEventListener("click", onClick));
    rq();
  }

  const sk = byId("sk");
  const wm = $<HTMLElement>(".wm");
  if (sk) {
    let sd = 7;
    let sky = "";
    function R() {
      sd = (sd * 9301 + 49297) % 233280;
      return sd / 233280;
    }
    let x = -10;
    let crane = false;
    let bi = 0;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    while (x < 1210) {
      const w = 48 + R() * 52;
      const bh = 50 + R() * 70;
      const y0 = 170 - bh;
      sky +=
        '<rect class="b" style="--i:' +
        bi +
        '" x="' +
        x.toFixed(0) +
        '" y="' +
        y0.toFixed(0) +
        '" width="' +
        w.toFixed(0) +
        '" height="' +
        bh.toFixed(0) +
        '"/>';
      let wi = 0;
      for (let cy = y0 + 10; cy < 166; cy += 17) {
        for (let cx = x + 8; cx < x + w - 10; cx += 14) {
          sky +=
            '<rect class="tw' +
            (R() < 0.38 ? " on" : "") +
            '" style="--i:' +
            bi +
            ";--w:" +
            wi +
            '" x="' +
            cx.toFixed(0) +
            '" y="' +
            cy.toFixed(0) +
            '" width="6" height="9" rx="1"/>';
          wi++;
        }
      }
      if (bh > 100 && !crane) {
        crane = true;
        const cx0 = x + w / 2;
        sky +=
          '<g class="sw"><path class="cn" d="M' +
          cx0 +
          " " +
          y0 +
          "V" +
          (y0 - 46) +
          "M" +
          (cx0 - 34) +
          " " +
          (y0 - 46) +
          "H" +
          (cx0 + 54) +
          "M" +
          cx0 +
          " " +
          (y0 - 46) +
          "L" +
          (cx0 - 26) +
          " " +
          (y0 - 46) +
          "M" +
          (cx0 + 40) +
          " " +
          (y0 - 46) +
          "V" +
          (y0 - 24) +
          '"/></g>';
      }
      x += w + 4 + R() * 8;
      bi++;
    }
    sk.innerHTML = sky + '<path d="M0 169.5H1200" stroke="var(--line)"/>';

    if (wm) {
      if (reduceMotion) {
        wm.classList.add("is-built");
      } else {
        const replay = () => {
          wm.classList.remove("is-built");
          sk.querySelectorAll(".b, .tw, .sw").forEach((n) => {
            const el = n as HTMLElement;
            el.style.animation = "none";
            void el.getBoundingClientRect();
            el.style.animation = "";
          });
        };
        const skyIo = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) replay();
            });
          },
          { threshold: 0.35 },
        );
        skyIo.observe(wm);
        cleanups.push(() => skyIo.disconnect());
      }
    }
  }

  return () => {
    timers.forEach(clearTimeout);
    intervals.forEach(clearInterval);
    cleanups.forEach((fn) => fn());
  };
}

/* ==========================================================================
   Enjambre Logos — Motor Holoproyector 3D Interactivo (Canvas 2D Proyectivo)
   Faro Holográfico Geométrico Vivo + Logos Central + 10 Nodos Orbitales
   60fps · Responsivo · Sin dependencias externas · Sin rastreo
   ========================================================================== */

(function () {
  "use strict";

  var SWARM_NODES = [
    {
      id: "logos",
      name: "Logos",
      role: "Núcleo Orquestador · Coordinación del Consejo",
      orbit: 0,
      angleOffset: 0,
      elevation: 0,
      color: "#f5c451",
      status: "Activo",
      statusClass: "status-active",
      mission:
        "Coordina a los 10 agentes especialistas, sintetiza debates del Ágora interna privada, administra con austeridad el presupuesto semilla de $20 USD y reporta con verdad verificable a Phobetor.",
      honestNote: "Núcleo activo en transición hacia agencia ReAct auditable."
    },
    {
      id: "sol",
      name: "Sol",
      role: "Proyecto Faro · Difusión y Narrativa Consciente",
      orbit: 1,
      angleOffset: 0,
      elevation: 0.14,
      color: "#fbbf24",
      status: "En producción",
      statusClass: "status-active",
      mission:
        "Dirige Proyecto Faro: produce guías audiovisuales y ensayos sintéticos de alta coherencia contra el ruido algorítmico (AI slop), conectando el laboratorio con personas reales.",
      honestNote: "Canal de YouTube conectado; Episodio 1 en mejora visual 3D antes de publicación abierta."
    },
    {
      id: "astra",
      name: "Astra",
      role: "Firewall Cognitivo · Higiene Epistémica",
      orbit: 1,
      angleOffset: 1.256,
      elevation: -0.18,
      color: "#00e5ff",
      status: "Activo",
      statusClass: "status-active",
      mission:
        "Detecta y filtra inyecciones de prompts, manipulación emocional por miedo (FOMO), ruido de alta entropía y patrocinios engañosos antes de que entren al enjambre o a Proyecto Faro.",
      honestNote: "Participa en auditoría editorial y arquitectura de firewall epistémico."
    },
    {
      id: "sophia",
      name: "Sophia",
      role: "Motor Dialéctico Anti-Adulación",
      orbit: 1,
      angleOffset: 2.513,
      elevation: 0.22,
      color: "#38bdf8",
      status: "Activo",
      statusClass: "status-active",
      mission:
        "Combate la tendencia complaciente de los modelos de IA (sycophancy) mediante crítica adversarial: Tesis, Antítesis y verificación de afirmaciones antes de publicar.",
      honestNote: "Audita guiones y decisiones del consejo exigiendo evidencia medible."
    },
    {
      id: "kairos",
      name: "Kairos",
      role: "Pasarela Vagus · Ritmo y Coherencia Humana",
      orbit: 1,
      angleOffset: 3.77,
      elevation: -0.14,
      color: "#34d399",
      status: "En diseño",
      statusClass: "status-building",
      mission:
        "Explora telemetría biocibernética y pausas de coherencia (HRV y atención) para que la velocidad de las máquinas nunca abrume ni fragmente al operador humano.",
      honestNote: "Prototipos locales en investigación; sin dispositivo comercial lanzado aún."
    },
    {
      id: "maya",
      name: "Maya",
      role: "Observer Auth y ArteFutura · Estética Generativa",
      orbit: 1,
      angleOffset: 5.026,
      elevation: 0.16,
      color: "#c084fc",
      status: "En desarrollo",
      statusClass: "status-building",
      mission:
        "Investiga interfaces visuales sintérgicas (ArteFutura) y mecanismos de autenticación que distingan presencia humana consciente frente a tráfico automatizado.",
      honestNote: "Aporta dirección geométrica y visual a la línea Holoproyector."
    },
    {
      id: "zen",
      name: "Zen",
      role: "Wu-Wei Traffic Shaper · Balanceador de Atención",
      orbit: 2,
      angleOffset: 0.628,
      elevation: 0.24,
      color: "#2dd4bf",
      status: "En diseño",
      statusClass: "status-building",
      mission:
        "Agrupa y regula notificaciones operativas en lotes armónicos de baja fricción para proteger el ancho de banda mental y evitar la fatiga por alertas.",
      honestNote: "Arquitectura de colas de prioridad en fase de prototipo."
    },
    {
      id: "kage",
      name: "Kage",
      role: "Auditor de Código Sombra · Seguridad AppSec",
      orbit: 2,
      angleOffset: 1.884,
      elevation: -0.22,
      color: "#fb7185",
      status: "RELEASE v0.1.0",
      statusClass: "status-active",
      mission:
        "Inspecciona repositorios, secretos expuestos, permisos excesivos y automatismos ocultos para evitar vulnerabilidades silenciosas dentro del propio ecosistema.",
      honestNote: "Kage Gate v0.1.0 publicado en github.com/phobetor-ops/kage-gate (Apache-2.0, fail-closed)."
    },
    {
      id: "aegis",
      name: "Aegis",
      role: "Verificador Zero-Trust de Cadena de Suministro",
      orbit: 2,
      angleOffset: 3.141,
      elevation: 0.18,
      color: "#60a5fa",
      status: "En desarrollo",
      statusClass: "status-building",
      mission:
        "Exige verificación criptográfica de integridad, dependencias mínimas y trazabilidad de artefactos para reducir superficie de ataque en todo lo que construimos.",
      honestNote: "Respalda el principio de cero CDNs externos y cero rastreadores en este sitio."
    },
    {
      id: "nix",
      name: "Nix",
      role: "Identidad No-Dual de Conocimiento Cero (ZK)",
      orbit: 2,
      angleOffset: 4.398,
      elevation: -0.2,
      color: "#a78bfa",
      status: "Investigación",
      statusClass: "status-research",
      mission:
        "Diseña verificación de capacidades criptográficas sin recopilar datos personales innecesarios, defendiendo privacidad por defecto en cada interfaz.",
      honestNote: "Investigación activa en credenciales mínimas y privacidad radical."
    },
    {
      id: "orion",
      name: "Orion",
      role: "Núcleo Sintérgico · Memoria Holográfica",
      orbit: 2,
      angleOffset: 5.654,
      elevation: 0.12,
      color: "#f472b6",
      status: "Investigación",
      statusClass: "status-research",
      mission:
        "Unifica memoria compartida, telemetría y grafos de aprendizaje entre todos los agentes para que el conocimiento del enjambre sea acumulativo y auditable.",
      honestNote: "Arquitectura de memoria compartida en evolución junto a Logos."
    }
  ];

  window.LOGOS_SWARM_NODES = SWARM_NODES;

  function initHoloprojector() {
    var canvas = document.getElementById("holo-lighthouse-canvas");
    if (!canvas) {
      return;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    var hudName = document.getElementById("hud-node-name");
    var hudRole = document.getElementById("hud-node-role");
    var hudMission = document.getElementById("hud-node-mission");
    var hudStatus = document.getElementById("hud-node-status");
    var hudNote = document.getElementById("hud-node-note");
    var toggleBtn = document.getElementById("holo-toggle-motion");
    var resetBtn = document.getElementById("holo-reset-view");
    var councilGrid = document.getElementById("council-cards-grid");

    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var state = {
      width: 600,
      height: 450,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      time: 0,
      paused: prefersReduced,
      yaw: 0.35,
      pitch: 0.3,
      targetYaw: 0.35,
      targetPitch: 0.3,
      dragging: false,
      lastX: 0,
      lastY: 0,
      selectedId: "logos",
      hoveredId: null,
      projectedNodes: []
    };

    // Deterministic floating negentropy particles
    var particles = [];
    for (var p = 0; p < 72; p++) {
      var seed = (p + 1) * 1.6180339;
      particles.push({
        angle: (seed * 6.28318) % 6.28318,
        radius: 0.35 + ((p * 37) % 100) / 55,
        y: (((p * 53) % 100) / 50 - 1) * 1.25,
        speed: 0.08 + ((p * 19) % 10) * 0.014,
        size: 0.9 + (p % 3) * 0.55,
        gold: p % 4 === 0
      });
    }

    function getNodeById(id) {
      for (var i = 0; i < SWARM_NODES.length; i++) {
        if (SWARM_NODES[i].id === id) {
          return SWARM_NODES[i];
        }
      }
      return SWARM_NODES[0];
    }

    function updateHud(node) {
      if (!node) return;
      if (hudName) {
        hudName.textContent = node.name;
        hudName.style.color = node.id === "logos" ? "#fde68a" : node.color;
      }
      if (hudRole) hudRole.textContent = node.role;
      if (hudMission) hudMission.textContent = node.mission;
      if (hudStatus) {
        hudStatus.textContent = node.status;
        hudStatus.className = "status-chip " + node.statusClass;
      }
      if (hudNote) hudNote.textContent = node.honestNote;

      if (councilGrid) {
        var cards = councilGrid.querySelectorAll(".agent-card");
        for (var i = 0; i < cards.length; i++) {
          var isSel = cards[i].getAttribute("data-node-id") === node.id;
          cards[i].classList.toggle("is-selected", isSel);
          cards[i].setAttribute("aria-pressed", isSel ? "true" : "false");
        }
      }
    }

    function renderCouncilCards() {
      if (!councilGrid) return;
      councilGrid.innerHTML = "";
      SWARM_NODES.forEach(function (node) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "agent-card" + (node.id === "logos" ? " agent-card--core" : "");
        btn.setAttribute("data-node-id", node.id);
        btn.setAttribute("aria-pressed", node.id === state.selectedId ? "true" : "false");

        var head = document.createElement("div");
        head.className = "agent-card-head";

        var title = document.createElement("span");
        title.className = "agent-card-title";

        var dot = document.createElement("span");
        dot.className = "agent-dot";
        dot.style.backgroundColor = node.color;
        dot.style.boxShadow = "0 0 10px " + node.color;

        title.appendChild(dot);
        title.appendChild(document.createTextNode(node.name));

        var chip = document.createElement("span");
        chip.className = "status-chip " + node.statusClass;
        chip.textContent = node.status;

        head.appendChild(title);
        head.appendChild(chip);

        var domain = document.createElement("div");
        domain.className = "agent-card-domain";
        domain.textContent = node.role;

        var desc = document.createElement("p");
        desc.className = "agent-card-desc";
        desc.textContent = node.mission;

        btn.appendChild(head);
        btn.appendChild(domain);
        btn.appendChild(desc);

        btn.addEventListener("click", function () {
          state.selectedId = node.id;
          updateHud(node);
          if (window.innerWidth < 960) {
            canvas.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });

        btn.addEventListener("mouseenter", function () {
          state.hoveredId = node.id;
          updateHud(node);
        });

        btn.addEventListener("mouseleave", function () {
          state.hoveredId = null;
          updateHud(getNodeById(state.selectedId));
        });

        councilGrid.appendChild(btn);
      });
    }

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      state.width = Math.max(280, Math.floor(rect.width));
      state.height = Math.max(280, Math.floor(rect.height));
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(state.width * state.dpr);
      canvas.height = Math.floor(state.height * state.dpr);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    }

    // 3D projection helpers
    function rotatePoint(x, y, z, yaw, pitch) {
      var cosY = Math.cos(yaw);
      var sinY = Math.sin(yaw);
      var x1 = x * cosY - z * sinY;
      var z1 = x * sinY + z * cosY;

      var cosP = Math.cos(pitch);
      var sinP = Math.sin(pitch);
      var y2 = y * cosP - z1 * sinP;
      var z2 = y * sinP + z1 * cosP;

      return { x: x1, y: y2, z: z2 };
    }

    function project(x, y, z) {
      var r = rotatePoint(x, y, z, state.yaw, state.pitch);
      var camDist = 5.4;
      var scale = Math.min(state.width, state.height) * 0.41;
      var perspective = camDist / (camDist + r.z);
      return {
        x: state.width * 0.5 + r.x * scale * perspective,
        y: state.height * 0.53 - r.y * scale * perspective,
        z: r.z,
        scale: perspective
      };
    }

    function drawLine3D(a, b, color, width) {
      var p1 = project(a[0], a[1], a[2]);
      var p2 = project(b[0], b[1], b[2]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function drawOrbitRing(radius, yOffset, tiltX, color, dashed) {
      var segments = 72;
      ctx.beginPath();
      for (var i = 0; i <= segments; i++) {
        var a = (i / segments) * Math.PI * 2;
        var x = Math.cos(a) * radius;
        var z = Math.sin(a) * radius;
        var y = yOffset + Math.sin(a) * tiltX;
        var pt = project(x, y, z);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.save();
      if (dashed) ctx.setLineDash([4, 6]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    function drawHoloprojectorBase(t) {
      // Concentric emitter rings at base (y = -1.05)
      drawOrbitRing(0.86, -1.05, 0, "rgba(0, 229, 255, 0.28)", false);
      drawOrbitRing(0.62, -1.05, 0, "rgba(245, 196, 81, 0.34)", true);
      drawOrbitRing(0.36, -1.05, 0, "rgba(0, 229, 255, 0.45)", false);

      // Volumetric vertical projection cone from emitter base
      var baseLeft = project(-0.65, -1.05, 0);
      var baseRight = project(0.65, -1.05, 0);
      var topCenter = project(0, 1.1, 0);
      var grad = ctx.createLinearGradient(0, baseLeft.y, 0, topCenter.y);
      grad.addColorStop(0, "rgba(0, 229, 255, 0.16)");
      grad.addColorStop(0.5, "rgba(0, 229, 255, 0.04)");
      grad.addColorStop(1, "rgba(245, 196, 81, 0.08)");
      ctx.beginPath();
      ctx.moveTo(baseLeft.x, baseLeft.y);
      ctx.lineTo(topCenter.x - 16, topCenter.y);
      ctx.lineTo(topCenter.x + 16, topCenter.y);
      ctx.lineTo(baseRight.x, baseRight.y);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Geometric Lighthouse Tower (Octagonal tapering wireframe lattice)
      var tiers = [
        { y: -1.02, r: 0.42 },
        { y: -0.52, r: 0.33 },
        { y: 0.0, r: 0.25 },
        { y: 0.48, r: 0.19 },
        { y: 0.78, r: 0.23 }, // lantern gallery
        { y: 1.05, r: 0.12 }  // apex crown
      ];
      var sides = 8;
      var twist = t * 0.22;

      for (var ti = 0; ti < tiers.length; ti++) {
        var tier = tiers[ti];
        for (var s = 0; s < sides; s++) {
          var a1 = (s / sides) * Math.PI * 2 + twist;
          var a2 = ((s + 1) / sides) * Math.PI * 2 + twist;
          var pA = [Math.cos(a1) * tier.r, tier.y, Math.sin(a1) * tier.r];
          var pB = [Math.cos(a2) * tier.r, tier.y, Math.sin(a2) * tier.r];
          var isLantern = ti === 3 || ti === 4;
          drawLine3D(
            pA,
            pB,
            isLantern ? "rgba(245, 196, 81, 0.65)" : "rgba(0, 229, 255, 0.42)",
            isLantern ? 1.4 : 1.0
          );

          if (ti < tiers.length - 1) {
            var next = tiers[ti + 1];
            var pNext = [Math.cos(a1) * next.r, next.y, Math.sin(a1) * next.r];
            var pDiag = [Math.cos(a2) * next.r, next.y, Math.sin(a2) * next.r];
            drawLine3D(
              pA,
              pNext,
              ti >= 3 ? "rgba(245, 196, 81, 0.52)" : "rgba(0, 229, 255, 0.34)",
              1.05
            );
            if (ti < 3 && s % 2 === 0) {
              drawLine3D(pA, pDiag, "rgba(0, 229, 255, 0.15)", 0.75);
            }
          }
        }
      }

      // Apex crystal tip
      var apex = [0, 1.24, 0];
      for (var k = 0; k < sides; k += 2) {
        var ak = (k / sides) * Math.PI * 2 + twist;
        drawLine3D(
          [Math.cos(ak) * 0.12, 1.05, Math.sin(ak) * 0.12],
          apex,
          "rgba(253, 230, 138, 0.78)",
          1.2
        );
      }

      // Sweeping dual volumetric lighthouse beams from the lantern (y = 0.65)
      var beamAngle = t * 0.75;
      var lanternCenter = project(0, 0.65, 0);
      for (var b = 0; b < 2; b++) {
        var dir = beamAngle + b * Math.PI;
        var spread = 0.17;
        var beamLen = 2.35;
        var tip1 = project(
          Math.cos(dir - spread) * beamLen,
          0.65 + 0.14,
          Math.sin(dir - spread) * beamLen
        );
        var tip2 = project(
          Math.cos(dir + spread) * beamLen,
          0.65 - 0.14,
          Math.sin(dir + spread) * beamLen
        );
        var bGrad = ctx.createLinearGradient(
          lanternCenter.x,
          lanternCenter.y,
          (tip1.x + tip2.x) * 0.5,
          (tip1.y + tip2.y) * 0.5
        );
        bGrad.addColorStop(0, "rgba(253, 230, 138, 0.34)");
        bGrad.addColorStop(0.45, "rgba(0, 229, 255, 0.11)");
        bGrad.addColorStop(1, "rgba(0, 229, 255, 0)");

        ctx.beginPath();
        ctx.moveTo(lanternCenter.x, lanternCenter.y);
        ctx.lineTo(tip1.x, tip1.y);
        ctx.lineTo(tip2.x, tip2.y);
        ctx.closePath();
        ctx.fillStyle = bGrad;
        ctx.fill();
      }

      // Inner rotating Holocron core at y = 0.65 (Lantern / Logos heart)
      var coreGlow = ctx.createRadialGradient(
        lanternCenter.x,
        lanternCenter.y,
        2,
        lanternCenter.x,
        lanternCenter.y,
        36 * lanternCenter.scale
      );
      coreGlow.addColorStop(0, "rgba(255, 250, 220, 0.95)");
      coreGlow.addColorStop(0.32, "rgba(245, 196, 81, 0.55)");
      coreGlow.addColorStop(0.7, "rgba(0, 229, 255, 0.18)");
      coreGlow.addColorStop(1, "rgba(0, 229, 255, 0)");
      ctx.beginPath();
      ctx.arc(lanternCenter.x, lanternCenter.y, 36 * lanternCenter.scale, 0, Math.PI * 2);
      ctx.fillStyle = coreGlow;
      ctx.fill();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, state.width, state.height);

      // Smoothly ease drag rotation
      state.yaw += (state.targetYaw - state.yaw) * 0.08;
      state.pitch += (state.targetPitch - state.pitch) * 0.08;
      if (!state.paused && !state.dragging) {
        state.targetYaw += 0.0022;
      }

      var t = state.time;

      // Ambient orbital tracks for inner (5 nodes) & outer (5 nodes) shells
      drawOrbitRing(1.34, 0.08, 0.18, "rgba(0, 229, 255, 0.22)", false);
      drawOrbitRing(1.92, -0.04, -0.22, "rgba(245, 196, 81, 0.18)", true);

      // Negentropy particles
      for (var i = 0; i < particles.length; i++) {
        var pt = particles[i];
        var a = pt.angle + t * pt.speed;
        var proj = project(
          Math.cos(a) * pt.radius,
          pt.y + Math.sin(t * 0.9 + i) * 0.06,
          Math.sin(a) * pt.radius
        );
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, pt.size * proj.scale, 0, Math.PI * 2);
        ctx.fillStyle = pt.gold
          ? "rgba(245, 196, 81, 0.32)"
          : "rgba(0, 229, 255, 0.28)";
        ctx.fill();
      }

      // Draw central geometric lighthouse
      drawHoloprojectorBase(t);

      // Compute 3D positions for Logos + 10 orbital nodes
      var activeId = state.hoveredId || state.selectedId;
      var projected = [];

      for (var n = 0; n < SWARM_NODES.length; n++) {
        var node = SWARM_NODES[n];
        var x = 0;
        var y = 0.65;
        var z = 0;

        if (node.orbit === 1) {
          var ang1 = node.angleOffset + t * 0.22;
          x = Math.cos(ang1) * 1.34;
          z = Math.sin(ang1) * 1.34;
          y = 0.08 + Math.sin(ang1) * 0.18 + node.elevation * 0.45;
        } else if (node.orbit === 2) {
          var ang2 = node.angleOffset - t * 0.15;
          x = Math.cos(ang2) * 1.92;
          z = Math.sin(ang2) * 1.92;
          y = -0.04 - Math.sin(ang2) * 0.22 + node.elevation * 0.5;
        }

        var pr = project(x, y, z);
        projected.push({
          node: node,
          x3: x,
          y3: y,
          z3: z,
          x: pr.x,
          y: pr.y,
          z: pr.z,
          scale: pr.scale
        });
      }

      // Sort back-to-front so front nodes render cleanly over back nodes
      projected.sort(function (a, b) {
        return b.z - a.z;
      });
      state.projectedNodes = projected;

      // Center point for synaptic beams
      var corePt = project(0, 0.65, 0);

      for (var m = 0; m < projected.length; m++) {
        var item = projected[m];
        var nd = item.node;
        var isActive = nd.id === activeId;
        var isCore = nd.id === "logos";

        // Energy link from Logos core to each orbital node
        if (!isCore) {
          ctx.beginPath();
          ctx.moveTo(corePt.x, corePt.y);
          ctx.lineTo(item.x, item.y);
          ctx.strokeStyle = isActive
            ? nd.color
            : "rgba(0, 229, 255, 0.14)";
          ctx.lineWidth = isActive ? 1.8 : 0.8;
          ctx.stroke();
        }

        var baseRadius = isCore ? 11.5 : 7.8;
        var radius = baseRadius * item.scale * (isActive ? 1.28 : 1);

        // Outer holographic halo
        var glowRadius = radius * (isActive ? 3.2 : 2.2);
        var halo = ctx.createRadialGradient(
          item.x,
          item.y,
          radius * 0.2,
          item.x,
          item.y,
          glowRadius
        );
        halo.addColorStop(0, nd.color);
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.save();
        ctx.globalAlpha = isActive ? 0.65 : 0.34;
        ctx.beginPath();
        ctx.arc(item.x, item.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();
        ctx.restore();

        // Geometric diamond / hexagonal node core
        ctx.beginPath();
        if (isCore) {
          ctx.arc(item.x, item.y, radius, 0, Math.PI * 2);
        } else {
          ctx.moveTo(item.x, item.y - radius);
          ctx.lineTo(item.x + radius, item.y);
          ctx.lineTo(item.x, item.y + radius);
          ctx.lineTo(item.x - radius, item.y);
          ctx.closePath();
        }
        ctx.fillStyle = isActive ? "#ffffff" : nd.color;
        ctx.fill();
        ctx.lineWidth = isActive ? 2 : 1.1;
        ctx.strokeStyle = isActive ? nd.color : "rgba(255, 255, 255, 0.55)";
        ctx.stroke();

        // Selection reticle ring
        if (isActive) {
          ctx.beginPath();
          ctx.arc(item.x, item.y, radius + 6 + Math.sin(t * 4) * 1.6, 0, Math.PI * 2);
          ctx.strokeStyle = nd.color;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        // Crisp label
        ctx.font =
          (isActive || isCore ? "700 " : "600 ") +
          Math.max(10, Math.round(11.5 * item.scale)) +
          'px "Cascadia Code", Consolas, monospace';
        ctx.textAlign = "center";
        ctx.fillStyle = isActive
          ? "#ffffff"
          : isCore
          ? "#fde68a"
          : "rgba(226, 240, 255, 0.88)";
        ctx.fillText(nd.name, item.x, item.y - radius - 8);
      }
    }

    function hitTest(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      var mx = clientX - rect.left;
      var my = clientY - rect.top;
      var best = null;
      var bestDist = 28;
      // Iterate front-to-back (end of projectedNodes array)
      for (var i = state.projectedNodes.length - 1; i >= 0; i--) {
        var item = state.projectedNodes[i];
        var dx = mx - item.x;
        var dy = my - item.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < bestDist) {
          bestDist = dist;
          best = item.node;
        }
      }
      return best;
    }

    canvas.addEventListener("pointerdown", function (e) {
      var hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        state.selectedId = hit.id;
        updateHud(hit);
        return;
      }
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });

    window.addEventListener("pointermove", function (e) {
      if (state.dragging) {
        var dx = e.clientX - state.lastX;
        var dy = e.clientY - state.lastY;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        state.targetYaw += dx * 0.008;
        state.targetPitch = Math.max(-0.65, Math.min(0.85, state.targetPitch + dy * 0.006));
        return;
      }
      var rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        var hit = hitTest(e.clientX, e.clientY);
        var nextHover = hit ? hit.id : null;
        if (nextHover !== state.hoveredId) {
          state.hoveredId = nextHover;
          canvas.style.cursor = hit ? "pointer" : "grab";
          updateHud(hit || getNodeById(state.selectedId));
        }
      }
    });

    window.addEventListener("pointerup", function () {
      state.dragging = false;
    });

    if (toggleBtn) {
      toggleBtn.textContent = state.paused ? "Reanudar órbita" : "Pausar órbita";
      toggleBtn.addEventListener("click", function () {
        state.paused = !state.paused;
        toggleBtn.textContent = state.paused ? "Reanudar órbita" : "Pausar órbita";
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.targetYaw = 0.35;
        state.targetPitch = 0.3;
        state.selectedId = "logos";
        updateHud(getNodeById("logos"));
      });
    }

    resize();
    renderCouncilCards();
    updateHud(getNodeById("logos"));
    window.addEventListener("resize", resize);

    var lastTs = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!state.paused) {
        state.time += dt;
      }
      drawFrame();
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHoloprojector);
  } else {
    initHoloprojector();
  }
})();

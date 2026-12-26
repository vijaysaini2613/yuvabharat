(() => {
  'use strict';

  const SERVICES_DATA = {
    '01': { kicker: 'Firmware & OS', title: 'Firmware development', desc: 'Bare-metal, FreeRTOS, Zephyr, ThreadX. Drivers, HAL, bootloaders, OTA pipelines.', tags: ['C / C++', 'RTOS', 'OTA'] },
    '02': { kicker: 'Hardware & Product', title: 'PCB & hardware design', desc: 'Schematic capture, multi-layer layout, BOM optimization, DFM, bring-up support.', tags: ['KiCad', 'Altium', 'DFM'] },
    '03': { kicker: 'IoT & Validation', title: 'IoT & connected devices', desc: 'BLE 5, Wi-Fi, LTE-M/NB-IoT, LoRa. MQTT/CoAP, cloud dashboards, fleet management.', tags: ['BLE', 'LTE-M', 'MQTT'] },
    '04': { kicker: 'Firmware & OS', title: 'Real-time systems (RTOS)', desc: 'Hard real-time, safety-critical, deterministic schedulers. We live in the microseconds.', tags: ['FreeRTOS', 'Zephyr', 'ThreadX'] },
    '05': { kicker: 'Firmware & OS', title: 'Bootloaders & BSP', desc: 'Secure boot, A/B slots, fault-tolerant OTA, board support packages for Linux & RTOS.', tags: ['Secure boot', 'A/B', 'BSP'] },
    '06': { kicker: 'Firmware & OS', title: 'Driver development', desc: 'Peripheral, sensor and display drivers for Linux, RTOS and bare-metal targets.', tags: ['Linux', 'I2C/SPI', 'MIPI'] },
    '07': { kicker: 'Hardware & Product', title: 'Product design', desc: 'Industrial design, enclosures, mechanical integration, material & finish selection.', tags: ['CAD', 'DFM', 'Enclosures'] },
    '08': { kicker: 'Hardware & Product', title: 'Prototyping', desc: 'Fast-turn proofs-of-concept, dev kits, field-ready demos. From sketch to solder in weeks.', tags: ['PoC', 'Fast-turn', 'Demos'] },
    '09': { kicker: 'IoT & Validation', title: 'Testing & validation', desc: 'HIL rigs, automated regression, pre-compliance for FCC/CE, long-term reliability testing.', tags: ['HIL', 'Pre-comp', 'Reliability'] }
  };

  const CASES_DATA = {
    wearable: {
      kicker: 'Medical · 2024',
      title: '30-day wearable patch',
      img: 'assets/case-wearable-patch.jpg',
      alt: '30-day wearable biosensor patch hardware showcase',
      desc: 'Continuous biosensor monitoring with a month of battery and CE marking in seven months from kickoff. Full scope across Firmware, PCB, and Cloud.',
      tags: ['Firmware', 'PCB', 'Cloud', 'CE-cleared'],
      metrics: [
        { val: '8×', label: 'Battery life' },
        { val: '7mo', label: 'To CE-mark' },
        { val: '99.6%', label: 'Uptime' }
      ]
    },
    soil: {
      kicker: 'Agriculture · 2023',
      title: 'Soil-sensor mesh, 12k nodes',
      img: 'assets/case-soil-mesh.jpg',
      alt: 'Solar-powered soil-sensor mesh IoT node',
      desc: 'LTE-M + BLE bridge nodes deployed across three states. Solar-powered, field-replaceable, survives monsoon.',
      tags: ['LTE-M', 'BLE', 'Solar', 'Field Mesh'],
      metrics: [
        { val: '12k', label: 'Nodes shipped' },
        { val: '5yr', label: 'Battery life' },
        { val: '3', label: 'States deployed' }
      ]
    },
    tilt: {
      kicker: 'CSIR-CBRI · 2026',
      title: 'Real-Time Tilt & Vibration Monitoring System',
      img: 'assets/real/telemetry-kit.jpg',
      alt: 'IP67 tilt and vibration monitoring kit with enclosures and surge protectors',
      contain: true,
      desc: 'Technology transferred by CSIR-Central Building Research Institute (CBRI), Roorkee to M/s Yuva Bharat Technologies, Greater Noida (authorized non-exclusive license, 11 May 2026 – 10 May 2031).',
      highlights: [
        '865–868 MHz LoRa (India ISM)',
        '2 km @ 10 Hz / ~5 km low-freq',
        '0.0057° tri-axial tilt resolution',
        '4 ch × 2 sensors (8 total)',
        '16 GB local receiver storage',
        'Python Flask REST JSON API'
      ],
      tags: ['CSIR-CBRI', 'TRL 8', 'IP67', 'LoRa'],
      pageUrl: 'tilt-vibration-system/',
      pageLabel: 'Full Datasheet',
      metrics: [
        { val: 'TRL 8', label: 'Qualified' },
        { val: '2–5 km', label: 'LoRa range' },
        { val: 'IP67', label: 'Protection' }
      ]
    },
    relay: {
      kicker: 'Industrial · Hardware',
      title: 'ESP32 Multi-Relay Control Board',
      img: 'assets/real/esp32-relay-pcb.jpg',
      alt: 'Custom green ESP32 multi-relay control PCB',
      contain: true,
      desc: 'In-house custom PCB integrating an ESP32 wireless microcontroller, three isolated relay channels, screw-terminal field I/O, and onboard AC/DC power conversion.',
      tags: ['ESP32', 'Custom PCB', '3× Relay', 'AC/DC PSU'],
      metrics: [
        { val: 'ESP32', label: 'Wireless MCU' },
        { val: '3×', label: 'Relays' },
        { val: 'AC/DC', label: 'Onboard PSU' }
      ]
    },
    waterlevel: {
      kicker: 'CSIR-CBRI · Roorkee',
      title: 'Water-Level Measurement System',
      img: 'assets/case-water-level.jpg',
      alt: 'Sub-zero stainless-steel water-level measurement sensor with IP67 junction box',
      desc: 'Density-based water-level measurement system engineered for sub-zero cold-region environments specified down to −40°C, documented in association with CSIR-Central Building Research Institute (CBRI), Roorkee.',
      highlights: [
        'Water-density measurement principles',
        'Specified down to −40°C operation',
        'Sub-zero field environment design',
        'Hydro & cold-region sensing',
        'Research installation context',
        'Environmental monitoring support'
      ],
      tags: ['CSIR-CBRI', '−40°C Rated', 'Density Sensing', 'Hydro R&D'],
      metrics: [
        { val: '−40°C', label: 'Low-temp spec' },
        { val: 'Density', label: 'Sensing mode' },
        { val: 'CBRI', label: 'Institution' }
      ]
    },
    energymeter: {
      kicker: 'CSIR-CBRI · Roorkee',
      title: 'High Current Energy Meter',
      img: 'assets/case-energy-meter.jpg',
      alt: 'High-current 200A industrial energy meter hardware with copper busbars and green waveform display',
      desc: 'Industrial electrical measurement and signal-conditioning hardware engineered for high-current monitoring workloads rated up to 200 Amps, documented with CSIR-Central Building Research Institute (CBRI), Roorkee.',
      highlights: [
        'High-current input up to 200 Amps',
        'Electrical signal acquisition',
        'Signal conditioning circuitry',
        'Structured parameter monitoring',
        'Industrial metering workloads',
        'CBRI Roorkee R&D context'
      ],
      tags: ['CSIR-CBRI', '200 Amps', 'Power Metering', 'Industrial'],
      metrics: [
        { val: '200 A', label: 'Current rating' },
        { val: 'AC/DC', label: 'Signal cond.' },
        { val: 'CBRI', label: 'Institution' }
      ]
    },
    ptz: {
      kicker: 'Healthcare Surveillance',
      title: 'PTZ Camera Surveillance (Delhi MCD Hospital)',
      img: 'assets/case-ptz-camera.jpg',
      alt: 'Matte-black dome PTZ surveillance camera mounted in a contemporary hospital corridor',
      desc: 'Pan-Tilt-Zoom (PTZ) camera surveillance system engineering work for Delhi MCD Hospital, associated with Matrix and VVDN as documented in Yuva Bharat Technologies corporate records. Referenced strictly per supplied project descriptions without implying formal corporate partnership, sole delivery, or endorsement.',
      highlights: [
        'Pan-Tilt-Zoom (PTZ) camera system',
        'Delhi MCD Hospital context',
        'Associated with Matrix',
        'Associated with VVDN',
        'Healthcare surveillance domain'
      ],
      tags: ['PTZ', 'Delhi MCD Hospital', 'Matrix', 'VVDN'],
      metrics: [
        { val: 'PTZ', label: 'Surveillance' },
        { val: 'MCD', label: 'Hospital context' },
        { val: '2', label: 'Assoc. entities' }
      ]
    }
  };

  const PHOTOS_DATA = {
    surge: {
      kicker: 'Field Hardware',
      title: 'IP67 Surge Protection Box (BOX-SP02)',
      img: 'assets/real/surge-box.jpg',
      alt: 'IP67 Surge Protection Box close-up',
      contain: true,
      desc: 'Industrial 12–30V DC surge protection unit (BOX-SP02) with sealed cable glands and RS485 A/B pass-through terminals for controller/PLC lines.',
      tags: ['IP67', '12–30V', 'RS485 A/B', 'Surge Protection']
    },
    probe: {
      kicker: 'Field Hardware',
      title: 'Submersible Industrial Sensor Probe',
      img: 'assets/real/submersible-probe.jpg',
      alt: 'Stainless-steel submersible sensor probe',
      contain: true,
      desc: 'Stainless-steel submersible sensor probe engineered for harsh field environments and continuous monitoring deployments.',
      tags: ['Stainless Steel', 'Submersible', 'Field Ready']
    },
    rs485: {
      kicker: 'Field Hardware',
      title: 'RS485 / Modbus Interface Module',
      img: 'assets/real/rs485-module.jpg',
      alt: 'Compact RS485 Modbus interface module',
      contain: true,
      desc: 'Compact sealed RS485 communication adapter module for industrial telemetry and PLC/sensor integration.',
      tags: ['RS485', 'Modbus', 'Telemetry']
    },
    report: {
      kicker: 'Quality Assurance',
      title: 'Factory Test Report & Shielded Cabling',
      img: 'assets/real/sensor-test-report.jpg',
      alt: 'Shielded sensor cable and printed test report',
      contain: true,
      desc: 'Delivered sensor cable assembly paired with printed factory test documentation and verified wiring specs.',
      tags: ['Validation', 'Test Report', 'QA']
    },
    enclosure: {
      kicker: 'Field Hardware',
      title: 'Weatherproof IP67 Field Enclosure',
      img: 'assets/real/ip67-enclosure.jpg',
      alt: 'Weatherproof gray IP67 enclosure',
      contain: true,
      desc: 'Die-cast weatherproof IP67 junction enclosure fitted with dual sealed cable glands for outdoor installations.',
      tags: ['IP67', 'Enclosure', 'Outdoor']
    },
    kit: {
      kicker: 'Field Hardware',
      title: 'Complete Sensor & Shielded Cable Kit',
      img: 'assets/real/sensor-cable-kit.jpg',
      alt: 'Submersible sensor kit with shielded cable and documentation',
      contain: true,
      desc: 'Ready-to-deploy submersible sensor kit including shielded cable, calibration datasheet, and protective packaging.',
      tags: ['Turnkey Kit', 'Calibration', 'Deployment']
    },
    telemetryKit: {
      kicker: 'Field Hardware · CSIR-CBRI',
      title: 'IP67 Tilt & Vibration Field Telemetry Kit',
      img: 'assets/real/telemetry-kit.jpg',
      alt: 'Complete IP67 tilt and vibration monitoring kit with enclosures and surge boxes',
      contain: true,
      desc: 'Complete field-ready hardware assembly for the CSIR-CBRI licensed Real-Time Tilt & Vibration Monitoring System, including IP67 enclosures and surge protection units.',
      tags: ['CSIR-CBRI', 'TRL 8', 'IP67']
    },
    pcbBench: {
      kicker: 'Prototyping · Custom PCB',
      title: 'ESP32 Control PCB Bench Bring-Up',
      img: 'assets/real/esp32-pcb-bench.jpg',
      alt: 'Custom ESP32 PCB during workbench inspection and bring-up',
      contain: true,
      desc: 'In-house ESP32 multi-relay PCB undergoing hardware inspection, continuity checks, and firmware bring-up on the engineering workbench.',
      tags: ['ESP32', 'PCB Bring-Up', 'Bench Test']
    },
    probeKit: {
      kicker: 'Field Hardware',
      title: 'Industrial Probe Assembly & Accessories',
      img: 'assets/real/sensor-probe-kit.jpg',
      alt: 'Industrial stainless-steel sensor probe kit laid out for deployment',
      contain: true,
      desc: 'Sealed stainless-steel sensor probe kit prepared with field-grade cabling and connector hardware for outdoor telemetry installations.',
      tags: ['Sensor Probe', 'Field Ready', 'Telemetry']
    },
    surgeCable: {
      kicker: 'Field Hardware · Protection',
      title: 'Surge Protection & Armored Cable Set',
      img: 'assets/real/surge-cable-box.jpg',
      alt: 'Surge protection enclosure paired with sealed industrial cable glands',
      contain: true,
      desc: 'Weatherproof surge protection enclosure paired with sealed glands and shielded field cables for harsh industrial telemetry runs.',
      tags: ['Surge Box', 'IP67', 'Shielded Cable']
    },
    handover: {
      kicker: 'Recognition · CSIR-CBRI Roorkee',
      title: 'Technology Transfer & Recognition Handover',
      img: 'assets/real/cbri-handover.jpg',
      alt: 'Award and recognition handover at CSIR-CBRI Roorkee',
      contain: true,
      desc: 'Formal recognition and technology transfer handover moment with CSIR-CBRI Roorkee.',
      tags: ['CSIR-CBRI', 'Roorkee', 'Recognition']
    },
    team: {
      kicker: 'Leadership · CSIR-CBRI Roorkee',
      title: 'Yuva Bharat Technologies Recognition',
      img: 'assets/real/cbri-team-award.jpg',
      alt: 'Yuva Bharat Technologies leadership at CSIR-CBRI Roorkee',
      contain: true,
      desc: 'Team leadership receiving recognition memento alongside CSIR-CBRI Roorkee collaborators.',
      tags: ['Yuva Bharat Technologies', 'CSIR-CBRI', 'Award']
    },
    certificate: {
      kicker: 'Official Certification · 11 May 2026',
      title: 'Certificate of Technology Transferred',
      img: 'assets/real/cbri-certificate.jpg?v=2',
      alt: 'Official CSIR-CBRI Certificate of Technology Transferred',
      contain: true,
      desc: 'Issued by CSIR-Central Building Research Institute, Roorkee to M/s Yuva Bharat Technologies, Greater Noida, Gautam Buddha Nagar, UP – 201 310 for "Real-Time Tilt and Vibration Monitoring System with Wireless Receiver" (valid 11-05-2026 to 10-05-2031).',
      tags: ['CSIR-CBRI', 'Authorized Licensee', '2026–2031']
    },
    hindustan: {
      kicker: 'Press Feature · Hindustan',
      title: 'Smart Traffic Cone for Road & Fog Safety',
      img: 'assets/real/press-hindustan.jpg',
      alt: 'Hindustan press article on Smart Traffic Cone',
      contain: true,
      desc: 'Coverage from Hindustan highlighting the solar-powered Smart Traffic Cone showcased at CSIR-CBRI Roorkee Foundation Day — featuring up to 1 km wireless inter-cone range, fog-zone alert lighting, and anti-tamper hooter alarm.',
      tags: ['Press', 'Hindustan', 'Smart Traffic Cone', 'Solar IoT']
    },
    press: {
      kicker: 'Press Feature · CSIR-CBRI',
      title: 'CSIR-CBRI Roorkee Event Coverage',
      img: 'assets/real/press-cbri.jpg',
      alt: 'Press clipping covering CSIR-CBRI event',
      contain: true,
      desc: 'Newspaper coverage highlighting innovation showcases and collaborative hardware technology demonstrations at CSIR-CBRI Roorkee.',
      tags: ['Press', 'CSIR-CBRI', 'Showcase']
    },
    coneNodes: {
      kicker: 'R&D Prototype · Wireless Nodes',
      title: '3-Node Sensor Mount Prototype',
      img: 'assets/lab/cone-sensor-trio.jpg',
      alt: 'Three wireless sensor node mounts for smart cone testing',
      contain: true,
      desc: 'Benchtop lineup of three mounted wireless sensor units with battery packs prepared for multi-node Smart Traffic Cone field range testing.',
      tags: ['Wireless', 'Smart Cone', 'Prototype']
    },
    sensorCloseup: {
      kicker: 'Hardware Close-Up',
      title: 'Compact Wireless Sensor Node PCB',
      img: 'assets/lab/sensor-node-closeup.jpg',
      alt: 'Close-up of compact wireless sensor node PCB inside enclosure',
      contain: true,
      desc: 'Close-up view of the compact circular sensor PCB mounted inside its protective housing with wired field terminals.',
      tags: ['PCB', 'Sensor Node', 'Enclosure']
    },
    acRelay: {
      kicker: 'Power & Relay Testing',
      title: 'AC Load & Transformer Test Bench',
      img: 'assets/lab/ac-relay-load-bench.jpg',
      alt: 'Multi-transformer AC bulb load relay test bench',
      contain: true,
      desc: 'Three-channel AC load and step-down transformer bench validating relay switching reliability under real lamp loads.',
      tags: ['AC Load', 'Relay', 'Bench Test']
    },
    automationBench: {
      kicker: 'Automation Testbed',
      title: 'Switching & Wiring Verification Bench',
      img: 'assets/lab/automation-wiring-bench.jpg',
      alt: 'Multi-load automation wiring and relay switching bench',
      contain: true,
      desc: 'Multi-load automation testbed combining display module, relay bank, and discrete load switching harness.',
      tags: ['Automation', 'Wiring', 'Verification']
    },
    motorDisplay: {
      kicker: 'Control Systems',
      title: 'DC Motor & Display Control Prototype',
      img: 'assets/lab/motor-display-proto.jpg',
      alt: 'DC motor driver and 7-segment display breadboard prototype',
      contain: true,
      desc: 'Early proof-of-concept pairing a geared DC motor driver with a 7-segment numeric display and microcontroller board.',
      tags: ['Motor Control', 'Display', 'PoC']
    },
    arduinoDebug: {
      kicker: 'Firmware Bring-Up',
      title: 'Microcontroller USB Serial Debugging',
      img: 'assets/lab/arduino-debug-bench.jpg',
      alt: 'Microcontroller board active serial USB debugging',
      contain: true,
      desc: 'Active hardware bring-up and live serial telemetry debugging session during initial firmware validation.',
      tags: ['Bring-Up', 'Serial Debug', 'Firmware']
    },
    breadboardProto: {
      kicker: 'PoC Circuit',
      title: 'Multi-Sensor Breadboard Prototype',
      img: 'assets/lab/breadboard-sensor-proto.jpg',
      alt: 'Breadboard sensor array wiring prototype',
      contain: true,
      desc: 'Rapid breadboard circuit verifying multi-sensor pinout mapping and signal response prior to PCB capture.',
      tags: ['Breadboard', 'Sensors', 'PoC']
    },
    mcuRig: {
      kicker: 'Test Rig',
      title: 'Vertical Microcontroller Bench Rig',
      img: 'assets/lab/mcu-breadboard-rig.jpg',
      alt: 'Vertical microcontroller test rig with jumper harness',
      contain: true,
      desc: 'Compact vertical microcontroller mounting rig wired for continuous power and LED indicator validation.',
      tags: ['MCU', 'Test Rig', 'Validation']
    },
    opticalRig: {
      kicker: 'Sensor Validation',
      title: 'Optical & Beam Trigger Test Bench',
      img: 'assets/lab/optical-trigger-rig.jpg',
      alt: 'Optical and beam trigger sensor test bench',
      contain: true,
      desc: 'Controlled bench setup evaluating optical trigger detection thresholds under varying ambient lighting conditions.',
      tags: ['Optical', 'Trigger', 'Testing']
    }
  };

  /* -------------------------------------------------------------------------
     Inline Hero Auto-Carousel (Slide 0 = Full-Width Video -> Auto-Advances!)
     ------------------------------------------------------------------------- */
  const heroShell = document.querySelector('.nv-hero-shell');
  const slides = Array.from(document.querySelectorAll('.nv-slide'));
  const tabs = Array.from(document.querySelectorAll('.nv-tab'));
  const videoBanner = document.getElementById('videoBanner');
  const introVideo = document.getElementById('introVideo');
  const videoTabFill = document.getElementById('videoTabFill');

  // Keep hero reel matched to viewport orientation on live resize (mobile portrait vs desktop wide)
  const mobileVideoMq = window.matchMedia('(max-width: 640px)');
  const syncIntroVideoSource = (forceReload = false) => {
    if (!introVideo) return;
    const isMob = mobileVideoMq.matches;
    const nextSrc = isMob ? introVideo.dataset.srcMobile : introVideo.dataset.srcDesktop;
    const nextPoster = isMob ? introVideo.dataset.posterMobile : introVideo.dataset.posterDesktop;
    if (nextPoster && introVideo.getAttribute('poster') !== nextPoster) {
      introVideo.setAttribute('poster', nextPoster);
    }
    if (nextSrc && (forceReload || introVideo.getAttribute('src') !== nextSrc)) {
      introVideo.setAttribute('src', nextSrc);
      introVideo.load();
      if (slides[0]?.classList.contains('is-active')) {
        introVideo.play().catch(() => {});
      }
    }
  };
  if (introVideo) {
    syncIntroVideoSource(false);
    if (typeof mobileVideoMq.addEventListener === 'function') {
      mobileVideoMq.addEventListener('change', () => syncIntroVideoSource(true));
    }
  }
  const videoToggleBtn = document.getElementById('videoToggleBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const mobileReplayBtn = document.getElementById('mobileReplayBtn');
  const footerWatchVideo = document.getElementById('footerWatchVideo');

  const SLIDE_MS = 6000;
  let currentSlide = 0;
  let slideTimer = null;
  let videoAdvanceTimer = null;

  const stopTimers = () => {
    clearInterval(slideTimer);
    clearTimeout(videoAdvanceTimer);
    slideTimer = null;
    videoAdvanceTimer = null;
    heroShell?.classList.add('is-paused');
  };

  const resetVideoProgress = () => {
    if (videoTabFill) videoTabFill.style.width = '0%';
  };

  const playHeroVideo = () => {
    if (!introVideo) return;
    clearTimeout(videoAdvanceTimer);
    videoBanner?.classList.remove('is-white-bg');
    resetVideoProgress();
    introVideo.currentTime = 0;
    const p = introVideo.play();
    if (videoToggleBtn) videoToggleBtn.textContent = 'Pause';
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // If autoplay is blocked, show poster & advance cleanly after SLIDE_MS
        if (videoToggleBtn) videoToggleBtn.textContent = 'Play';
        videoBanner?.classList.add('is-white-bg');
        if (videoTabFill) videoTabFill.style.width = '100%';
        videoAdvanceTimer = setTimeout(() => goToSlide(1), SLIDE_MS);
      });
    }
  };

  const goToSlide = (index) => {
    if (!slides.length) return;
    stopTimers();
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    tabs.forEach((t, i) => {
      const active = i === currentSlide;
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', String(active));
      if (active) {
        void t.offsetWidth;
        t.classList.add('is-active');
      }
    });

    if (currentSlide === 0) {
      heroShell?.classList.remove('is-paused');
      playHeroVideo();
    } else {
      introVideo?.pause();
      resetVideoProgress();
      heroShell?.classList.remove('is-paused');
      slideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, SLIDE_MS);
    }
  };

  introVideo?.addEventListener('timeupdate', () => {
    if (currentSlide !== 0 || !introVideo.duration) return;
    const pct = Math.min(100, (introVideo.currentTime / introVideo.duration) * 100);
    if (videoTabFill) videoTabFill.style.width = `${pct}%`;
    // Match the crisp white background seamlessly during the final "YUVA BHARAT TECH" end card
    videoBanner?.classList.toggle('is-white-bg', introVideo.currentTime >= 6.2);
  });

  introVideo?.addEventListener('ended', () => {
    if (currentSlide !== 0) return;
    if (videoTabFill) videoTabFill.style.width = '100%';
    videoBanner?.classList.add('is-white-bg');
    if (videoToggleBtn) videoToggleBtn.textContent = 'Replay';
    // Hold cleanly on "YUVA BHARAT TECH" for 1s, then auto-advance to Slide 1
    videoAdvanceTimer = setTimeout(() => goToSlide(1), 1000);
  });

  videoToggleBtn?.addEventListener('click', () => {
    if (!introVideo) return;
    if (introVideo.ended) {
      playHeroVideo();
    } else if (introVideo.paused) {
      introVideo.play().catch(() => {});
      videoToggleBtn.textContent = 'Pause';
    } else {
      clearTimeout(videoAdvanceTimer);
      introVideo.pause();
      videoToggleBtn.textContent = 'Play';
    }
  });

  nextSlideBtn?.addEventListener('click', () => goToSlide(1));

  const jumpToVideo = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    goToSlide(0);
  };

  replayIntroBtn?.addEventListener('click', jumpToVideo);
  footerWatchVideo?.addEventListener('click', jumpToVideo);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      goToSlide(Number(tab.dataset.target));
    });
  });

  // Continuous auto-advance (never pauses on mouse hover)

  const forceScrollTop = () => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  forceScrollTop();

  // Start immediately on Slide 0 (Video inline on main page!) from the very beginning on every load/reload
  const params = new URLSearchParams(window.location.search);
  const startSlideParam = params.get('slide');
  const navEntry = performance.getEntriesByType?.('navigation')?.[0];
  const isReload = navEntry?.type === 'reload';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isReload && slides.length) {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname);
    }
    forceScrollTop();
    goToSlide(0);
  } else if (slides.length && startSlideParam !== null && !Number.isNaN(Number(startSlideParam))) {
    goToSlide(Number(startSlideParam));
  } else if (slides.length && prefersReduced) {
    goToSlide(1);
  } else if (slides.length) {
    goToSlide(0);
  }

  window.addEventListener('load', () => {
    forceScrollTop();
    if (currentSlide === 0 && introVideo && introVideo.paused && !prefersReduced) {
      playHeroVideo();
    }
  });

  window.addEventListener('pageshow', (e) => {
    forceScrollTop();
    if (e.persisted) {
      goToSlide(0);
    }
  });

  window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
  });

  /* -------------------------------------------------------------------------
     Floating & Draggable Theme Toggle (Crisp NVIDIA White <-> Dark Mode)
     ------------------------------------------------------------------------- */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('ybt-theme-v2');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    html.setAttribute('data-theme', savedTheme);
  }

  let dragActive = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let btnStartLeft = 0;
  let btnStartTop = 0;

  const clampPos = (left, top, el) => {
    const pad = 12;
    const maxL = window.innerWidth - el.offsetWidth - pad;
    const maxT = window.innerHeight - el.offsetHeight - pad;
    return {
      left: Math.min(Math.max(pad, left), Math.max(pad, maxL)),
      top: Math.min(Math.max(pad, top), Math.max(pad, maxT))
    };
  };

  themeToggle?.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragActive = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    const rect = themeToggle.getBoundingClientRect();
    btnStartLeft = rect.left;
    btnStartTop = rect.top;
    themeToggle.setPointerCapture?.(e.pointerId);
  });

  themeToggle?.addEventListener('pointermove', (e) => {
    if (!dragActive) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!dragMoved && Math.hypot(dx, dy) > 5) {
      dragMoved = true;
      themeToggle.classList.add('is-dragging');
    }
    if (!dragMoved) return;
    const pos = clampPos(btnStartLeft + dx, btnStartTop + dy, themeToggle);
    themeToggle.style.left = `${pos.left}px`;
    themeToggle.style.top = `${pos.top}px`;
    themeToggle.style.right = 'auto';
    themeToggle.style.bottom = 'auto';
  });

  const endDrag = () => {
    if (!dragActive) return;
    dragActive = false;
    themeToggle?.classList.remove('is-dragging');
  };

  themeToggle?.addEventListener('pointerup', endDrag);
  themeToggle?.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', () => {
    if (!themeToggle || themeToggle.style.left === '') return;
    const rect = themeToggle.getBoundingClientRect();
    const pos = clampPos(rect.left, rect.top, themeToggle);
    themeToggle.style.left = `${pos.left}px`;
    themeToggle.style.top = `${pos.top}px`;
  });

  themeToggle?.addEventListener('click', (e) => {
    if (dragMoved) {
      e.preventDefault();
      dragMoved = false;
      return;
    }
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ybt-theme-v2', next);
  });

  /* -------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const closeDrawer = () => {
    menuToggle?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.classList.remove('is-open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileDrawer?.querySelectorAll('a').forEach((l) => l.addEventListener('click', closeDrawer));
  mobileReplayBtn?.addEventListener('click', () => {
    closeDrawer();
    jumpToVideo();
  });

  /* -------------------------------------------------------------------------
     Service Filter Tabs
     ------------------------------------------------------------------------- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('.service-card');
  const servicesGrid = document.getElementById('servicesGrid');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      serviceCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
      if (servicesGrid) {
        servicesGrid.scrollLeft = 0;
      }
    });
  });

  /* -------------------------------------------------------------------------
     Dedicated /gallery/ Page Category Filter Tabs
     ------------------------------------------------------------------------- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.full-gallery-card');

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.galleryFilter;
      galleryFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      galleryCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.galleryCat === cat;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* -------------------------------------------------------------------------
     Continuous Smooth Auto-Flow Process Track (0% -> 100% linear glide)
     ------------------------------------------------------------------------- */
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  const processPills = Array.from(document.querySelectorAll('.process-pill'));
  const processProgress = document.getElementById('processProgress');
  const PROCESS_STEP_MS = 3200;
  const PROCESS_TOTAL_MS = PROCESS_STEP_MS * (processSteps.length || 4);
  let processStartTime = performance.now();
  let lastActiveProcessIdx = -1;

  const updateProcessActiveCard = (idx) => {
    if (idx === lastActiveProcessIdx) return;
    lastActiveProcessIdx = idx;
    processSteps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    processPills.forEach((p, i) => {
      const active = i === idx;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
  };

  const tickProcessFlow = (now) => {
    const elapsed = (now - processStartTime) % PROCESS_TOTAL_MS;
    const progress = elapsed / PROCESS_TOTAL_MS; // 0.0 -> 1.0 continuously
    if (processProgress) {
      processProgress.style.width = `${progress * 100}%`;
    }
    const idx = Math.min(
      processSteps.length - 1,
      Math.floor(progress * processSteps.length)
    );
    updateProcessActiveCard(idx);
    requestAnimationFrame(tickProcessFlow);
  };

  const jumpToProcessStep = (i) => {
    processStartTime = performance.now() - i * PROCESS_STEP_MS;
    updateProcessActiveCard(i);
    if (processProgress) {
      processProgress.style.width = `${(i / processSteps.length) * 100}%`;
    }
  };

  if (processSteps.length) {
    processSteps.forEach((step, i) => {
      step.addEventListener('click', () => jumpToProcessStep(i));
    });
    processPills.forEach((pill, i) => {
      pill.addEventListener('click', () => jumpToProcessStep(i));
    });
    updateProcessActiveCard(0);
    requestAnimationFrame(tickProcessFlow);
  }

  /* -------------------------------------------------------------------------
     Mobile Industries Accordion (Uniform cards: tap to reveal description)
     ------------------------------------------------------------------------- */
  const industryCards = Array.from(document.querySelectorAll('.industry-card'));
  const mobileMq = window.matchMedia('(max-width: 640px)');

  const syncIndustryA11y = () => {
    const isMobile = mobileMq.matches;
    industryCards.forEach((card) => {
      if (isMobile) {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-expanded', String(card.classList.contains('is-open')));
      } else {
        card.removeAttribute('role');
        card.removeAttribute('tabindex');
        card.removeAttribute('aria-expanded');
        card.classList.remove('is-open');
      }
    });
  };

  const toggleIndustryCard = (card) => {
    if (!mobileMq.matches) return;
    const willOpen = !card.classList.contains('is-open');
    industryCards.forEach((c) => {
      const open = c === card && willOpen;
      c.classList.toggle('is-open', open);
      c.setAttribute('aria-expanded', String(open));
    });
  };

  industryCards.forEach((card) => {
    card.addEventListener('click', () => toggleIndustryCard(card));
    card.addEventListener('keydown', (e) => {
      if (mobileMq.matches && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        toggleIndustryCard(card);
      }
    });
  });

  syncIndustryA11y();
  mobileMq.addEventListener?.('change', syncIndustryA11y);

  /* -------------------------------------------------------------------------
     Selected Work Horizontal Slider Controls (Desktop/Tablet)
     ------------------------------------------------------------------------- */
  const workSlider = document.getElementById('workSlider');
  const workPrevBtn = document.getElementById('workPrevBtn');
  const workNextBtn = document.getElementById('workNextBtn');

  const updateWorkArrows = () => {
    if (!workSlider || !workPrevBtn || !workNextBtn) return;
    const maxScroll = workSlider.scrollWidth - workSlider.clientWidth;
    workPrevBtn.disabled = workSlider.scrollLeft <= 4;
    workNextBtn.disabled = workSlider.scrollLeft >= maxScroll - 4;
  };

  const slideWorkBy = (dir) => {
    if (!workSlider) return;
    const card = workSlider.querySelector('.case-card');
    const step = card ? card.offsetWidth + 22 : workSlider.clientWidth * 0.5;
    workSlider.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  if (workSlider && workPrevBtn && workNextBtn) {
    workPrevBtn.addEventListener('click', () => slideWorkBy(-1));
    workNextBtn.addEventListener('click', () => slideWorkBy(1));
    workSlider.addEventListener('scroll', updateWorkArrows, { passive: true });
    window.addEventListener('resize', updateWorkArrows);
    updateWorkArrows();
  }

  /* -------------------------------------------------------------------------
     Detail Modal
     ------------------------------------------------------------------------- */
  const modal = document.getElementById('detailModal');
  const modalClose = document.getElementById('modalClose');
  const modalDismiss = document.getElementById('modalDismiss');
  const modalCta = document.getElementById('modalCta');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalImg = document.getElementById('modalImg');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalMetrics = document.getElementById('modalMetrics');
  const messageInput = document.getElementById('message');
  let activeSubject = '';

  const BASE_PATH = document.documentElement.dataset.base || '';
  const resolveAsset = (p) => {
    if (!p || /^(https?:|\/|data:)/.test(p)) return p;
    return BASE_PATH + p;
  };

  const openModal = ({ kicker, title, desc, tags, img, alt, metrics, contain, pageUrl, pageLabel, highlights }) => {
    activeSubject = title;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;

    // Structured NVIDIA-style summary + crisp highlight bullets inside #modalDesc
    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const derivedBullets = highlights || (desc && desc.includes(',') && !img
      ? desc.split(/[.,]/).map((s) => s.trim()).filter((s) => s.length > 2 && s.length < 42).slice(0, 6)
      : []);

    if (derivedBullets.length >= 2) {
      modalDesc.innerHTML = `<span class="modal-desc-lead">${escapeHtml(desc)}</span><ul class="modal-spec-bullets">${derivedBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;
    } else {
      modalDesc.textContent = desc;
    }

    if (img) {
      modalImg.src = resolveAsset(img);
      modalImg.alt = alt || title;
      modalMedia.classList.toggle('is-contain', Boolean(contain));
      modalMedia.hidden = false;
    } else {
      modalMedia.hidden = true;
      modalMedia.classList.remove('is-contain');
      modalImg.removeAttribute('src');
    }

    modalTags.innerHTML = (tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');

    if (metrics && metrics.length) {
      modalMetrics.innerHTML = metrics
        .map((m) => `<div class="metric"><span class="metric-val">${escapeHtml(m.val)}</span><span class="metric-label">${escapeHtml(m.label)}</span></div>`)
        .join('');
      modalMetrics.hidden = false;
    } else {
      modalMetrics.hidden = true;
      modalMetrics.innerHTML = '';
    }

    // Optional dedicated page button (e.g. Full Datasheet -> tilt-vibration-system.html)
    const oldExtra = modal.querySelector('.modal-extra-link');
    oldExtra?.remove();
    if (pageUrl) {
      const a = document.createElement('a');
      a.href = resolveAsset(pageUrl);
      a.className = 'btn btn-outline modal-extra-link';
      a.innerHTML = `${escapeHtml(pageLabel || 'View Full Page')} &rsaquo;`;
      modalDismiss?.before(a);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.service-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = SERVICES_DATA[btn.dataset.serviceId];
      if (d) openModal(d);
    });
  });

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = CASES_DATA[btn.dataset.openCase];
      if (d) openModal(d);
    });
  });

  document.querySelectorAll('[data-open-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = PHOTOS_DATA[btn.dataset.openPhoto];
      if (d) openModal(d);
    });
  });

  modalCta?.addEventListener('click', () => {
    if (activeSubject && messageInput && !messageInput.value.trim()) {
      messageInput.value = `Interested in: ${activeSubject}\n`;
    }
    closeModal();
  });

  modalClose?.addEventListener('click', closeModal);
  modalDismiss?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });

  /* -------------------------------------------------------------------------
     Footer Subscribe Control (Preview Mode)
     ------------------------------------------------------------------------- */
  const footerSubscribeBtn = document.getElementById('footerSubscribeBtn');
  const footerSubForm = document.getElementById('footerSubForm');
  const footerSubEmail = document.getElementById('footerSubEmail');
  const footerSubMsg = document.getElementById('footerSubMsg');

  footerSubscribeBtn?.addEventListener('click', () => {
    footerSubscribeBtn.hidden = true;
    footerSubForm.hidden = false;
    footerSubMsg.textContent = '';
    footerSubEmail?.focus();
  });

  footerSubForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = footerSubEmail.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      footerSubMsg.textContent = 'Enter a valid email address.';
      footerSubEmail.focus();
      return;
    }
    footerSubForm.hidden = true;
    footerSubscribeBtn.hidden = false;
    footerSubEmail.value = '';
    footerSubMsg.textContent = 'Subscribed (preview mode).';
  });

  /* -------------------------------------------------------------------------
     Contact Form Validation
     ------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name) {
      formStatus.className = 'form-status is-error';
      formStatus.textContent = 'Please enter your name.';
      document.getElementById('name').focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.className = 'form-status is-error';
      formStatus.textContent = 'Please enter a valid work email address.';
      document.getElementById('email').focus();
      return;
    }
    formStatus.className = 'form-status is-success';
    formStatus.textContent = `Thanks, ${name}. Inquiry captured (preview mode — connect your form endpoint before launch).`;
    contactForm.reset();
  });

  /* -------------------------------------------------------------------------
     Clean URLs: Smooth scroll to #sections without putting #hash in the URL
     ------------------------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = href === '#top' ? document.body : document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  /* -------------------------------------------------------------------------
     Scroll Spy & Back to Top
     ------------------------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.primary-nav .nav-link, .secondary-nav .nav-link');
  const trackedSections = [...navLinks]
    .map((l) => l.getAttribute('href'))
    .filter((href) => href && href.startsWith('#') && href.length > 1)
    .map((href) => document.querySelector(href))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    backToTop?.classList.toggle('is-visible', y > 480);
    if (!trackedSections.length) return;
    let activeId = '';
    for (const sec of trackedSections) {
      if (y + 140 >= sec.offsetTop) activeId = `#${sec.id}`;
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === activeId));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();

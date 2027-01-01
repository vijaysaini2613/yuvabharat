(() => {
  'use strict';

  const BASE_PATH = document.documentElement.dataset.base || '';
  const resolveAsset = (path) => {
    if (!path) return '';
    if (/^(https?:|data:|mailto:|tel:|\.\.?\/)/.test(path)) return path;
    return BASE_PATH + path;
  };

  /* -------------------------------------------------------------------------
     Verified Service, Case Study & Hardware Photo Data
     ------------------------------------------------------------------------- */
  const SERVICES_DATA = {
    '01': {
      kicker: 'Firmware & Embedded Software',
      title: 'Firmware development',
      desc: 'Bare-metal, FreeRTOS, Zephyr, ThreadX. Drivers, HAL, bootloaders, and OTA pipelines built for production reliability.',
      tags: ['C / C++', 'RTOS', 'OTA']
    },
    '02': {
      kicker: 'Hardware & Product Engineering',
      title: 'PCB & hardware design',
      desc: 'Schematic capture, multi-layer layout, BOM optimization, DFM review, and hands-on bring-up support.',
      tags: ['KiCad', 'Altium', 'DFM']
    },
    '03': {
      kicker: 'Connectivity & Validation',
      title: 'IoT & connected devices',
      desc: 'BLE 5, Wi-Fi, LTE-M/NB-IoT, and LoRa. MQTT/CoAP telemetry, cloud dashboards, and fleet management.',
      tags: ['BLE 5', 'LTE-M', 'LoRa', 'MQTT']
    },
    '04': {
      kicker: 'Firmware & Embedded Software',
      title: 'Real-time systems (RTOS)',
      desc: 'Hard real-time, safety-critical, deterministic schedulers engineered for predictable microsecond response.',
      tags: ['FreeRTOS', 'Zephyr', 'ThreadX']
    },
    '05': {
      kicker: 'Firmware & Embedded Software',
      title: 'Bootloaders & BSP',
      desc: 'Secure boot, A/B update slots, fault-tolerant OTA, and board support packages for Linux and RTOS targets.',
      tags: ['Secure Boot', 'A/B OTA', 'BSP']
    },
    '06': {
      kicker: 'Firmware & Embedded Software',
      title: 'Driver development',
      desc: 'Peripheral, sensor, and display drivers across Linux, RTOS, and bare-metal embedded targets.',
      tags: ['Linux', 'I2C / SPI', 'MIPI']
    },
    '07': {
      kicker: 'Hardware & Product Engineering',
      title: 'Product design',
      desc: 'Industrial design, weatherproof enclosures, mechanical integration, and material/finish selection.',
      tags: ['CAD', 'DFM', 'Enclosures']
    },
    '08': {
      kicker: 'Hardware & Product Engineering',
      title: 'Prototyping',
      desc: 'Fast-turn proofs-of-concept, development kits, and field-ready demos — from schematic to solder in weeks.',
      tags: ['PoC', 'Fast-Turn', 'Field Demos']
    },
    '09': {
      kicker: 'Connectivity & Validation',
      title: 'Testing & validation',
      desc: 'HIL rigs, automated regression suites, pre-compliance for FCC/CE, and long-term reliability testing.',
      tags: ['HIL', 'Pre-Compliance', 'Reliability']
    }
  };

  const CASES_DATA = {
    wearable: {
      kicker: 'Medical Devices · 2024',
      title: '30-Day Wearable Biosensor Patch',
      img: 'assets/case-wearable-patch.jpg',
      alt: '30-day wearable biosensor patch hardware showcase',
      desc: 'Continuous biosensor monitoring with a month of battery life and CE marking achieved in seven months from kickoff across firmware, PCB, and cloud.',
      tags: ['Firmware', 'PCB', 'Cloud', 'CE-Cleared'],
      metrics: [
        { val: '8×', label: 'Battery life' },
        { val: '7 mo', label: 'To CE-mark' },
        { val: '99.6%', label: 'Field uptime' }
      ]
    },
    soil: {
      kicker: 'Agriculture · 2023',
      title: 'Soil-Sensor Mesh — 12,000+ Nodes',
      img: 'assets/case-soil-mesh.jpg',
      alt: 'Solar-powered soil-sensor mesh IoT node',
      desc: 'LTE-M + BLE solar-powered bridge nodes deployed across three states — field-replaceable and engineered for monsoon durability.',
      tags: ['LTE-M', 'BLE', 'Solar', 'Field Mesh'],
      metrics: [
        { val: '12k+', label: 'Nodes shipped' },
        { val: '5 yr', label: 'Battery life' },
        { val: '3', label: 'States deployed' }
      ]
    },
    tilt: {
      kicker: 'CSIR-CBRI Roorkee · TRL 8',
      title: 'Real-Time Tilt & Vibration Monitoring System',
      img: 'assets/real/telemetry-kit.jpg',
      alt: 'IP67 tilt and vibration monitoring hardware kit with enclosures and surge protectors',
      desc: 'Authorized non-exclusive technology transferred from CSIR–Central Building Research Institute (CBRI), Roorkee to M/s Yuva Bharat Technologies (11 May 2026 – 10 May 2031).',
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
      kicker: 'Industrial · Custom PCB',
      title: 'ESP32 Multi-Relay Control Board',
      img: 'assets/real/esp32-relay-pcb.jpg',
      alt: 'Custom green ESP32 multi-relay control PCB',
      contain: true,
      desc: 'In-house custom PCB integrating an ESP32 wireless microcontroller, three isolated relay channels, screw-terminal field I/O, and onboard AC/DC power conversion.',
      tags: ['ESP32', 'Custom PCB', '3× Relays', 'AC/DC PSU'],
      metrics: [
        { val: 'ESP32', label: 'Wireless MCU' },
        { val: '3×', label: 'Relays' },
        { val: 'AC/DC', label: 'Onboard PSU' }
      ]
    },
    cone: {
      kicker: 'Highway Safety IoT · CSIR-CBRI',
      title: 'Smart Traffic Cone System',
      img: 'assets/lab/smart-traffic-cones.jpg',
      alt: 'Smart Traffic Cone safety trio labeled Slave I cone, Slave II cone, and Master cone',
      contain: true,
      desc: 'LoRa-based Master/Slave wireless traffic cone coordination network documented for the Varanasi State Highway Project and showcased at CSIR-CBRI Foundation Day for fog safety and tamper alerts.',
      tags: ['LoRa', 'Solar', 'Road Safety', 'Master/Slave'],
      pageUrl: 'prototyping-lab/',
      pageLabel: 'Explore R&D Lab',
      metrics: [
        { val: '1 km', label: 'Wireless range' },
        { val: 'Solar', label: 'Powered' },
        { val: 'LoRa', label: 'Link layer' }
      ]
    },
    waterlevel: {
      kicker: 'CSIR-CBRI · Hydro R&D',
      title: 'Water-Level Measurement System',
      img: 'assets/case-water-level.jpg',
      alt: 'Sub-zero stainless-steel water-level measurement sensor with IP67 junction box',
      desc: 'Density-based water-level measurement system engineered for extreme cold-region environments specified down to −40°C, documented in association with CSIR-Central Building Research Institute (CBRI), Roorkee.',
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
      kicker: 'CSIR-CBRI · Energy',
      title: 'High Current Energy Meter',
      img: 'assets/case-energy-meter.jpg',
      alt: 'High-current 200A industrial energy meter hardware with copper busbars',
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
      desc: 'Pan-Tilt-Zoom (PTZ) camera surveillance system engineering work for Delhi MCD Hospital, associated with Matrix and VVDN per Yuva Bharat Technologies corporate documentation. Referenced strictly without implying formal corporate partnership, sole delivery, or endorsement.',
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
        { val: 'MCD', label: 'Hospital' },
        { val: '2', label: 'Assoc. entities' }
      ]
    },
    watercontroller: {
      kicker: 'Water Conservation · Smart IoT',
      title: 'Wireless Overhead Water-Level Controller',
      img: 'assets/case-water-controller.jpg',
      alt: 'Wireless overhead water-level controller mounted beside stainless-steel pipe and rooftop tank',
      desc: 'At YUVA BHARAT TECHNOLOGIES, we believe that every drop of water matters. Through continuous innovation and advanced technology, we develop smart water management solutions, including wireless overhead water-level controllers for residential, domestic, and industrial applications. Our vision and mission are to achieve over 30% reduction in water wastage through intelligent automation and innovative water conservation technologies, empowering communities and industries to use water responsibly while preserving this invaluable resource for future generations.',
      highlights: [
        'Wireless overhead tank level monitoring',
        'Residential, domestic & industrial controllers',
        'Intelligent automated pump control',
        'Target: >30% reduction in water wastage',
        'Indigenous Indian smart water innovation',
        'Reliable, resource-conserving operation'
      ],
      tags: ['Water Conservation', 'Wireless IoT', '>30% Wastage Goal', 'Make in India'],
      metrics: [
        { val: '>30%', label: 'Wastage goal' },
        { val: 'Wireless', label: 'Tank control' },
        { val: 'Home + Ind.', label: 'Applications' }
      ]
    },
    agridrone: {
      kicker: 'Indigenous R&D · AI Agriculture',
      title: 'Made-in-India AI-Driven Agricultural Drone',
      img: 'assets/case-agri-drone.jpg',
      alt: 'Made-in-India AI-powered agricultural drone spraying crops over green Indian farmland',
      desc: 'At YUVA BHARAT TECHNOLOGIES, we are committed to advancing indigenous drone technology through innovation, research, and development. Our mission is to develop Made-in-India, AI-powered multipurpose drones that transform traditional agricultural practices into intelligent, efficient, and sustainable farming solutions.',
      highlights: [
        'AI-Assisted Precision Agriculture: Targeted operations',
        'Smart Fertilizer Spraying: Controlled minimal wastage',
        'Efficient Water Distribution: Drone-based spraying',
        'Intelligent Crop Monitoring: Better farming decisions',
        'Sustainable Farming: Resource-efficient practices',
        'Indigenous Made-in-India R&D platform'
      ],
      tags: ['AI Drone', 'Precision Ag', 'Smart Spraying', 'Made in India'],
      metrics: [
        { val: 'AI', label: 'Precision ops' },
        { val: 'Dual', label: 'Fert. + water' },
        { val: 'India', label: 'Indigenous' }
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
      tags: ['IP67', '12–30V DC', 'RS485 A/B', 'Surge Protection']
    },
    probe: {
      kicker: 'Field Hardware',
      title: 'Submersible Industrial Sensor Probe',
      img: 'assets/real/submersible-probe.jpg',
      alt: 'Stainless-steel submersible sensor probe',
      contain: true,
      desc: 'Precision stainless-steel industrial submersible sensor probe with weatherproof cable termination for harsh field installations.',
      tags: ['Stainless Steel', 'Submersible', 'Field Sensing']
    },
    rs485: {
      kicker: 'Field Hardware',
      title: 'RS485 Modbus Interface Module',
      img: 'assets/real/rs485-module.jpg',
      alt: 'RS485 Modbus interface adapter module',
      contain: true,
      desc: 'Compact industrial RS485 serial interface adapter enabling noise-immune differential communication across long factory and field runs.',
      tags: ['RS485', 'Modbus', 'Industrial I/O']
    },
    report: {
      kicker: 'Quality & Testing',
      title: 'Factory Test Report & Shielded Cabling',
      img: 'assets/real/sensor-test-report.jpg',
      alt: 'Shielded sensor cable with printed factory test report',
      contain: true,
      desc: 'Pre-deployment verification package combining shielded sensor cabling with documented factory calibration and test results.',
      tags: ['QA Report', 'Calibration', 'Shielded Cable']
    },
    enclosure: {
      kicker: 'Field Hardware',
      title: 'Weatherproof IP67 Field Enclosure',
      img: 'assets/real/ip67-enclosure.jpg',
      alt: 'Weatherproof gray IP67 field enclosure',
      contain: true,
      desc: 'Ingress-protected field housing rated IP67 for dust-tight, water-resistant industrial telemetry deployments (−20°C to 50°C enclosure spec).',
      tags: ['IP67', 'Weatherproof', 'Field Housing']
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
      tags: ['Leadership', 'CSIR-CBRI', 'Team']
    },
    ybtTeam: {
      kicker: 'Team · Yuva Bharat Technologies',
      title: 'Innovation for New India',
      img: 'assets/real/ybt-team-showcase.jpg',
      alt: 'Yuva Bharat Technologies team members presenting Innovation for New India banner',
      contain: true,
      desc: 'Yuva Bharat Technologies team members presenting the company banner — Innovation for New India.',
      tags: ['Yuva Bharat Technologies', 'Team', 'Made in India']
    },
    iimtVisit: {
      kicker: 'Academic Collaboration · 5 Dec 2026',
      title: 'IIMT University Industrial Visit to Sundak Solar Solutions',
      img: 'assets/real/iimt-industrial-visit-sundak.jpg',
      alt: 'IIMT University Meerut Electrical and Electronics Engineering students and faculty during industrial visit to Sundak Solar Solutions Pvt. Ltd. on 5 December 2026',
      contain: true,
      desc: 'Students and faculty from the Department of Electrical and Electronics Engineering, School of Engineering and Technology, IIMT University, Meerut during an industrial visit to Sundak Solar Solutions Pvt. Ltd. on 5th December 2026.',
      tags: ['IIMT University', 'Industrial Visit', 'Solar Energy', 'Dec 2026']
    },
    techDayMay2026: {
      kicker: 'CSIR Event · May 2026',
      title: 'National Technology Day — Monthly Technology Transfer Program',
      img: 'assets/real/csir-national-tech-day-may-2026.jpg',
      alt: 'Group photograph on stage at the CSIR Monthly Technology Transfer Program and National Technology Day event in May 2026',
      desc: 'Participants gathered on stage during the CSIR Monthly Technology Transfer Program (May 2026) celebrating National Technology Day.',
      tags: ['CSIR', 'National Technology Day', 'Technology Transfer', 'May 2026']
    },
    csirStageGroup: {
      kicker: 'CSIR Event · May 2026',
      title: 'National Technology Day — Dignitaries & Stage Group',
      img: 'assets/real/csir-stage-group-may-2026.jpg',
      alt: 'Dignitaries and team members standing behind the CSIR podium on stage during National Technology Day, May 2026',
      desc: 'Dignitaries, scientists, and industry participants lined up on stage behind the CSIR podium during the Monthly Technology Transfer Program (May 2026).',
      tags: ['CSIR', 'National Technology Day', 'May 2026']
    },
    csirAuditorium: {
      kicker: 'CSIR Event · May 2026',
      title: 'Monthly Technology Transfer Program — Auditorium Gathering',
      img: 'assets/real/csir-auditorium-may-2026.jpg',
      alt: 'Wide auditorium photograph of scientists, dignitaries, and attendees during the CSIR Monthly Technology Transfer Program in May 2026',
      desc: 'Full auditorium gathering of scientists, faculty, and industry partners during the CSIR Monthly Technology Transfer Program (May 2026).',
      tags: ['CSIR', 'Auditorium', 'Technology Transfer', 'May 2026']
    },
    csirAgreement: {
      kicker: 'CSIR-CBRI · Technology Transfer',
      title: 'Technology Transfer Agreement Exchange',
      img: 'assets/real/csir-agreement-exchange.jpg',
      alt: 'Formal exchange of technology transfer agreement folder on stage with CSIR-CBRI officials',
      desc: 'Formal exchange of technology transfer documentation on stage with CSIR-CBRI dignitaries and officials.',
      tags: ['CSIR-CBRI', 'Technology Transfer', 'Ceremony']
    },
    csirExhStall: {
      kicker: 'Exhibition · CSIR-CBRI Showcase',
      title: 'Yuva Bharat Technologies Exhibition Stall at CSIR-CBRI',
      img: 'assets/real/csir-ybt-exhibition-stall.jpg',
      alt: 'Outdoor Yuva Bharat Technologies exhibition stall at CSIR-CBRI featuring smart traffic cones, technical posters, and a live monitoring dashboard',
      desc: 'Live outdoor technology showcase at CSIR-CBRI featuring smart wireless traffic cones, telemetry hardware, real-time monitoring dashboard, and snow avalanche monitoring posters.',
      tags: ['CSIR-CBRI', 'Exhibition', 'Smart Traffic Cones', 'Live Demo']
    },
    ivGear: {
      kicker: 'Medical R&D · Actuator Prototype',
      title: 'Smart IV Gear-Cam Flow-Control Mechanism',
      img: 'assets/lab/iv-actuator-gear-mechanism.jpg',
      alt: '3D-printed servo-driven gear-cam IV pinch flow-control actuator internal view',
      contain: true,
      desc: 'Top-open view of the 3D-printed dual-cam gear mechanism driven by a micro-servo to pinch or regulate IV fluid tubing accurately during automatic shutoff and flow control.',
      tags: ['Smart IV', 'Gear-Cam', '3D-Printed', 'Medical R&D']
    },
    ivFront: {
      kicker: 'Medical R&D · Mechanical Housing',
      title: 'Smart IV Flow-Control Housing (Front View)',
      img: 'assets/lab/iv-actuator-front.jpg',
      alt: '3D-printed Smart IV flow-control housing front view with dual tubing guides',
      contain: true,
      desc: 'Front view of the 3D-printed flow-control actuator enclosure showing the dual alignment ports and internal pinion gear assembly.',
      tags: ['Smart IV', 'Enclosure', 'Prototyping']
    },
    ivServo: {
      kicker: 'Medical R&D · Servo Drive',
      title: 'Micro-Servo Actuator Mount & Harness',
      img: 'assets/lab/iv-actuator-servo-rear.jpg',
      alt: 'Micro-servo actuator rear mounting and harness for IV flow control',
      contain: true,
      desc: 'Rear view showing the compact micro-servo actuator mounted directly onto the 3D-printed housing with its 3-pin control harness.',
      tags: ['Smart IV', 'Micro-Servo', 'Flow Control']
    },
    ivSchematic: {
      kicker: 'Medical R&D · Circuit Design',
      title: 'ESP32 / LM358 Signal-Conditioning Schematic',
      img: 'assets/lab/iv-controller-schematic.jpg',
      alt: 'Proteus 8 schematic capture showing LM358 op-amp signal conditioning powered by 3.3V ESP32 supply',
      contain: true,
      desc: 'Proteus 8 schematic capture illustrating the LM358 op-amp signal-conditioning stage with 1 µF coupling capacitor, resistive bias network, and 3.3 V supply from the ESP32 controller.',
      tags: ['Proteus 8', 'ESP32', 'LM358', 'Signal Conditioning']
    },
    certificate: {
      kicker: 'Official Certificate',
      title: 'CSIR-CBRI Certificate of Technology Transferred',
      img: 'assets/real/cbri-certificate.jpg?v=2',
      alt: 'Official CSIR-CBRI Roorkee Certificate of Technology Transferred to M/s Yuva Bharat Technologies',
      contain: true,
      desc: 'Authorized non-exclusive license issued by CSIR–Central Building Research Institute, Roorkee to M/s Yuva Bharat Technologies, Greater Noida (UP – 201 310) for Real-Time Tilt and Vibration Monitoring System with Wireless Receiver (11 May 2026 – 10 May 2031).',
      tags: ['Authorized Licensee', '5-Year Transfer', 'CSIR-CBRI']
    },
    hindustan: {
      kicker: 'Press Coverage · Hindustan',
      title: 'Smart Traffic Cone Featured in Hindustan',
      img: 'assets/real/press-hindustan.jpg',
      alt: 'Hindustan newspaper article featuring Smart Traffic Cone at CSIR-CBRI Roorkee',
      contain: true,
      desc: 'Hindustan press coverage highlighting the solar-powered Master/Slave Smart Traffic Cone system showcased at CSIR-CBRI Roorkee Foundation Day.',
      tags: ['Hindustan Press', 'Smart Traffic Cone', 'Foundation Day']
    },
    press: {
      kicker: 'Press Coverage · CSIR-CBRI',
      title: 'CSIR-CBRI Roorkee Event & Showcase Coverage',
      img: 'assets/real/press-cbri.jpg',
      alt: 'Newspaper coverage of CSIR-CBRI Roorkee event and technology showcase',
      contain: true,
      desc: 'Media feature documenting CSIR-CBRI Roorkee technology demonstration and institutional collaboration.',
      tags: ['Press', 'CSIR-CBRI', 'Roorkee']
    },
    coneNodes: {
      kicker: 'Prototyping Lab · Highway Safety',
      title: 'Smart Traffic Cone Wireless Trio',
      img: 'assets/lab/smart-traffic-cones.jpg',
      alt: 'Smart Traffic Cone trio labeled Slave I cone, Slave II cone, and Master cone',
      contain: true,
      desc: 'Solar-powered Master, Slave I, and Slave II wireless traffic cones designed for up to 1 km range, fog alert lighting, and anti-tamper hooter protection.',
      tags: ['LoRa', 'Solar', 'Varanasi Highway']
    },
    sensorCloseup: {
      kicker: 'Prototyping Lab',
      title: 'Wireless Sensor Node Enclosure',
      img: 'assets/lab/sensor-node-closeup.jpg?v=2',
      alt: 'Close-up of wireless sensor node enclosure build',
      contain: true,
      desc: 'Compact field sensor enclosure housing embedded wireless telemetry electronics and external antenna hardware.',
      tags: ['Wireless Node', 'Enclosure', 'Prototype']
    },
    acRelay: {
      kicker: 'Prototyping Lab',
      title: 'AC Relay Load Testbed',
      img: 'assets/lab/ac-relay-load-bench.jpg',
      alt: 'AC relay load testbed bench build',
      contain: true,
      desc: 'Live AC load switching testbed verifying isolation, thermal performance, and relay endurance during embedded control bring-up.',
      tags: ['AC Load', 'Relay Test', 'Validation']
    },
    automationBench: {
      kicker: 'Prototyping Lab',
      title: 'Automation Wiring & Harness Bench',
      img: 'assets/lab/automation-wiring-bench.jpg',
      alt: 'Industrial automation wiring bench',
      contain: true,
      desc: 'Structured control wiring and harness assembly bench used for validating multi-channel industrial controller boards.',
      tags: ['Harness', 'Automation', 'Bring-Up']
    },
    motorDisplay: {
      kicker: 'Prototyping Lab',
      title: 'Motor & Display Driver Prototype',
      img: 'assets/lab/motor-display-proto.jpg',
      alt: 'Motor control and LCD display driver prototype',
      contain: true,
      desc: 'Bench prototype combining embedded motor driver hardware with live display interfacing and status feedback.',
      tags: ['Motor Drive', 'Display HMI', 'Prototype']
    },
    arduinoDebug: {
      kicker: 'Prototyping Lab',
      title: 'Embedded Debug & Bring-Up Rig',
      img: 'assets/lab/arduino-debug-bench.jpg?v=2',
      alt: 'Embedded firmware debugging bench setup',
      contain: true,
      desc: 'Rapid firmware bring-up and serial debugging station used during early hardware-software integration.',
      tags: ['Debugging', 'Firmware', 'Bring-Up']
    },
    breadboardProto: {
      kicker: 'Prototyping Lab',
      title: 'Breadboard Sensor Prototype',
      img: 'assets/lab/breadboard-sensor-proto.jpg',
      alt: 'Breadboard sensor verification prototype',
      contain: true,
      desc: 'Early-stage sensor characterization and signal conditioning verification on breadboard before PCB layout.',
      tags: ['Sensor Test', 'Concept', 'PoC']
    },
    mcuRig: {
      kicker: 'Prototyping Lab',
      title: 'MCU Signal Validation Rig',
      img: 'assets/lab/mcu-breadboard-rig.jpg?v=2',
      alt: 'MCU validation rig on breadboard',
      contain: true,
      desc: 'Microcontroller peripheral validation bench checking pin timing, ADC response, and bus communication.',
      tags: ['MCU', 'ADC', 'Validation']
    },
    opticalRig: {
      kicker: 'Prototyping Lab',
      title: 'Optical Trigger Bench Rig',
      img: 'assets/lab/optical-trigger-rig.jpg?v=2',
      alt: 'Optical trigger test rig',
      contain: true,
      desc: 'Optical sensing and trigger timing rig built for high-repeatability bench characterization.',
      tags: ['Optical', 'Trigger Rig', 'Test']
    }
  };

  /* -------------------------------------------------------------------------
     Sticky Header Scroll State & Mobile Menu
     ------------------------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    const y = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', y > 24);
    backToTop?.classList.toggle('is-visible', y > 480);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const setDrawer = (open) => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  };

  menuToggle?.addEventListener('click', () => {
    setDrawer(!mobileDrawer.classList.contains('is-open'));
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // Mobile Drawer Solutions Accordion
  document.querySelectorAll('.mobile-acc-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  });

  /* -------------------------------------------------------------------------
     Hash-Free Smooth Scrolling for In-Page Anchors
     ------------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  /* -------------------------------------------------------------------------
     Subtle Scroll Reveal + Metric Count-Up (Respects Reduced Motion)
     ------------------------------------------------------------------------- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.03, rootMargin: '0px 0px 48px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));

    // Gentle count-up for hero metrics strip
    const countEls = document.querySelectorAll('[data-count]');
    const countIo = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          const duration = 680;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    countEls.forEach((el) => countIo.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------------------
     Interactive Process Stage Highlight
     ------------------------------------------------------------------------- */
  const processSteps = document.querySelectorAll('.process-step');
  processSteps.forEach((step) => {
    step.addEventListener('mouseenter', () => {
      processSteps.forEach((s) => s.classList.remove('is-active'));
      step.classList.add('is-active');
    });
  });

  /* -------------------------------------------------------------------------
     Gallery Category Filter Tabs
     ------------------------------------------------------------------------- */
  document.querySelectorAll('.filter-btn[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scope = btn.closest('section') || document;
      const cat = btn.dataset.filter;
      scope.querySelectorAll('.filter-btn[data-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      scope.querySelectorAll('.gallery-card[data-cat], .project-card[data-cat]').forEach((card) => {
        const cats = (card.dataset.cat || '').split(/\s+/).filter(Boolean);
        card.classList.toggle('is-hidden', cat !== 'all' && !cats.includes(cat));
      });
    });
  });

  /* -------------------------------------------------------------------------
     Technical Inspector Modal & Lightbox (with Gallery Prev/Next, Counter, Swipe)
     ------------------------------------------------------------------------- */
  const modal = document.getElementById('detailModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalImg = document.getElementById('modalImg');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalCta = document.getElementById('modalCta');
  const modalClose = document.getElementById('modalClose');
  const modalDismiss = document.getElementById('modalDismiss');
  const modalActions = modal?.querySelector('.modal-actions');

  let modalCounter = null;
  let modalPrevBtn = null;
  let modalNextBtn = null;
  let modalFullLink = null;
  let modalSwipeHint = null;
  let activePhotoList = [];
  let activePhotoIndex = -1;
  let lastFocused = null;
  let activeSubject = '';

  if (modal && modalKicker) {
    const headerMeta = document.createElement('div');
    headerMeta.className = 'modal-header-meta';
    modalKicker.parentNode.insertBefore(headerMeta, modalKicker);
    headerMeta.appendChild(modalKicker);
    modalCounter = document.createElement('span');
    modalCounter.className = 'modal-counter';
    modalCounter.hidden = true;
    headerMeta.appendChild(modalCounter);
  }

  if (modalMedia) {
    modalPrevBtn = document.createElement('button');
    modalPrevBtn.type = 'button';
    modalPrevBtn.className = 'modal-nav-btn modal-nav-prev';
    modalPrevBtn.setAttribute('aria-label', 'Previous photo');
    modalPrevBtn.hidden = true;
    modalPrevBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';

    modalNextBtn = document.createElement('button');
    modalNextBtn.type = 'button';
    modalNextBtn.className = 'modal-nav-btn modal-nav-next';
    modalNextBtn.setAttribute('aria-label', 'Next photo');
    modalNextBtn.hidden = true;
    modalNextBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

    modalMedia.appendChild(modalPrevBtn);
    modalMedia.appendChild(modalNextBtn);

    modalSwipeHint = document.createElement('p');
    modalSwipeHint.className = 'modal-swipe-hint';
    modalSwipeHint.textContent = 'Swipe left or right to browse photos';
    modalMedia.insertAdjacentElement('afterend', modalSwipeHint);
  }

  if (modalActions) {
    modalFullLink = document.createElement('a');
    modalFullLink.className = 'btn btn-secondary btn-sm modal-open-full';
    modalFullLink.target = '_blank';
    modalFullLink.rel = 'noopener noreferrer';
    modalFullLink.textContent = 'Open Full Image \u2197';
    modalFullLink.hidden = true;
    modalActions.insertBefore(modalFullLink, modalActions.firstChild);
  }

  const updateModalNavUI = () => {
    const hasGallery = activePhotoList.length > 1 && activePhotoIndex >= 0;
    if (modalPrevBtn) modalPrevBtn.hidden = !hasGallery;
    if (modalNextBtn) modalNextBtn.hidden = !hasGallery;
    if (modalCounter) {
      modalCounter.hidden = !hasGallery;
      if (hasGallery) modalCounter.textContent = `${activePhotoIndex + 1} / ${activePhotoList.length}`;
    }
    if (modalSwipeHint) modalSwipeHint.classList.toggle('is-shown', hasGallery);
  };

  const openModal = (data, galleryCtx = null) => {
    if (!modal || !data) return;
    if (!galleryCtx) {
      lastFocused = document.activeElement;
      activePhotoList = [];
      activePhotoIndex = -1;
    } else {
      if (!modal.classList.contains('is-open')) lastFocused = document.activeElement;
      activePhotoList = galleryCtx.list;
      activePhotoIndex = galleryCtx.index;
    }
    activeSubject = data.title || '';

    if (modalKicker) modalKicker.textContent = data.kicker || '';
    if (modalTitle) modalTitle.textContent = data.title || '';
    if (modalDesc) modalDesc.textContent = data.desc || '';

    if (modalMedia && modalImg) {
      if (data.img) {
        const imgUrl = resolveAsset(data.img);
        modalImg.src = imgUrl;
        modalImg.alt = data.alt || data.title || '';
        modalMedia.classList.toggle('is-contain', Boolean(data.contain));
        modalMedia.hidden = false;
        if (modalFullLink) {
          modalFullLink.href = imgUrl;
          modalFullLink.hidden = false;
        }
      } else {
        modalImg.removeAttribute('src');
        modalMedia.hidden = true;
        if (modalFullLink) modalFullLink.hidden = true;
      }
    }

    if (modalHighlights) {
      modalHighlights.replaceChildren();
      if (data.highlights && data.highlights.length) {
        data.highlights.forEach((h) => {
          const li = document.createElement('li');
          li.textContent = h;
          modalHighlights.appendChild(li);
        });
        modalHighlights.hidden = false;
      } else {
        modalHighlights.hidden = true;
      }
    }

    if (modalTags) {
      modalTags.replaceChildren();
      (data.tags || []).forEach((t) => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = t;
        modalTags.appendChild(chip);
      });
    }

    if (modalMetrics) {
      modalMetrics.replaceChildren();
      if (data.metrics && data.metrics.length) {
        data.metrics.forEach((m) => {
          const card = document.createElement('div');
          card.className = 'modal-metric-card';
          const val = document.createElement('span');
          val.className = 'modal-metric-val';
          val.textContent = m.val;
          const label = document.createElement('span');
          label.className = 'modal-metric-label';
          label.textContent = m.label;
          card.append(val, label);
          modalMetrics.appendChild(card);
        });
        modalMetrics.hidden = false;
      } else {
        modalMetrics.hidden = true;
      }
    }

    if (modalCta) {
      if (data.pageUrl) {
        modalCta.href = resolveAsset(data.pageUrl);
        modalCta.textContent = `${data.pageLabel || 'View full page'} \u2192`;
      } else if (galleryCtx) {
        modalCta.href = `${BASE_PATH}contact/`;
        modalCta.textContent = 'Enquire \u2192';
      } else {
        modalCta.href = `${BASE_PATH}contact/`;
        modalCta.textContent = 'Get Expert Advice \u2192';
      }
    }

    updateModalNavUI();

    if (!modal.classList.contains('is-open')) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      modalClose?.focus();
    }
  };

  const stepPhotoModal = (delta) => {
    if (activePhotoList.length <= 1 || activePhotoIndex < 0) return;
    const nextIdx = (activePhotoIndex + delta + activePhotoList.length) % activePhotoList.length;
    const nextBtn = activePhotoList[nextIdx];
    const data = PHOTOS_DATA[nextBtn?.dataset.openPhoto];
    if (data) openModal(data, { list: activePhotoList, index: nextIdx });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activePhotoList = [];
    activePhotoIndex = -1;
    updateModalNavUI();
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  modalPrevBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepPhotoModal(-1);
  });
  modalNextBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepPhotoModal(1);
  });

  // Touch swipe navigation inside the lightbox image
  let modalTouchX = 0;
  let modalTouchY = 0;
  modalMedia?.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    modalTouchX = e.touches[0].clientX;
    modalTouchY = e.touches[0].clientY;
  }, { passive: true });
  modalMedia?.addEventListener('touchend', (e) => {
    if (activePhotoList.length <= 1 || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - modalTouchX;
    const dy = e.changedTouches[0].clientY - modalTouchY;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepPhotoModal(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.querySelectorAll('[data-service-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(SERVICES_DATA[btn.dataset.serviceId]));
  });
  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(CASES_DATA[btn.dataset.openCase]));
  });
  document.querySelectorAll('[data-open-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scope = btn.closest('section') || document;
      const visibleList = Array.from(scope.querySelectorAll('[data-open-photo]')).filter((el) => {
        if (el.classList.contains('is-hidden')) return false;
        return Boolean(PHOTOS_DATA[el.dataset.openPhoto]);
      });
      const idx = visibleList.indexOf(btn);
      const data = PHOTOS_DATA[btn.dataset.openPhoto];
      if (!data) return;
      if (visibleList.length > 1 && idx >= 0) {
        openModal(data, { list: visibleList, index: idx });
      } else {
        openModal(data);
      }
    });
  });

  modalCta?.addEventListener('click', () => {
    const msgInput = document.getElementById('message');
    if (activeSubject && msgInput && !msgInput.value.trim()) {
      msgInput.value = `Interested in: ${activeSubject}\n`;
    }
    if (modalCta.getAttribute('href')?.startsWith('#')) closeModal();
  });

  modalClose?.addEventListener('click', closeModal);
  modalDismiss?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal?.classList.contains('is-open')) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowRight' && activePhotoList.length > 1) stepPhotoModal(1);
      else if (e.key === 'ArrowLeft' && activePhotoList.length > 1) stepPhotoModal(-1);
      return;
    }
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      setDrawer(false);
    }
  });

  /* -------------------------------------------------------------------------
     One-Click Copy Email Buttons in Contact Info Card
     ------------------------------------------------------------------------- */
  document.querySelectorAll('.contact-info-card a[href^="mailto:"]').forEach((link) => {
    const email = (link.getAttribute('href') || '').replace(/^mailto:/i, '').split('?')[0].trim();
    if (!email) return;
    const row = document.createElement('div');
    row.className = 'contact-val-row';
    link.parentNode.insertBefore(row, link);
    row.appendChild(link);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-email-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.setAttribute('aria-label', `Copy email address ${email}`);
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove();
      }
      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('is-copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 1800);
    });
    row.appendChild(copyBtn);
  });

  /* -------------------------------------------------------------------------
     Mobile Horizontal Swipe Rail Progress Dots (Progressive Enhancement)
     ------------------------------------------------------------------------- */
  const railSelectors = [
    '.services-grid',
    '.services-grid-3',
    '.services-grid-2',
    '.process-timeline',
    '.industries-grid',
    '.ev-grid',
    '.portfolio-grid',
    '.recognition-grid',
    '.mission-grid',
    '.values-grid'
  ];

  document.querySelectorAll(railSelectors.join(',')).forEach((rail) => {
    const items = Array.from(rail.children).filter((el) => el.nodeType === 1 && !el.classList.contains('is-hidden'));
    if (items.length < 2) return;

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'rail-dots';
    dotsWrap.setAttribute('aria-hidden', 'true');

    const dots = items.map((item, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `rail-dot${idx === 0 ? ' is-active' : ''}`;
      dot.tabIndex = -1;
      dot.addEventListener('click', () => {
        rail.scrollTo({ left: item.offsetLeft - rail.offsetLeft, behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    rail.insertAdjacentElement('afterend', dotsWrap);

    let scrollRaf = null;
    rail.addEventListener('scroll', () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const maxScroll = Math.max(1, rail.scrollWidth - rail.clientWidth);
        const ratio = Math.min(1, Math.max(0, rail.scrollLeft / maxScroll));
        const activeIdx = Math.round(ratio * (dots.length - 1));
        dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
      });
    }, { passive: true });
  });

  /* -------------------------------------------------------------------------
     Honest Project Enquiry Form (Inline Validation, Honeypot + Real Mailto Draft)
     Note: Static GitHub Pages has no server backend, so we never fake success.
     ------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');

  const setFieldError = (input, errId, msg) => {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = msg || '';
    if (input) {
      input.classList.toggle('is-invalid', Boolean(msg));
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  };

  if (contactForm) {
    ['name', 'email', 'message'].forEach((id) => {
      const el = contactForm.querySelector(`#${id}`);
      el?.addEventListener('input', () => setFieldError(el, `${id}Error`, ''));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Honeypot spam trap: silently abort if populated by bots
      const hp = contactForm.querySelector('input[name="_gotcha"]')?.value.trim();
      if (hp) return;

      const nameEl = contactForm.querySelector('#name');
      const emailEl = contactForm.querySelector('#email');
      const messageEl = contactForm.querySelector('#message');

      const name = nameEl?.value.trim() || '';
      const email = emailEl?.value.trim() || '';
      const company = contactForm.querySelector('#company')?.value.trim() || '';
      const visitorPhone = contactForm.querySelector('#visitorPhone')?.value.trim() || '';
      const category = contactForm.querySelector('#category')?.value || 'Engineering Enquiry';
      const stage = contactForm.querySelector('#stage')?.value || '';
      const message = messageEl?.value.trim() || '';
      const docRef = contactForm.querySelector('#docRef')?.value.trim() || '';

      let hasError = false;
      if (!name || name.length < 2) {
        setFieldError(nameEl, 'nameError', 'Please enter your full name.');
        hasError = true;
      } else {
        setFieldError(nameEl, 'nameError', '');
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, 'emailError', 'Please enter a valid work email address.');
        hasError = true;
      } else {
        setFieldError(emailEl, 'emailError', '');
      }

      if (!message || message.length < 10) {
        setFieldError(messageEl, 'messageError', 'Please briefly describe your project (at least 10 characters).');
        hasError = true;
      } else {
        setFieldError(messageEl, 'messageError', '');
      }

      if (hasError) {
        if (formStatus) {
          formStatus.className = 'form-status is-error';
          formStatus.textContent = 'Please fix the highlighted fields above to prepare your enquiry.';
        }
        contactForm.querySelector('.is-invalid')?.focus();
        return;
      }

      const origLabel = contactSubmitBtn?.textContent || 'Get Expert Advice →';
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = 'Preparing email draft…';
      }

      const subject = encodeURIComponent(`[${category}] Enquiry — ${company || name} (${stage})`);
      const lines = [
        `Name: ${name}`,
        `Work Email: ${email}`,
        `Company: ${company || '—'}`,
        `Callback Phone: ${visitorPhone || '—'}`,
        `Project Category: ${category}`,
        `Project Stage: ${stage}`,
        `Document / Spec Reference: ${docRef || '—'}`,
        '',
        'Project Description:',
        message,
        '',
        '(Attach any supporting PDFs, schematics, or RFQs directly before sending.)'
      ];
      const body = encodeURIComponent(lines.join('\n'));
      const mailtoUrl = `mailto:projects@yuvabharattechnologies.com?subject=${subject}&body=${body}`;

      setTimeout(() => {
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.textContent = origLabel;
        }
        if (formStatus) {
          formStatus.className = 'form-status is-info';
          const draftLink = document.createElement('a');
          draftLink.href = mailtoUrl;
          draftLink.className = 'link-inline';
          draftLink.style.marginLeft = '4px';
          draftLink.textContent = 'Open pre-filled email to projects@yuvabharattechnologies.com \u2192';
          formStatus.replaceChildren(
            document.createTextNode('Draft ready! Because this site runs on static GitHub Pages, no message is auto-sent. '),
            draftLink
          );
        }
        window.location.href = mailtoUrl;
      }, 220);
    });
  }

  /* -------------------------------------------------------------------------
     Dedicated Careers Application Form (Track Pre-Select + Inline Validation)
     ------------------------------------------------------------------------- */
  const careerForm = document.getElementById('careerForm');
  const careerStatus = document.getElementById('careerStatus');
  const careerSubmitBtn = document.getElementById('careerSubmitBtn');

  if (careerForm) {
    // Allow track cards to pre-select role & jump straight to the form
    document.querySelectorAll('[data-apply-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const roleSelect = careerForm.querySelector('#careerRole');
        if (roleSelect && btn.dataset.applyRole) {
          roleSelect.value = btn.dataset.applyRole;
        }
        const applySection = document.getElementById('apply');
        applySection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => careerForm.querySelector('#careerName')?.focus({ preventScroll: true }), 350);
      });
    });

    ['careerName', 'careerEmail', 'careerNote'].forEach((id) => {
      const el = careerForm.querySelector(`#${id}`);
      el?.addEventListener('input', () => setFieldError(el, `${id}Error`, ''));
    });

    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const hp = careerForm.querySelector('input[name="_gotcha"]')?.value.trim();
      if (hp) return;

      const nameEl = careerForm.querySelector('#careerName');
      const emailEl = careerForm.querySelector('#careerEmail');
      const noteEl = careerForm.querySelector('#careerNote');

      const name = nameEl?.value.trim() || '';
      const email = emailEl?.value.trim() || '';
      const phone = careerForm.querySelector('#careerPhone')?.value.trim() || '';
      const role = careerForm.querySelector('#careerRole')?.value || 'General Application';
      const exp = careerForm.querySelector('#careerExp')?.value || '';
      const city = careerForm.querySelector('#careerCity')?.value.trim() || '';
      const portfolio = careerForm.querySelector('#careerPortfolio')?.value.trim() || '';
      const resumeRef = careerForm.querySelector('#careerResume')?.value.trim() || '';
      const note = noteEl?.value.trim() || '';

      let hasError = false;
      if (!name || name.length < 2) {
        setFieldError(nameEl, 'careerNameError', 'Please enter your full name.');
        hasError = true;
      } else {
        setFieldError(nameEl, 'careerNameError', '');
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailEl, 'careerEmailError', 'Please enter a valid email address.');
        hasError = true;
      } else {
        setFieldError(emailEl, 'careerEmailError', '');
      }

      if (!note || note.length < 15) {
        setFieldError(noteEl, 'careerNoteError', 'Please share a brief introduction or relevant experience (at least 15 characters).');
        hasError = true;
      } else {
        setFieldError(noteEl, 'careerNoteError', '');
      }

      if (hasError) {
        if (careerStatus) {
          careerStatus.className = 'form-status is-error';
          careerStatus.textContent = 'Please fix the highlighted fields above to prepare your application.';
        }
        careerForm.querySelector('.is-invalid')?.focus();
        return;
      }

      const origLabel = careerSubmitBtn?.textContent || 'Submit Application →';
      if (careerSubmitBtn) {
        careerSubmitBtn.disabled = true;
        careerSubmitBtn.textContent = 'Preparing application draft…';
      }

      const subject = encodeURIComponent(`[Career Application] ${role} — ${name} (${exp})`);
      const lines = [
        `Applicant Name: ${name}`,
        `Email: ${email}`,
        ...(phone ? [`Phone: ${phone}`] : []),
        `Role / Track: ${role}`,
        `Experience Level: ${exp}`,
        ...(city ? [`Location: ${city}`] : []),
        ...(portfolio ? [`Portfolio / LinkedIn / GitHub: ${portfolio}`] : []),
        ...(resumeRef ? [`Resume / Portfolio Link: ${resumeRef}`] : []),
        '',
        'Introduction & Relevant Work:',
        note,
        '',
        '(Attach your Resume/CV PDF directly to this email before sending.)'
      ];
      const mailtoUrl = `mailto:projects@yuvabharattechnologies.com?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;

      setTimeout(() => {
        if (careerSubmitBtn) {
          careerSubmitBtn.disabled = false;
          careerSubmitBtn.textContent = origLabel;
        }
        if (careerStatus) {
          careerStatus.className = 'form-status is-info';
          const draftLink = document.createElement('a');
          draftLink.href = mailtoUrl;
          draftLink.className = 'link-inline';
          draftLink.style.marginLeft = '4px';
          draftLink.textContent = 'Open pre-filled email & attach your CV \u2192';
          careerStatus.replaceChildren(
            document.createTextNode('Application draft ready! Because this site runs on static GitHub Pages, no application is auto-sent. '),
            draftLink
          );
        }
        window.location.href = mailtoUrl;
      }, 220);
    });
  }

  /* -------------------------------------------------------------------------
     Hero Inline Intro Video & Auto-Sliding Carousel (6 Slides)
     ------------------------------------------------------------------------- */
  const heroCarousel = document.getElementById('heroCarousel');
  const heroDroneSplash = document.getElementById('heroDroneSplash');
  const heroSplashFill = document.getElementById('heroSplashFill');
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroTabs = Array.from(document.querySelectorAll('.hero-tab'));
  const videoBanner = document.getElementById('videoBanner');
  const introVideo = document.getElementById('introVideo');
  const videoToggleBtn = document.getElementById('videoToggleBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const videoTabFill = document.getElementById('videoTabFill');

  if (heroCarousel && heroSlides.length > 0) {
    const SLIDE_MS = 6000;
    const SPLASH_MS = 16000;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileVideoMq = window.matchMedia('(max-width: 640px)');
    let currentSlide = 0;
    let slideRaf = null;
    let slideStart = 0;
    let slideElapsed = 0;
    let splashActive = Boolean(heroDroneSplash);
    let splashRaf = null;
    let splashStart = 0;
    let splashElapsed = 0;
    let isPaused = false;
    let videoAdvanceTimer = null;

    // Persistent Prev / Pause-Play / Next controls inside .hero-tabs-wrap
    let globalPrevBtn = null;
    let globalPauseBtn = null;
    let globalNextBtn = null;
    const heroTabsWrap = heroCarousel.querySelector('.hero-tabs-wrap');
    if (heroTabsWrap) {
      const ctrlBar = document.createElement('div');
      ctrlBar.className = 'hero-slide-controls';
      ctrlBar.setAttribute('aria-label', 'Carousel playback controls');

      globalPrevBtn = document.createElement('button');
      globalPrevBtn.type = 'button';
      globalPrevBtn.className = 'hero-ctrl-btn';
      globalPrevBtn.setAttribute('aria-label', 'Previous slide');
      globalPrevBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';

      globalPauseBtn = document.createElement('button');
      globalPauseBtn.type = 'button';
      globalPauseBtn.className = 'hero-ctrl-btn';
      globalPauseBtn.setAttribute('aria-label', 'Pause slideshow');
      globalPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span class="hero-ctrl-label" style="margin-left:5px;">Pause</span>';

      globalNextBtn = document.createElement('button');
      globalNextBtn.type = 'button';
      globalNextBtn.className = 'hero-ctrl-btn';
      globalNextBtn.setAttribute('aria-label', 'Next slide');
      globalNextBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

      ctrlBar.appendChild(globalPrevBtn);
      ctrlBar.appendChild(globalPauseBtn);
      ctrlBar.appendChild(globalNextBtn);
      heroTabsWrap.appendChild(ctrlBar);
    }

    const syncPauseButtons = (paused) => {
      if (globalPauseBtn) {
        globalPauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        globalPauseBtn.innerHTML = paused
          ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span class="hero-ctrl-label" style="margin-left:5px;">Play</span>'
          : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span class="hero-ctrl-label" style="margin-left:5px;">Pause</span>';
      }
      if (videoToggleBtn) {
        videoToggleBtn.textContent = paused ? 'Play' : 'Pause';
        videoToggleBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
      }
    };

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
        if (currentSlide === 0 && !prefersReduced) {
          introVideo.play().catch(() => {});
        }
      }
    };

    const setFill = (tabIdx, pct) => {
      const fill = heroTabs[tabIdx]?.querySelector('.hero-tab-fill');
      if (fill) fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };

    const clearAllProgress = () => {
      cancelAnimationFrame(slideRaf);
      slideRaf = null;
      clearTimeout(videoAdvanceTimer);
      heroTabs.forEach((_, idx) => setFill(idx, 0));
    };

    const startSlideTimer = (idx, initialElapsed = 0) => {
      if (prefersReduced) {
        setFill(idx, 100);
        return;
      }
      slideElapsed = Math.max(0, Math.min(SLIDE_MS, initialElapsed));
      setFill(idx, (slideElapsed / SLIDE_MS) * 100);
      if (isPaused) return;
      slideStart = performance.now() - slideElapsed;
      const tick = (now) => {
        if (currentSlide !== idx || isPaused) return;
        slideElapsed = now - slideStart;
        const pct = (slideElapsed / SLIDE_MS) * 100;
        setFill(idx, pct);
        if (pct >= 100) {
          if (currentSlide === heroSlides.length - 1 && heroDroneSplash) {
            showSplash();
          } else {
            goToSlide((currentSlide + 1) % heroSlides.length);
          }
        } else {
          slideRaf = requestAnimationFrame(tick);
        }
      };
      slideRaf = requestAnimationFrame(tick);
    };

    const setSplashFill = (pct) => {
      if (heroSplashFill) heroSplashFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };

    const dismissSplash = () => {
      if (!splashActive) return;
      splashActive = false;
      cancelAnimationFrame(splashRaf);
      splashRaf = null;
      if (heroDroneSplash) {
        heroDroneSplash.classList.remove('is-active');
        heroDroneSplash.setAttribute('aria-hidden', 'true');
      }
      setSplashFill(100);
    };

    const showSplash = () => {
      if (!heroDroneSplash) {
        goToSlide(0);
        return;
      }
      clearAllProgress();
      cancelAnimationFrame(splashRaf);
      splashRaf = null;
      splashActive = true;
      splashElapsed = 0;
      heroDroneSplash.classList.add('is-active');
      heroDroneSplash.setAttribute('aria-hidden', 'false');
      heroTabs.forEach((tab) => {
        tab.classList.remove('is-active');
        tab.setAttribute('aria-selected', 'false');
      });
      syncPauseButtons(isPaused);
      startSplashTimer(0);
    };

    const startSplashTimer = (initialElapsed = 0) => {
      if (!splashActive) return;
      if (prefersReduced) {
        setSplashFill(0);
        return;
      }
      splashElapsed = Math.max(0, Math.min(SPLASH_MS, initialElapsed));
      setSplashFill((splashElapsed / SPLASH_MS) * 100);
      if (isPaused) return;
      splashStart = performance.now() - splashElapsed;
      const tickSplash = (now) => {
        if (!splashActive || isPaused) return;
        splashElapsed = now - splashStart;
        const pct = (splashElapsed / SPLASH_MS) * 100;
        setSplashFill(pct);
        if (pct >= 100) {
          dismissSplash();
          goToSlide(0);
        } else {
          splashRaf = requestAnimationFrame(tickSplash);
        }
      };
      splashRaf = requestAnimationFrame(tickSplash);
    };

    const togglePause = () => {
      if (splashActive) {
        isPaused = !isPaused;
        if (isPaused) {
          cancelAnimationFrame(splashRaf);
          splashRaf = null;
          syncPauseButtons(true);
        } else {
          syncPauseButtons(false);
          startSplashTimer(splashElapsed >= SPLASH_MS ? 0 : splashElapsed);
        }
        return;
      }

      if (currentSlide === 0 && introVideo) {
        if (introVideo.paused) {
          isPaused = false;
          if (introVideo.ended) {
            playHeroVideo();
            return;
          }
          clearTimeout(videoAdvanceTimer);
          introVideo.play().catch(() => {});
          syncPauseButtons(false);
        } else {
          isPaused = true;
          introVideo.pause();
          clearTimeout(videoAdvanceTimer);
          syncPauseButtons(true);
        }
        return;
      }

      isPaused = !isPaused;
      if (isPaused) {
        cancelAnimationFrame(slideRaf);
        slideRaf = null;
        syncPauseButtons(true);
      } else {
        syncPauseButtons(false);
        startSlideTimer(currentSlide, slideElapsed >= SLIDE_MS ? 0 : slideElapsed);
      }
    };

    const playHeroVideo = () => {
      if (!introVideo) {
        startSlideTimer(0);
        return;
      }
      videoBanner?.classList.remove('is-white-bg');
      setFill(0, 0);
      if (prefersReduced) {
        videoBanner?.classList.add('is-white-bg');
        introVideo.pause();
        if (videoToggleBtn) videoToggleBtn.textContent = 'Play';
        setFill(0, 100);
        return;
      }
      try { introVideo.currentTime = 0; } catch (_) {}
      const p = introVideo.play();
      if (videoToggleBtn) {
        videoToggleBtn.textContent = 'Pause';
        videoToggleBtn.setAttribute('aria-label', 'Pause video');
      }
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (videoToggleBtn) {
            videoToggleBtn.textContent = 'Play';
            videoToggleBtn.setAttribute('aria-label', 'Play video');
          }
          startSlideTimer(0);
        });
      }
    };

    const goToSlide = (targetIdx) => {
      if (splashActive) dismissSplash();
      const next = ((targetIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;
      currentSlide = next;
      clearAllProgress();

      heroSlides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === next);
      });
      heroTabs.forEach((tab, i) => {
        const active = i === next;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      if (next === 0) {
        isPaused = false;
        syncPauseButtons(false);
        playHeroVideo();
      } else {
        introVideo?.pause();
        slideElapsed = 0;
        syncPauseButtons(isPaused);
        startSlideTimer(next, 0);
      }
    };

    if (introVideo) {
      syncIntroVideoSource(false);
      if (typeof mobileVideoMq.addEventListener === 'function') {
        mobileVideoMq.addEventListener('change', () => syncIntroVideoSource(true));
      }

      introVideo.addEventListener('timeupdate', () => {
        if (currentSlide !== 0 || !introVideo.duration || !videoTabFill) return;
        const pct = (introVideo.currentTime / introVideo.duration) * 100;
        videoTabFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        if (pct >= 90) videoBanner?.classList.add('is-white-bg');
      });

      introVideo.addEventListener('ended', () => {
        if (currentSlide !== 0) return;
        videoBanner?.classList.add('is-white-bg');
        setFill(0, 100);
        clearTimeout(videoAdvanceTimer);
        videoAdvanceTimer = setTimeout(() => {
          if (currentSlide === 0 && !prefersReduced && !isPaused) goToSlide(1);
        }, 700);
      });
    }

    videoToggleBtn?.addEventListener('click', togglePause);
    globalPauseBtn?.addEventListener('click', togglePause);
    globalPrevBtn?.addEventListener('click', () => {
      if (splashActive) {
        dismissSplash();
        goToSlide(heroSlides.length - 1);
      } else if (currentSlide === 0 && heroDroneSplash) {
        showSplash();
      } else {
        goToSlide(currentSlide - 1);
      }
    });
    globalNextBtn?.addEventListener('click', () => {
      if (splashActive) {
        dismissSplash();
        goToSlide(0);
      } else if (currentSlide === heroSlides.length - 1 && heroDroneSplash) {
        showSplash();
      } else {
        goToSlide(currentSlide + 1);
      }
    });

    nextSlideBtn?.addEventListener('click', () => goToSlide(1));

    heroTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.target);
        if (!Number.isNaN(idx)) goToSlide(idx);
      });
    });

    // Show dual-drone studio splash for 16s on reload and after each full slide cycle
    if (heroDroneSplash) {
      isPaused = false;
      showSplash();
    } else {
      goToSlide(0);
    }
  }
})();

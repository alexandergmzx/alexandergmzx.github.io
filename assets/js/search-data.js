// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Embedded systems, robotics, and computer vision — from research to working systems.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "1:1 mentoring and code review in Python and DevOps, through didakta.automato. The live courses are paused.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-garden",
          title: "Garden",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/garden/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, professional experience, and technical background.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-spectral",
              title: "Spectral",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/spectral/";
              },
            },{id: "dropdown-swarm",
              title: "Swarm",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/swarm/";
              },
            },{id: "dropdown-moto-g",
              title: "Moto G",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/moto-g/";
              },
            },{id: "dropdown-vision-amp-venture",
              title: "Vision &amp; Venture",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/vision/";
              },
            },{id: "post-post-humanity-future-and-the-breach-of-wealth-inequality",
        
          title: "Post-Humanity future and the breach of wealth inequality",
        
        description: "Thoughts I&#39;ve been having living in Mexico unequal neighborhoods.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/post-humanity-future-and-the-breach-of-wealth-inequality/";
          
        },
      },{id: "post-how-this-garden-works",
        
          title: "How this garden works",
        
        description: "Why this section is a garden instead of a blog, what the beds and the badges mean, and how the notes here are meant to be read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/how-this-garden-works/";
          
        },
      },{id: "post-what-grows-in-the-philosophy-bed",
        
          title: "What grows in the philosophy bed",
        
        description: "Questions I keep turning over, written out properly enough that the flaws in them become findable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/what-grows-in-the-philosophy-bed/";
          
        },
      },{id: "post-what-grows-in-the-language-bed",
        
          title: "What grows in the language bed",
        
        description: "Grammar that took a second pass to click, words that refuse to stay learned, and sentences found in the wild and taken apart.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/what-grows-in-the-language-bed/";
          
        },
      },{id: "post-what-grows-in-the-music-bed",
        
          title: "What grows in the music bed",
        
        description: "Songs I have borrowed for a while — covers, the occasional rough take, and lyrics set beside their translation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/what-grows-in-the-music-bed/";
          
        },
      },{id: "post-what-grows-in-the-poetry-bed",
        
          title: "What grows in the poetry bed",
        
        description: "Why verse lives on the same site as firmware notes, and what to expect from the poems kept here.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/what-grows-in-the-poetry-bed/";
          
        },
      },{id: "post-what-grows-in-the-tech-bed",
        
          title: "What grows in the tech bed",
        
        description: "The working notebook — embedded systems, robotics, and the parts of both that only show themselves on real hardware.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/garden/2026/what-grows-in-the-tech-bed/";
          
        },
      },{id: "news-resurrected-the-delta-robot-parallel-manipulator-i-started-at-the-rwth-aachen-summer-school-robot-operating-systems-essentials-in-2025-the-code-is-live-on-github-back-at-it-with-my-collaborator-armando-rodriguez-who-nudged-me-to-pick-it-up-again-robot",
          title: 'Resurrected the Delta robot parallel manipulator I started at the RWTH Aachen summer...',
          description: "",
          section: "News",},{id: "news-published-my-miniature-warehouse-management-system-an-end-to-end-java-and-spring-boot-proof-of-concept-for-warehouse-picking-with-an-hht-api-live-admin-dashboard-qr-labels-postgresql-audit-ledgers-and-operational-diagnostics-explore-the-project-package",
          title: 'Published my Miniature Warehouse Management System: an end-to-end Java and Spring Boot proof...',
          description: "",
          section: "News",},{id: "news-published-the-super-spectral-browser-analyzer-a-singing-voice-spectrogram-pitch-trace-and-tuner-that-run-entirely-in-your-own-browser-with-no-audio-leaving-your-machine-it-is-the-host-half-of-a-wrist-worn-analyzer-still-being-built-on-an-esp32-s3-what-it-reports-there-is-measured-and-it-says-nothing-yet-about-the-watch-microphone",
          title: 'Published the Super Spectral browser analyzer — a singing-voice spectrogram, pitch trace and...',
          description: "",
          section: "News",},{id: "news-published-the-swarm-walkthrough-seven-steps-from-nuevo-león-s-air-quality-stations-and-a-documented-2023-record-to-a-simulated-response-in-which-fourteen-nodes-report-every-five-seconds-and-a-local-station-locates-a-synthetic-source-judges-whether-the-evidence-supports-it-and-estimates-how-much-it-emits-the-radio-link-is-measured-on-the-bench-fourteen-nodes-on-a-shared-schedule-are-simulated-satellite",
          title: 'Published the SWARM walkthrough — seven steps from Nuevo León’s air-quality stations and...',
          description: "",
          section: "News",},{id: "news-published-liberating-the-moto-g-standard-linux-on-a-2019-moto-g7-to-reuse-old-phones-as-robot-computers-cameras-microphones-and-the-accelerometer-work-on-one-phone-it-does-not-charge-while-linux-runs-yet-and-no-robot-is-connected",
          title: 'Published Liberating the Moto G: standard Linux on a 2019 Moto G7, to...',
          description: "",
          section: "News",},{id: "news-the-moto-g7-now-charges-by-itself-under-linux-300-ma-from-a-pc-usb-port-stopping-at-about-75-on-the-riverx15-kernel-wall-chargers-do-not-work-yet-later-the-same-day-my-phone-got-the-same-charging-on-riverx18-the-daily-kernel-that-setup-is-not-part-of-the-alpha-download",
          title: 'The Moto G7 now charges by itself under Linux: 300 mA from a...',
          description: "",
          section: "News",},{id: "news-published-my-own-delta-robot-design-3d-printable-with-a-gripper-or-a-suction-cup-it-has-ros-2-lyrical-control-arduino-firmware-and-a-browser-simulator-it-is-designed-and-simulated-not-built-yet",
          title: 'Published my own delta robot design, 3D-printable, with a gripper or a suction...',
          description: "",
          section: "News",},{id: "news-my-moto-g7-linux-kernel-river-x18-is-out-as-an-alpha-version-it-is-a-step-towards-robots-with-their-own-local-ai-and-towards-cheap-old-phones-that-stay-useful-calls-with-sound-sms-lte-data-and-whatsapp-calls-work-on-my-phone-mobian-and-the-latest-kernel-are-on-the-way-this-first-alpha-is-a-kernel-for-developers-to-build-on-not-an-installer-yet-and-the-download-does-not-charge-the-phone",
          title: 'My Moto G7 Linux kernel, River X18, is out as an alpha version....',
          description: "",
          section: "News",},{id: "news-my-moto-g7-on-linux-is-now-a-beta-it-charges-by-itself-from-a-pc-and-new-from-a-usb-c-wall-charger-at-up-to-2-a-tried-with-one-charger-a-whatsapp-web-call-opens-a-screen-with-answer-and-decline-and-i-can-debug-an-esp32-board-from-it-the-download-is-still-the-alpha-s-kernel-the-page-also-tells-how-the-phone-came-back-and-where-i-want-to-take-it",
          title: 'My Moto G7 on Linux is now a beta. It charges by itself,...',
          description: "",
          section: "News",},{id: "projects-delta-robot-parallel-manipulator",
          title: 'Delta robot parallel manipulator',
          description: "My own 3D-printable delta robot with a gripper or a suction cup, simulated in ROS 2 Lyrical and in the browser. Not built yet.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/01_delta_robot/";
            },},{id: "projects-delta-robot",
          title: 'Delta robot.',
          description: "An interactive study in parallel motion.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/01_delta_robot/sim/";
            },},{id: "projects-hostile-zone-rescue-robot-with-slam",
          title: 'Hostile-zone rescue robot with SLAM',
          description: "Mobile robot for detection of a closed environment using SLAM",
          section: "Projects",handler: () => {
              window.location.href = "/projects/02_slam_rescue_robot/";
            },},{id: "projects-mexican-sign-language-recognition-opencv-keras",
          title: 'Mexican Sign Language recognition (OpenCV + Keras)',
          description: "Real-time recognition of the LSM hand-sign alphabet from a webcam",
          section: "Projects",handler: () => {
              window.location.href = "/projects/03_sign_language_cv/";
            },},{id: "projects-furuta-self-balancing-pendulum",
          title: 'Furuta self-balancing pendulum',
          description: "PID-stabilized inverted pendulum on Arduino",
          section: "Projects",handler: () => {
              window.location.href = "/projects/04_furuta_pendulum/";
            },},{id: "projects-pomulator-verizon-connect",
          title: 'Pomulator — Verizon Connect',
          description: "Embedded system to emulate car trips for high-level testing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/05_verizon_pomulator/";
            },},{id: "projects-body-control-module-diagnostics-continental",
          title: 'Body Control Module diagnostics — Continental',
          description: "Diagnostics modules in a car BCM real-time system",
          section: "Projects",handler: () => {
              window.location.href = "/projects/06_continental_bcm/";
            },},{id: "projects-bare-metal-stm32-driver-development",
          title: 'Bare-metal STM32 driver development',
          description: "Register-level GPIO, UART, and display drivers — no HAL",
          section: "Projects",handler: () => {
              window.location.href = "/projects/07_stm32_baremetal/";
            },},{id: "projects-fish-brain-an-animatronic-big-mouth-billy-bass-that-talks",
          title: 'fish_brain: an animatronic Big Mouth Billy Bass that talks',
          description: "Animatronic Big Mouth Billy Bass driven from a Python host over serial to an Arduino, with text-to-speech",
          section: "Projects",handler: () => {
              window.location.href = "/projects/08_billy_mouth_animatronic/";
            },},{id: "projects-miniature-warehouse-management-system",
          title: 'Miniature warehouse management system',
          description: "End-to-end Spring Boot warehouse picking system with an HHT API, admin dashboard, and PostgreSQL audit trail",
          section: "Projects",handler: () => {
              window.location.href = "/projects/09_warehouse_management/";
            },},{id: "projects-super-spectral-wrist-worn-singing-voice-analyzer",
          title: 'Super Spectral — wrist-worn singing-voice analyzer',
          description: "An ESP32-S3 smartwatch that analyzes the singing voice, and the browser analyzer that grew out of its research document",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_super_spectral/";
            },},{id: "projects-swarm-a-low-cost-real-time-monitoring-network",
          title: 'SWARM — a low-cost real-time monitoring network',
          description: "Low-cost environmental nodes along one industrial corridor, on a shared radio schedule. The research question, the design, and what is measured, built and simulated",
          section: "Projects",handler: () => {
              window.location.href = "/swarm/";
            },},{id: "projects-heterogeneous-warehouse-sortation-cell",
          title: 'Heterogeneous warehouse sortation cell',
          description: "Tilt-tray robots, a delta robot, an industrial arm and conveyors sharing one parcel-sortation job. Master&#39;s research proposal at design stage; simulation in progress.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_parcel_sortation_fleet/";
            },},{id: "projects-liberating-the-moto-g",
          title: 'Liberating the Moto G',
          description: "Standard Linux on a 2019 Moto G7, so an old phone can become a robot computer. Now a beta, on my development phone.",
          section: "Projects",handler: () => {
              window.location.href = "/moto-g/";
            },},{id: "teachings-python-for-devops",
          title: 'Python for DevOps',
          description: "Hands-on 12-week course covering Python tooling for automation, infrastructure, and CI/CD.",
          section: "Teachings",handler: () => {
              window.location.href = "/teaching/python-for-devops/";
            },},{id: "teachings-live-python-dev-course-2-months",
          title: 'Live Python Dev Course (2 months)',
          description: "2-month live weekly Python development course.",
          section: "Teachings",handler: () => {
              window.location.href = "/teaching/weekly-live-july-2026/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/alexander_gomez_cv.pdf", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/alexandergmzx", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/alexandergmzx", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

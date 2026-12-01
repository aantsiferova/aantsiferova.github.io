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
  },{id: "nav-publications",
          title: "publications",
          description: "Publications in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects in video quality assessment, adversarial robustness, and video compression.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Anastasia Antsiferova&#39;s CV",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-presented-our-paper-video-compression-dataset-and-benchmark-of-learning-based-video-quality-metrics-at-the-conference-on-neural-information-processing-systems-neurips-2023-in-new-orleans-usa",
          title: 'Presented our paper “Video compression dataset and benchmark of learning-based video-quality metrics” at...',
          description: "",
          section: "News",},{id: "news-presented-our-paper-ioi-invisible-one-iteration-adversarial-attack-on-no-reference-image-and-video-quality-metrics-at-the-international-conference-on-machine-learning-icml-2024-in-vienna-austria",
          title: 'Presented our paper “IOI: Invisible One-Iteration Adversarial Attack on No-Reference Image- and Video-Quality...',
          description: "",
          section: "News",},{id: "news-i-was-honored-to-visit-the-msu-bit-engineering-department-in-shenzhen-china-as-an-invited-expert-to-deliver-a-research-talk-and-establish-a-framework-for-future-collaboration",
          title: 'I was honored to visit the MSU-BIT Engineering Department in Shenzhen, China as...',
          description: "",
          section: "News",},{id: "news-our-paper-about-leha-cvqad-dataset-for-video-quality-measurement-was-presented-by-my-phd-student-aleksandr-guschin-at-acm-international-conference-on-multimedia-acm-mm-2025-in-dublin-ireland",
          title: 'Our paper about LEHA-CVQAD dataset for video quality measurement was presented by my...',
          description: "",
          section: "News",},{id: "news-presented-our-paper-about-wibe-framework-for-image-watermarking-robustness-evaluation-as-a-demo-at-ieee-acm-international-conference-on-automated-software-engineering-ase-2025-in-seoul-south-korea",
          title: 'Presented our paper about WIBE framework for image watermarking robustness evaluation as a...',
          description: "",
          section: "News",},{id: "news-i-was-honored-to-receive-the-national-leaders-of-ai-award-for-top-3-young-scientific-leaders-in-russia-this-award-is-given-to-young-researchers-under-35-for-breakthrough-ai-solutions-specifically-focusing-on-those-publishing-at-top-tier-conferences-more-about-the-award-and-the-other-winners-here-https-ai-awards-ru-award-scientist",
          title: 'I was honored to receive the National “Leaders of AI” Award for top-3...',
          description: "",
          section: "News",},{id: "news-presented-our-paper-from-pixels-to-reality-physical-digital-patch-attacks-on-real-world-camera-as-a-demo-at-ieee-international-conference-on-pervasive-computing-and-communications-percom-2026-in-pisa-italy",
          title: 'Presented our paper “From Pixels to Reality: Physical-Digital Patch Attacks on Real-World Camera”...',
          description: "",
          section: "News",},{id: "news-summer-school-in-shenzhen-multimodal-intelligence-and-ai-security",
          title: 'Summer School in Shenzhen: Multimodal Intelligence and AI Security',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-22-smbu_summer_school/";
            },},{id: "news-presented-our-work-at-acm-international-conference-on-multimedia-acm-mm-2026-in-rio-de-janeiro-brazil-and-our-papers-received-two-awards-tiqa-human-aligned-perceptual-text-quality-assessment-in-generated-images-won-the-best-paper-award-and-vcr-bench-a-modular-open-source-benchmark-for-video-classification-robustness-won-the-best-open-source-software-award-see-the-full-list-of-awards",
          title: 'Presented our work at ACM International Conference on Multimedia (ACM MM 2026) in...',
          description: "",
          section: "News",},{id: "news-my-phd-student-ekaterina-shumitskaya-and-i-presented-our-paper-robust-image-quality-assessment-via-feature-space-smoothing-at-the-british-machine-vision-conference-bmvc-2026-in-lancaster-uk",
          title: 'My PhD student Ekaterina Shumitskaya and I presented our paper “Robust Image Quality...',
          description: "",
          section: "News",},{id: "projects-adversarial-attacks-on-image-video-quality-metrics",
          title: 'Adversarial Attacks on Image/Video Quality Metrics',
          description: "New attacks and a large-scale benchmark revealing vulnerabilities of learning-based image and video quality metrics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/adversarial_robustness/";
            },},{id: "projects-robust-ai-generated-image-detection-ntire-2026-challenge",
          title: 'Robust AI-Generated Image Detection (NTIRE 2026 Challenge)',
          description: "Organizing the NTIRE 2026 challenge at CVPR and developing robust, explainable detectors of AI-generated and forged images.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ai_image_detection/";
            },},{id: "projects-certified-and-robust-by-design-quality-metrics",
          title: 'Certified and Robust-by-Design Quality Metrics',
          description: "Provable robustness guarantees and robust architectures for image quality assessment models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/certified_robust_iqa/";
            },},{id: "projects-video-codec-comparisons-and-optimization",
          title: 'Video Codec Comparisons and Optimization',
          description: "Methodology and annual comparisons of video codecs and cloud transcoding services.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/codec_comparison/";
            },},{id: "projects-contextual-building-massing-generation-coma",
          title: 'Contextual Building Massing Generation (CoMa)',
          description: "Vision-language models that generate site-aware 3D building massings for architectural design.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/coma_massing/";
            },},{id: "projects-attacks-on-image-forgery-and-deepfake-detectors",
          title: 'Attacks on Image Forgery and Deepfake Detectors',
          description: "Anti-forensics attacks that evaluate the reliability of image forgery and deepfake detection.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/forgery_detection/";
            },},{id: "projects-defending-quality-metrics-against-adversarial-attacks",
          title: 'Defending Quality Metrics Against Adversarial Attacks',
          description: "Benchmarking and developing empirical defenses for image quality metrics, including adversarial purification and adversarial training.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/metric_defenses/";
            },},{id: "projects-robustness-of-neural-image-compression",
          title: 'Robustness of Neural Image Compression',
          description: "Adversarial robustness analysis of learned image codecs, including the JPEG AI standard.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/neural_compression_robustness/";
            },},{id: "projects-physical-adversarial-attacks-on-cameras",
          title: 'Physical Adversarial Attacks on Cameras',
          description: "Adversarial patches that work in the real world against video quality metrics and smart-camera systems.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/physical_attacks/";
            },},{id: "projects-recognition-aware-video-quality-metrics",
          title: 'Recognition-Aware Video Quality Metrics',
          description: "Development of a new metric predicting object-detection accuracy for compressed videos, in collaboration with Huawei.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/recognition_aware_metrics/";
            },},{id: "projects-stereoscopic-video-quality-and-viewer-discomfort",
          title: 'Stereoscopic Video Quality and Viewer Discomfort',
          description: "Large-scale study of how 3D video artifacts cause viewer discomfort, and tools for technical quality analysis of stereo films.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/stereo_video_quality/";
            },},{id: "projects-video-conferencing-quality-metrics",
          title: 'Video Conferencing Quality Metrics',
          description: "Methodology and dataset development for video-conferencing quality metrics, in collaboration with Huawei.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/video_conferencing/";
            },},{id: "projects-video-quality-metrics-benchmark",
          title: 'Video Quality Metrics Benchmark',
          description: "The largest benchmark of video-compression-related quality metrics, with industry-wide adoption.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/video_quality_benchmark/";
            },},{id: "projects-hacking-and-stabilizing-vmaf",
          title: 'Hacking and Stabilizing VMAF',
          description: "Analysis of how video preprocessing can artificially increase VMAF, the industry-standard video quality metric, and a stable modification of it.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/vmaf_robustness/";
            },},{id: "projects-robustness-of-image-watermarking",
          title: 'Robustness of Image Watermarking',
          description: "Benchmarking and attacking invisible watermarks for AI-generated images.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/watermarking/";
            },},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=lJ-GGU8AAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-1272-5135", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Anastasia-Antsiferova-2/", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/anastasiaantsiferova", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/aantsiferova", "_blank");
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

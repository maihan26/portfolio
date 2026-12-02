const projectData = {
  pageTitle: "Elk Creek Restoration Analysis | Han Nguyen",
  pageDescription: "Quantifying stream restoration outcomes using GIS and remote sensing.",

  title: "Elk Creek Restoration: Measuring Impact with GIS & Remote Sensing",
  subtitle: "Early evidence shows a healthier stream system: <strong>increased curvature</strong>, <strong>connectivity</strong>, and <strong>vegetation recovery</strong>.",

  tags: ["GIS", "Remote Sensing", "Deep Learning", "Machine Learning", "Visual Inspection", "Change Detection"],

  heroImage: {
    src: "images/elk-creek-restoration.jpg",
    alt: "Elk Creek restoration analysis preview"
  },

  intro:
    "Freshwater Conservation Canada (FCC) has been restoring Elk Creek in Clearwater County, Alberta since 2024 using nature-based approaches such as Beaver Dam Analogs (BDAs) and Post-Assisted Log Structures (PALS).<br><br>This project evaluates whether these interventions are improving stream health and surrounding vegetation using GIS and remote sensing techniques.<br><br>The project provides measurable outcomes for FCC's reporting to regulators and donors and designing future projects.<br>",

  approach:
    "We combined drone imagery, satellite data (PlanetScope), and GIS analysis to measure changes in stream geometry and land cover before and after restoration. Key indicators include stream sinuosity, lateral connectivity, water feature types (pool, riffle, run), and vegetation change.<br><br><strong>Role:</strong> Deep learning analysis (Water classification), poster (shared role), reporting (Needs analysis and Technical report)<br><strong>Timeframe:</strong> 2026<br><strong>Tools:</strong> ArcGIS Pro, ArcGIS Online, Python, Remote Sensing, Spatial Analysis",

  results: [
    "Stream sinuosity increased significantly, indicating improved channel complexity",
    "New side channels and back eddies suggest enhanced lateral connectivity",
    "Vegetation health shows positive change, especially within the restored area",
    "Water feature distribution remains stable in early stages of restoration"
  ],

  embed: {
    enabled: true,
    title: "Interactive StoryMap",
    description: "Explore the StoryMap directly on this page.",
    src: "https://storymaps.arcgis.com/stories/e245d9dd19554451b964ab00d1fac8d4"
  },

  materials: [
    {
      title: "Technical Poster",
      desc: "Detailed analysis of stream health, land cover classification, and restoration metrics for technical audiences.",
      image: "images/project-1-tech-thumb.webp",
      link: "project-1/FCC_Elk_Creek_project-Technical-poster.pdf",
      type: "external"
    },
    {
      title: "General Audience Poster",
      desc: "Simplified visualization focusing on key insights and storytelling for non-technical audiences.",
      image: "images/project-1-GA-thumb.webp",
      link: "project-1/FCC_Elk_Creek_project-NonTechnical-poster.pdf",
      type: "external"
    },
    {
      title: "Open full StoryMap",
      desc: "Interactive narrative combining maps, visuals, and explanations of restoration impacts.",
      link: "https://arcg.is/1a0KGz2"
    }
  ],

  backLink: "index.html#portfolio"
};

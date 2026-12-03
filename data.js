/* ===================================================================
   EDIT YOUR PORTFOLIO CONTENT HERE
   - Real screenshot instead of the built-in mockup: put the image file
     in this folder and set imageUrl, e.g. "booked.png"
   - Live dashboard: set liveUrl to its public URL
   =================================================================== */
window.PORTFOLIO = {
  intro: {
    name: "Cedric Santiago",
    role: "Data & Merchandising Analyst",
    location: "Bulacan / Metro Manila, PH",
    photo: "gradpic.jpeg",
    bio: "I turn raw retail, warehouse, and sales data into clear, actionable dashboards and automated reporting workflows. Hands-on in Advanced Excel, Power Query, Google Sheets, Power BI, and Looker Studio for inventory and merchandising analytics, with foundational knowledge in SQL/MySQL.",
    email: "cedaguinaldo@gmail.com",
    linkedin: "https://www.linkedin.com/in/cedric-santiago-a58549329",
      resume: "Resume.pdf"
  },

  skills: [
    {
      category: "Spreadsheets & Data Prep",
      level: "Primary Work Tools",
      items: [
        "Advanced Excel (XLOOKUP, Dynamic Arrays, Pivot Tables)",
        "Power Query",
        "Google Sheets (QUERY, IMPORTRANGE, FILTER)"
      ]
    },
    {
      category: "BI & Dashboards",
      level: "Primary Work Tools",
      items: ["Power BI (DAX, Data Modeling)", "Looker Studio", "KPI & Warehouse Reporting"]
    },
    {
      category: "Database & Querying",
      level: "Foundational Knowledge",
      items: ["SQL / MySQL (SELECT, JOINs, Aggregations, Filtering)"]
    }
  ],

  dashboards: [
    {
      title: "Booked vs. Invoiced Performance Overview",
      description:
        "Solves fragmented channel revenue tracking by unifying Booked vs. Invoiced orders across Company Owned, E-Commerce, Gen Trade, Office Account, and Sister Company divisions. Uses DAX variance measures and regional cluster splits (NCR, North, Visayas, South) to flag unbilled backlogs and accelerate month-end invoicing.",
      tools: ["Power BI", "DAX", "Power Query", "Excel"],
      liveUrl: "",
      imageUrl: "booked.png",
      previewType: "booked_vs_invoiced"
    },
    {
      title: "Warehouse Movement Status Tracker",
      description:
        "Eliminates daily fulfillment blind spots across warehouse preparation workflows (WPF) by tracking real-time preparation targets, 91.2% fulfillment attainment, and stock-available vs. replenishment-blocked orders, enabling operations teams to resolve stock bottlenecks before dispatch cutoffs.",
      tools: ["Looker Studio", "Google Sheets", "Excel"],
      liveUrl: "",
      imageUrl: "wpfDASH.png",
      previewType: "warehouse_movement"
    },
    {
      title: "End-to-End Fulfillment Rate (FR) Dashboard",
      description:
        "Unifies commercial order tracking and warehouse execution into a single executive view across five sales channels. Uses automated Power Query pipelines and DAX fulfillment logic to compare Supply Chain vs. Warehouse FR rates, pinpoint order status bottlenecks, and monitor carryover deliveries against monthly targets.",
      tools: ["Power BI", "DAX", "Power Query", "Excel"],
      liveUrl: "",
      imageUrl: "FRrate.png",
      previewType: "warehouse_movement"
    }
  ]
};

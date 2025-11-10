import React from "react";

const insightCards = [
  {
    title: "Professional Experience",
    subtitle: "Truvisory - Business Associate (Jun '24 - May '25)",
    bullets: [
      "Partnered with a three-member advisory pod to enable Rs 50L-1Cr mandates for HNI clients.",
      "Own five marquee relationships through consultative conversations and needs assessments.",
      "Explained products and onboarding journeys that helped generate up to Rs 40L in peak months.",
    ],
  },
  {
    title: "Internships & Long-term Projects",
    subtitle: "21 months of purpose-led communication work",
    bullets: [
      "The Green Pillars (Nov '23 - Jul '25): Designed outreach playbooks and partner relations for the NGO.",
      "The MUN Company (Mar '23 - Sep '24): Led PR for 200-500 delegate summits, securing Rs 1.5L sponsorships while coaching a six-member squad.",
      "FuzeMee (Apr '23 - May '23): Built visual social campaigns and drove 20+ new user conversions through targeted outreach.",
    ],
  },
  {
    title: "Academic Projects & Certifications",
    subtitle: "Translating analytics into action",
    bullets: [
      "WebWeka: Interactive web tool for dataset uploads, exploratory analysis, and regression/classification workflows.",
      "Sales Forecasting Tool: Captures trends, seasonality, and demand shifts for proactive planning.",
      "Certified in Data Visualization (TATA), Markets Sales & Trading (JP Morgan Chase), and Cyber Security Essentials (CISCO) in 2024.",
    ],
  },
  {
    title: "Leadership & Community",
    subtitle: "Building inclusive platforms for ideas",
    bullets: [
      "Judge, Shasun Jain Just a Minute 2024 - Secretary, Hackerz Symposium 2023 - VP & PR Head, TEDxChennaiInstituteOfTechnology Countdown 2022.",
      "Mentor for Young Mind Coders 2023 and host for CDSAAI IEEE Conference, Career Campus Seminar, and Takshashila 2022 with 2000+ attendees.",
    ],
  },
  {
    title: "Core Competencies",
    subtitle: "Tools & talents I lean on",
    bullets: [
      "Technical: C, C++, Python, Web Development, SQL, Firebase, Microsoft Excel, Power BI, Tableau.",
      "Soft Skills: Content writing, marketing strategy, public relations, event management, and team leadership.",
    ],
  },
];

function MoreAboutMe() {
  return (
    <div className="more-about-me-section">
      <p style={{ textAlign: "justify" }}>
        I am intentional about building a career where data-backed decision making meets inclusive storytelling.
        Finance, marketing, human resources, and community programs intersect across my work, helping me translate
        complex ideas into relatable narratives.
      </p>

      <div className="insight-cards">
        {insightCards.map((card) => (
          <article className="insight-card" key={card.title}>
            <h3>{card.title}</h3>
            <p className="insight-card-subtitle">{card.subtitle}</p>
            <ul>
              {card.bullets.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

export default MoreAboutMe;


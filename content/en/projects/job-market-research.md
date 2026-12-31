---
title: "Job-market research"
weight: 2
card: "A private pipeline that collects and tags fraud, risk, and security job postings."
problem: "Job postings are spread across sites and describe requirements differently, which makes them hard to compare."
my_role: "I defined the research objectives, selected the data sources, planned the pipeline features, and determined which information to collect. AI wrote the code."
how_it_works:
  - "Collects postings from job APIs, including [Himalayas](https://himalayas.app), and selected company career pages on a daily schedule."
  - "Identifies mentions of skills, certifications, and years of experience using text patterns."
  - "Removes duplicates by matching job title and company, then saves the results as CSV files."
  - "Writes a daily digest and a Monday report to a log, and records failed requests."
limits: "A mention is not a requirement. Pattern matching can mistag, and matching by title and company can treat separate openings as one. The sources do not cover the whole market."
shows:
  - "Research design"
  - "Data source selection"
  - "Data requirements definition"
  - "Pipeline planning"
snapshot_label: "Snapshot, December 30, 2026"
snapshot: "382 unique postings from 244 companies, collected December 17-30, 2026."
summary: ""
tags: []
repo_url: ""
screenshot: "jobs-mentions-en.webp"
screenshot_alt: "Bar chart of mentions in 382 unique job postings collected December 17-30, 2026. Python 90, SIEM 80, cloud platforms 78, KYC/CDD 70, any GIAC certification 61, SQL 58, CISSP 58, and transaction monitoring 57. Mentions, not requirements."
screenshot_caption: "Selected skills and certifications tracked by the research pipeline."
screenshot_size: "narrow"
---

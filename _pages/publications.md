---
layout: default
permalink: /publications/
title: Research
description: Publications and open-source tools in interactive physics simulation, deformable bodies, character animation, and streaming motion generation.
nav: true
nav_order: 1
---

<header class="ed-page-head">
  <div>
    <div class="ed-mono">01 / Research Archive</div>
    <h1 class="ed-page-title">Publications &amp; <em>Systems</em></h1>
    <p class="ed-page-desc">
      Bridging high-fidelity deformable physics simulation with interactive, real-time character animation, differentiable optimization, and streaming generative motion.
    </p>
  </div>
  <div style="display:flex; gap:16px; font-family:var(--ed-font-mono); font-size:0.74rem;">
    <a class="ed-ulink" href="https://dl.acm.org/profile/{{ site.data.socials.acm_id }}/" target="_blank" rel="noopener noreferrer">ACM Profile &rarr;</a>
    <a class="ed-ulink" href="https://github.com/{{ site.data.socials.github_username }}" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
  </div>
</header>

<div class="ed-filter-bar" data-filter-group="research" role="tablist" aria-label="Filter publications">
  <button class="ed-filter-btn is-active" type="button" data-filter-value="all">All ({{ site.data.publications | size }})</button>
  <button class="ed-filter-btn" type="button" data-filter-value="simulation">Physics Simulation</button>
  <button class="ed-filter-btn" type="button" data-filter-value="generative">Generative Motion &amp; Digital Humans</button>
</div>

<section class="ed-pub-grid">
  {% for pub in site.data.publications %}
    {% include editorial_pub_card.liquid pub=pub prefix="pubpage" %}
  {% endfor %}
</section>

{% if site.data.resume.projects and site.data.resume.projects.size > 0 %}
<section class="ed-section">
  <div class="ed-section-head">
    <h2 class="ed-section-title"><span>02</span>Open-Source Frameworks &amp; Tools</h2>
    <a class="ed-more-link" href="https://github.com/{{ site.data.socials.github_username }}" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
  </div>

  <div class="ed-projects-list">
    {% for proj in site.data.resume.projects %}
      <a class="ed-project-item" href="{{ proj.url }}" target="_blank" rel="noopener noreferrer">
        <h3>
          <span>{{ proj.name }}</span>
          <span class="ed-mono">{{ proj.label | default: 'GitHub' }} &rarr;</span>
        </h3>
        <p>{{ proj.summary }}</p>
      </a>
    {% endfor %}
  </div>
</section>
{% endif %}

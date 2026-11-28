---
layout: default
permalink: /travel/
title: Travel
description: Travel photography and visual field notes collected along the way.
nav: true
nav_order: 3
---

{% assign photos = site.data.gallery %}
{% assign albums = photos | map: "album" | uniq %}

<header class="ed-page-head">
  <div>
    <div class="ed-mono">03 / Visual Journal</div>
    <h1 class="ed-page-title">Travel &amp; <em>Photography</em></h1>
    <p class="ed-page-desc">
      Light, geometry, and quiet moments gathered between conferences, cities, and mountain roads. Click any frame for full-screen view.
    </p>
  </div>
  <div class="ed-mono">{{ photos | size }} Frames</div>
</header>

<div class="ed-filter-bar" data-filter-group="gallery" role="tablist" aria-label="Filter photos by album">
  <button class="ed-filter-btn is-active" type="button" data-filter-value="all">All Albums</button>
  {% for album in albums %}
    <button class="ed-filter-btn" type="button" data-filter-value="{{ album | downcase }}">{{ album }}</button>
  {% endfor %}
</div>

<section class="ed-gallery-wall" aria-label="Photography gallery">
  {% for photo in photos %}
    <article
      class="ed-gallery-item"
      data-filter-item="gallery"
      data-filter-tags="{{ photo.album | downcase }}"
      data-lightbox-src="{{ photo.src | relative_url }}"
      data-lightbox-title="{{ photo.title | escape }}"
      data-lightbox-caption="{{ photo.caption | escape }}"
      data-lightbox-location="{{ photo.location | escape }}"
      data-lightbox-camera="{{ photo.camera | escape }}"
      tabindex="0"
      role="button"
      aria-label="Open photo {{ photo.title | escape }}"
    >
      <figure class="ed-gallery-figure">
        <img src="{{ photo.src | relative_url }}" alt="{{ photo.title | escape }}" loading="lazy">
      </figure>
      <div class="ed-gallery-cap">
        <div class="ed-gallery-cap-top">
          <h3>{{ photo.title }}</h3>
          <span class="ed-gallery-cap-meta">{{ photo.camera }}</span>
        </div>
        <p>{{ photo.location }}{% if photo.caption %} — {{ photo.caption }}{% endif %}</p>
      </div>
    </article>
  {% endfor %}
</section>

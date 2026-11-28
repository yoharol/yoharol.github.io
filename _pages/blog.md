---
layout: default
permalink: /blog/
title: Blog
nav: true
nav_order: 2
pagination:
  enabled: true
  collection: posts
  permalink: /page/:num/
  per_page: 50
  sort_field: date
  sort_reverse: true
  trail:
    before: 1
    after: 3
---

{% if page.pagination.enabled %}
  {% assign raw_postlist = paginator.posts %}
{% else %}
  {% assign raw_postlist = site.posts %}
{% endif %}
{% assign postlist = raw_postlist | where_exp: "p", "p.categories.first != 'sample-posts'" %}

<header class="ed-page-head">
  <div>
    <div class="ed-mono">02 / Writing &amp; Field Notes</div>
    <h1 class="ed-page-title">Journal &amp; <em>Notes</em></h1>
    <p class="ed-page-desc">
      Essays on physics-based animation, simulation math, game design critiques, graphics engineering, and occasional travel reflections.
    </p>
  </div>
  <div class="ed-mono">{{ postlist | size }} Entries</div>
</header>

<div class="ed-filter-bar" data-filter-group="blog" role="tablist" aria-label="Filter blog posts">
  <button class="ed-filter-btn is-active" type="button" data-filter-value="all">All</button>
  <button class="ed-filter-btn" type="button" data-filter-value="research">Research</button>
  <button class="ed-filter-btn" type="button" data-filter-value="works">Works &amp; Games</button>
  <button class="ed-filter-btn" type="button" data-filter-value="blog">Essays &amp; Notes</button>
  <button class="ed-filter-btn" type="button" data-filter-value="review">Reviews</button>
  <button class="ed-filter-btn" type="button" data-filter-value="coding">Coding</button>
  <button class="ed-filter-btn" type="button" data-filter-value="design">Design</button>
</div>

<section class="ed-blog-list">
  {% for post in postlist %}
    {% if post.external_source == blank %}
      {% assign read_time = post.content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
    {% else %}
      {% assign read_time = post.feed_content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
    {% endif %}

    {% assign filter_tokens = "" %}
    {% for c in post.categories %}{% assign filter_tokens = filter_tokens | append: c | append: "," %}{% endfor %}
    {% for t in post.tags %}{% assign filter_tokens = filter_tokens | append: t | append: "," %}{% endfor %}
    {% if post.tag %}{% assign filter_tokens = filter_tokens | append: post.tag | append: "," %}{% endif %}

    <article class="ed-blog-row" data-filter-item="blog" data-filter-tags="{{ filter_tokens | downcase }}">
      <div class="ed-blog-row-date">{{ post.date | date: '%Y-%m-%d' }}</div>
      <div>
        <h2 class="ed-blog-row-title">
          {% if post.redirect == blank %}
            <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
          {% elsif post.redirect contains '://' %}
            <a href="{{ post.redirect }}" target="_blank" rel="noopener noreferrer">{{ post.title }} &#8599;</a>
          {% else %}
            <a href="{{ post.redirect | relative_url }}">{{ post.title }}</a>
          {% endif %}
        </h2>
        {% if post.excerpt %}
          <p class="ed-blog-row-excerpt">{{ post.excerpt | strip_html | truncatewords: 34 }}</p>
        {% endif %}
        <div class="ed-blog-row-meta">
          <span>{{ read_time }} min read</span>
          {% for cat in post.categories %}<span>· {{ cat }}</span>{% endfor %}
          {% for tag in post.tags %}<span>#{{ tag }}</span>{% endfor %}
          {% if post.tags.size == 0 and post.tag %}<span>#{{ post.tag }}</span>{% endif %}
          {% if post.external_source %}<span>· {{ post.external_source }}</span>{% endif %}
        </div>
      </div>
    </article>
  {% endfor %}
</section>

{% if page.pagination.enabled and paginator.total_pages > 1 %}
  <div style="margin-top: 32px;">
    {% include pagination.liquid %}
  </div>
{% endif %}

---
title: "Teaching"
layout: page
permalink: /teaching/
---

# Teaching

<p class="text-muted">Undergraduate and postgraduate courses taught in the Department of Computer Science and Engineering, Amrita School of Computing, Coimbatore (Amrita Vishwa Vidyapeetham).</p>

{% if site.data.teaching.size > 0 %}
{% assign categories = "Networks, Machine Learning & Data Science|Programming & Problem Solving|Algorithms, Systems & Software Foundations" | split: "|" %}
{% for cat in categories %}
{% assign cat_courses = site.data.teaching | where: "category", cat %}
{% if cat_courses.size > 0 %}
<section class="course-group" markdown="0">
  <h2 class="course-group-heading">{{ cat }}</h2>
  <div class="course-grid">
    {% for course in cat_courses %}
    <article class="course-card">
      <div>
        <div class="course-card-top">
          <span class="course-code">{{ course.course }}</span>
          {% if course.term %}<span class="course-term">{{ course.term }}</span>{% endif %}
        </div>
        <h3 class="course-title" style="margin-top: var(--space-2);">{{ course.title }}</h3>
        {% if course.description %}<p class="course-desc" style="margin-top: var(--space-2);">{{ course.description }}</p>{% endif %}
      </div>
      <div class="course-badges">
        {% if course.role %}
        <span class="course-badge{% if course.role contains 'Course Mentor' %} course-badge-mentor{% endif %}">{{ course.role }}</span>
        {% endif %}
        {% if course.level %}
        <span class="course-badge course-badge-level">{{ course.level }}</span>
        {% endif %}
        {% if course.url %}
        <a href="{{ course.url }}" target="_blank" rel="noopener noreferrer" class="course-badge">Materials &rarr;</a>
        {% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
</section>
{% endif %}
{% endfor %}
{% else %}
<div class="section-card">
<p>Course offerings and instructional resources are shared through the university academic portal and <a href="{{ site.links.github }}" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
</div>
{% endif %}

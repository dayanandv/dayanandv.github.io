---
title: "Teaching"
layout: page
permalink: /teaching/
---

# Teaching

{% if site.data.teaching.size > 0 %}
<div class="section-card" markdown="0">
<ul class="teaching-list">
{% for course in site.data.teaching %}
<li>
<strong>{{ course.course }}</strong>{% if course.title %}: {{ course.title }}{% endif %}{% if course.term %} ({{ course.term }}){% endif %}{% if course.role %}, {{ course.role }}{% endif %}{% if course.url %} &middot; <a href="{{ course.url }}" target="_blank" rel="noopener noreferrer">Link</a>{% endif %}
{% if course.description %}<br><span class="text-muted">{{ course.description }}</span>{% endif %}
</li>
{% endfor %}
</ul>
</div>
{% else %}
<div class="section-card">
<p>Teaching undergraduate and postgraduate courses in the Department of Computer Science and Engineering at the Amrita School of Engineering, Coimbatore (Amrita Vishwa Vidyapeetham). Course syllabi, current academic-year offerings, and instructional resources are shared through the university academic portal and <a href="{{ site.links.github }}" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
</div>
{% endif %}

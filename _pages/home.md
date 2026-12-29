---
title: "Home"
layout: homelay
permalink: /
---

<h1 class="home-hero">{{ site.name }}</h1>
<p class="home-hero-sub">{{ site.title }} · Department of Computer Science and Engineering, Amrita School of Engineering, Coimbatore (Amrita Vishwa Vidyapeetham)</p>

<div class="chip-container" markdown="0">
<a href="{{ '/research/' | relative_url }}" class="chip">Social Network Analysis</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Network Science</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Graph Analytics</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Deep Learning on Graphs</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Machine Learning</a>
</div>

My research investigates the structure, evolution, and dynamics of complex networks — combining network science, data-driven dynamical systems, and graph representation learning to model information diffusion in dynamic social networks, strengthen graph-based adversarial security analytics, and build applied AI systems for healthcare and ecological monitoring.

{% capture selected %}{% bibliography --query @*[selected=true] %}{% endcapture %}
{% if selected contains "pub-entry" %}
## Selected Publications

<div class="section-card selected-pubs" markdown="0">
{{ selected }}
<p style="margin: var(--space-4) 0 0;"><a href="{{ '/publications/' | relative_url }}">All publications &rarr;</a></p>
</div>
{% endif %}

## About

Dr. Dayanand V. is an Assistant Professor (Sr. Grd.) in the Department of Computer Science and Engineering at the Amrita School of Engineering, Coimbatore (Amrita Vishwa Vidyapeetham). He holds a Ph.D. in Computer Science and Engineering, an M.Tech in Computer Science and Engineering from Amrita Vishwa Vidyapeetham, and a B.Tech in Computer Science and Engineering from Government Engineering College, Sreekrishnapuram. Alongside his academic career, he brings prior industry experience to teaching, research, and student mentorship.

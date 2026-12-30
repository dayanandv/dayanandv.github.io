---
title: "Home"
layout: homelay
permalink: /
---

<h1 class="home-hero">{{ site.name }}</h1>
<p class="home-hero-sub">{{ site.title }} · Department of Computer Science and Engineering, Amrita School of Computing, Coimbatore (Amrita Vishwa Vidyapeetham)</p>

<div class="chip-container" markdown="0">
<a href="{{ '/research/' | relative_url }}" class="chip">Complex Networks Analysis</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Deep Learning on Graphs (GNNs)</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Network Motifs</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Hypergraphs</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Graph-RAG</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Network Science</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Graph Analytics</a>
<a href="{{ '/research/' | relative_url }}" class="chip">Machine Learning</a>
</div>

Research focuses on **complex networks analysis** and **deep learning models for graphs** — including Graph Neural Networks (GNNs), hypergraphs, Graph-RAG, and temporal, higher-order, and dynamical variants. Grounded in network science and graph analytics, the work investigates **network motifs**, structural evolution, network dynamics, and representation learning on complex systems, with downstream applications across finance, biomedical graphs, scholarly and educational networks, gastronomy, cultural networks, and security.

{% capture selected %}{% bibliography --query @*[selected=true] %}{% endcapture %}
{% if selected contains "pub-entry" %}
## Selected Publications

<div class="section-card selected-pubs" markdown="0">
{{ selected }}
<p style="margin: var(--space-4) 0 0;"><a href="{{ '/publications/' | relative_url }}">All publications &rarr;</a></p>
</div>
{% endif %}

## Background

Assistant Professor (Sr. Grd.) in the Department of Computer Science and Engineering at the Amrita School of Computing, Coimbatore (Amrita Vishwa Vidyapeetham). Academic training includes a Ph.D. and an M.Tech in Computer Science and Engineering from Amrita Vishwa Vidyapeetham, and a B.Tech in Computer Science and Engineering from Government Engineering College, Sreekrishnapuram, alongside prior industry experience before transitioning to academia.

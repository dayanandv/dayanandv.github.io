---
title: "About"
layout: page
permalink: /about/
---

# About

<div class="section-card" markdown="0">
<div class="pi-card">
<img src="{{ site.photo | prepend: '/images/' | relative_url }}" class="pi-photo" alt="{{ site.name }}" width="160" height="160">
<div>
<h2 class="pi-name">{{ site.name }}</h2>
<p style="font-style: italic; color: var(--text-secondary);">{{ site.title }}, {{ site.institution }}</p>
{% if site.email_masked and site.email_masked != "" %}
<p style="font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: var(--text-muted); margin-bottom: var(--space-3); line-height: 1.6;">
{% include icon.html name="envelope" %} {{ site.email_masked }}{% if site.email_research_masked and site.email_research_masked != "" %}<br>{% include icon.html name="envelope" %} {{ site.email_research_masked }}{% endif %}
</p>
{% endif %}
<div class="pi-links">
{% if site.email and site.email != "" %}<a href="mailto:{{ site.email }}" class="icon-link" title="Email" aria-label="Email">{% include icon.html name="envelope" %}</a>{% endif %}
{% if site.links.cv and site.links.cv != "" %}<a href="{{ site.links.cv | prepend: '/' | relative_url }}" class="icon-link" title="CV" aria-label="CV">{% include icon.html name="cv" %}</a>{% endif %}
{% if site.links.google_scholar and site.links.google_scholar != "" %}<a href="{{ site.links.google_scholar }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="Google Scholar" aria-label="Google Scholar">{% include icon.html name="google-scholar" %}</a>{% endif %}
{% if site.links.linkedin and site.links.linkedin != "" %}<a href="{{ site.links.linkedin }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="LinkedIn" aria-label="LinkedIn">{% include icon.html name="linkedin" %}</a>{% endif %}
{% if site.links.researchgate and site.links.researchgate != "" %}<a href="{{ site.links.researchgate }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="ResearchGate" aria-label="ResearchGate">{% include icon.html name="researchgate" %}</a>{% endif %}
{% if site.links.github and site.links.github != "" %}<a href="{{ site.links.github }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="GitHub" aria-label="GitHub">{% include icon.html name="github" %}</a>{% endif %}
{% if site.links.amrita and site.links.amrita != "" %}<a href="{{ site.links.amrita }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="University Profile" aria-label="University Profile">{% include icon.html name="house" %}</a>{% endif %}
</div>
</div>
</div>
</div>

<div class="section-card">
<h2>Profile Summary</h2>
<p>Assistant Professor (Sr. Grd.) in the Department of Computer Science and Engineering at the Amrita School of Computing, Coimbatore (Amrita Vishwa Vidyapeetham). Research centers on complex networks analysis and deep learning on graphs (GNNs and related variants), encompassing network science, network motifs, graph analytics, and machine learning — building on doctoral work in social network analysis and extending to interdisciplinary applications across security, healthcare, socio-economic systems, and ecological monitoring.</p>
<p>Prior industry experience complements classroom instruction, systems-oriented research, and advising undergraduate and postgraduate students.</p>
</div>

{% if site.data.pi[0].education %}
<div class="section-card">
<h2>Education &amp; Background</h2>
<ul>
{% for education in site.data.pi[0].education %}
<li>{{ education }}</li>
{% endfor %}
</ul>
</div>
{% endif %}

{% if site.data.grants.size > 0 %}
<div class="section-card">
<h2>Grants</h2>
<ul>
{% for grant in site.data.grants %}
<li>{{ grant.name }}</li>
{% endfor %}
</ul>
</div>
{% endif %}

{% if site.data.awards.size > 0 %}
<div class="section-card">
<h2>Awards</h2>
<ul>
{% for award in site.data.awards %}
<li>{{ award.name }}</li>
{% endfor %}
</ul>
</div>
{% endif %}

{% if site.data.funders.size > 0 %}
<div class="section-card">
<h2>Sponsors</h2>
<div class="sponsor-logos" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--space-6);">
{% for funder in site.data.funders %}
<a href="{{ funder.url }}" target="_blank" rel="noopener noreferrer"><img src="{{ funder.image | prepend: '/images/' | relative_url }}" alt="Sponsor logo" style="max-height: 80px; max-width: 200px; border-radius: 0;" loading="lazy"></a>
{% endfor %}
</div>
</div>
{% endif %}

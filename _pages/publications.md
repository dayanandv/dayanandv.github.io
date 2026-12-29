---
title: "Publications"
layout: page
permalink: /publications/
---

# Publications

<p class="text-muted">Selected peer-reviewed publications and datasets. Visit <a href="{{ site.links.google_scholar }}" target="_blank" rel="noopener noreferrer">Google Scholar</a> for the complete index.</p>

<input type="text" class="pub-search" id="pubSearch" placeholder="Filter by title, venue, or year...">

<div class="section-card" id="pubList">
{% capture preprints %}{% bibliography --query @unpublished %}{% endcapture %}
{% if preprints contains "pub-entry" %}
<h2>Preprints</h2>
{{ preprints }}
{% endif %}

<h2>Refereed Journal Articles</h2>

{% bibliography --query @article %}

<h2>Refereed Conference Proceedings</h2>

{% bibliography --query @inproceedings %}

{% capture datasets %}{% bibliography --query @misc %}{% endcapture %}
{% if datasets contains "pub-entry" %}
<h2>Datasets</h2>
{{ datasets }}
{% endif %}
</div>

---
title: "Talks"
layout: page
permalink: /talks/
---

# Talks

{% assign invited = site.data.talks | where: "type", "invited" %}
{% assign contributed = site.data.talks | where_exp: "t", "t.type != 'invited'" %}

{% if invited.size > 0 %}
<div class="section-card" markdown="0">
<h2>Invited Talks</h2>
{% for talk in invited %}{% include talk.html talk=talk %}{% endfor %}
</div>
{% endif %}

{% if contributed.size > 0 %}
<div class="section-card" markdown="0">
<h2>Contributed Talks</h2>
{% for talk in contributed %}{% include talk.html talk=talk %}{% endfor %}
</div>
{% endif %}

{% unless site.data.talks.size > 0 %}
<div class="section-card">
<p>Selected invited talks, guest lectures, and conference presentations will be listed here. For seminar or workshop invitations on complex networks analysis, network motifs, network science, or deep learning on graphs (GNNs), inquiries may be sent to <code>{{ site.email_masked }}</code> or <code>{{ site.email_research_masked }}</code> or via the <a href="{{ site.links.amrita }}" target="_blank" rel="noopener noreferrer">University Profile</a> or <a href="{{ site.links.linkedin }}" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
</div>
{% endunless %}

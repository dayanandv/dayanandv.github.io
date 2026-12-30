---
title: "Team"
layout: page
permalink: /team/
---

# Team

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
{% if site.data.pi[0].education %}
<ul style="margin-top: var(--space-4);">
{% for education in site.data.pi[0].education %}
<li>{{ education }}</li>
{% endfor %}
</ul>
{% endif %}
</div>
</div>
</div>

{% if site.data.team_members.size > 0 %}
## Current Students &amp; Scholars

<div class="team-grid" markdown="0">
{% for member in site.data.team_members %}
<div class="team-card">
<img src="{{ member.photo | prepend: '/images/' | relative_url }}" class="team-photo" alt="{{ member.name }}" width="100" height="100" loading="lazy">
<h3 class="team-name">{{ member.name }}</h3>
<p class="team-info">{{ member.info }}</p>
<div class="team-links">
{% if member.website %}<a href="{{ member.website }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="Website" aria-label="Website">{% include icon.html name="house" %}</a>{% endif %}
{% if member.scholar %}<a href="{{ member.scholar }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="Google Scholar" aria-label="Google Scholar">{% include icon.html name="google-scholar" %}</a>{% endif %}
{% if member.github %}<a href="{{ member.github }}" target="_blank" rel="noopener noreferrer" class="icon-link" title="GitHub" aria-label="GitHub">{% include icon.html name="github" %}</a>{% endif %}
</div>
</div>
{% endfor %}
</div>
{% endif %}

{% if site.data.alumni.size > 0 %}
## Alumni

<div class="section-card" markdown="0">
<table class="alumni-table">
<thead>
<tr><th>Name</th><th>Program</th><th>Current Position</th></tr>
</thead>
<tbody>
{% for member in site.data.alumni %}
<tr>
<td>{{ member.name }}</td>
<td>{{ member.duration }}</td>
<td>{{ member.info }}</td>
</tr>
{% endfor %}
</tbody>
</table>
</div>
{% endif %}

<div class="section-card" style="margin-top: var(--space-6);">
<h2>Join &amp; Collaborate</h2>
<p>Inquiries and collaboration requests are welcome from motivated students and researchers interested in <strong>complex networks analysis</strong> and <strong>deep learning on graphs (GNNs, hypergraphs, and Graph-RAG)</strong> — encompassing network science, network motifs, graph analytics, temporal and higher-order networks, and machine learning on relational data. Interdisciplinary collaborations applying graph-based methods to downstream domains are also welcome.</p>

<h3>Who Can Reach Out</h3>
<ul>
<li><strong>Students:</strong> Capstone projects, thesis advising, research electives, or independent study in complex networks, graph deep learning and their applications.</li>
<li><strong>Prospective Ph.D. Scholars:</strong> Candidates interested in doctoral research in the Department of Computer Science and Engineering, Amrita School of Computing, Coimbatore.</li>
<li><strong>Academic &amp; Interdisciplinary Collaborators:</strong> Researchers working on foundational network science, network motifs, GNN methodology and explainability, or domain problems naturally modeled as complex networks.</li>
</ul>

<h3>Recommended Background &amp; Tool Familiarity (Students)</h3>
<ul>
<li><strong>Core Stack:</strong> Python, PyG, NetworkX, Git, LaTeX</li>
<li><strong>Graphs &amp; Deep Learning:</strong> PyTorch, PyTorch Geometric (PyG), NetworkX, Gephi</li>
<li><strong>Foundations:</strong> Data structures &amp; algorithms, linear algebra, network analysis fundamentals, and readiness to read and reproduce peer-reviewed research papers</li>
</ul>

<h3>How to Contact &amp; What to Include</h3>
<p>Inquiries may be sent to <code>{{ site.email_masked }}</code> or <code>{{ site.email_research_masked }}</code> with the subject line <code>[Research Inquiry] &lt;Program / Role&gt; – &lt;Research Topic&gt;</code>:</p>
<ul>
<li><strong>Students:</strong> Attach a brief CV and include program/semester, relevant coursework, links to GitHub or prior projects (if any), and a short paragraph (3–5 sentences) noting which research direction or recent publication is of interest.</li>
<li><strong>Collaborators:</strong> Share a concise problem overview, network/dataset or methodological context, and proposed scope of collaboration.</li>
</ul>

<div class="pub-actions" style="margin-top: var(--space-4);" markdown="0">
<a href="{{ site.links.amrita }}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-doi">University Profile</a>
<a href="{{ site.links.linkedin }}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-bib">Connect on LinkedIn</a>
</div>
</div>

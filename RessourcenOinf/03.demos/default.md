---
title: Demos
process:
    markdown: true
    twig: true
---

{% for p in page.children %}
    <div class="recent-posts">

        <div class="description">
            <h3 class="h3black"><a href="{{ p.url }}">Demo: {{ p.title }}</a></h3>
  
            {% set summary = p.summary %}
            {% if "<iframe" in summary %}
                {# Split the summary at the first occurrence of <iframe> and take the first part #}
                {% set truncated_summary = summary|split('<iframe')[0] %}
            {% else %}
                {# If no iframe is found, use the whole summary #}
                {% set truncated_summary = summary %}
            {% endif %}

            {% set truncated_summary = truncated_summary|replace({'class="notices yellow"': 'class="notices blue"'}) %}
            {% set truncated_summary = truncated_summary|split('<h2')[0] %}
            <p>{{ truncated_summary|raw }}</p>
        </div>
                {#
        <div class="demoimg">
            {% if p.media.images|first %}
                <img src="{{ p.media.images|first.cropResize(250, 250).url }}" alt="{{ p.title }}">
            {% endif %}
        </div>
                #}
         
    </div>
{% endfor %}


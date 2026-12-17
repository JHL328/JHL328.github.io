---
layout: academic
permalink: /
title: "Haolong Jia"
excerpt: "Haolong Jia is a PhD student at Rutgers University studying reinforcement learning and efficient, reliable training of language models."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="intro" id="about-me" aria-labelledby="name">
  <canvas class="ocean ocean-left" aria-hidden="true"></canvas>
  <div class="identity">
    <h1 id="name">Haolong Jia</h1>
    <canvas class="ocean ocean-right" aria-hidden="true"></canvas>
  </div>
  <figure class="portrait">
    <img src="{{ site.author.avatar | relative_url }}" alt="Haolong Jia" width="1329" height="1772" fetchpriority="high">
    <div class="socials" role="group" aria-label="Academic and social profiles">
      <a href="{{ site.author.googlescholar | escape }}" aria-label="Google Scholar" data-label="Google Scholar">{% include icon.svg name="cap" %}</a>
      <a href="https://github.com/{{ site.author.github }}" aria-label="GitHub" data-label="GitHub">{% include profile-icons/github.svg %}</a>
      <a href="{{ site.author.openreview | escape }}" aria-label="OpenReview" data-label="OpenReview">{% include icon.svg name="book" %}</a>
      <a href="https://x.com/{{ site.author.twitter }}" aria-label="X" data-label="X">{% include profile-icons/x.svg %}</a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/" aria-label="LinkedIn" data-label="LinkedIn">{% include profile-icons/linkedin.svg %}</a>
    </div>
  </figure>
  <div class="bio">
    <p>I’m a PhD student in Computer Science at <a href="https://www.rutgers.edu/"><img class="school-logo" src="{{ '/images/institutions/rutgers.png' | relative_url }}" width="18" height="18" alt="">Rutgers University</a>, where I work with <a href="https://hwang595.github.io/">Prof. Hongyi Wang</a> in the <a href="https://hwang595.github.io/group/">RAISL</a> group. I earned my B.S. in Information Security from <a href="https://www.fudan.edu.cn/en/"><img class="school-logo seal" src="{{ '/images/institutions/fudan.png' | relative_url }}" width="18" height="18" alt="">Fudan University</a>.</p>
    <p id="research">I study the efficiency and stability of large language model training, with a focus on <strong>reinforcement learning</strong> and the role of data in pre&#8209;training. My broader interests include multi&#8209;agent systems and learning theory.</p>
  </div>
  <div class="contact-row" id="contact">
    <p class="opening">Open to research collaborations and internships.</p>
    <div class="email">
      <a href="mailto:{{ site.author.email }}">{% include icon.svg name="mail" %}{{ site.author.email }}</a>
      <button type="button" class="copy" data-copy="{{ site.author.email }}" aria-label="Copy email address" data-label="Copy email" hidden>{% include icon.svg name="copy" %}</button>
      <span class="sr-only" role="status" id="copy-status"></span>
    </div>
  </div>
</section>

{% include news.html %}
{% include publications.html %}
{% include career.html %}

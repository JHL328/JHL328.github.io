---
layout: academic
permalink: /
title: "Haolong Jia"
excerpt: "PhD student at Rutgers University, working on machine learning and reinforcement learning."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<div class="academic-grid">
  <aside class="profile" aria-label="Researcher profile">
    <figure class="portrait"><img src="{{ site.author.avatar | relative_url }}" alt="Portrait of Haolong Jia" width="1329" height="1772" fetchpriority="high"></figure>
    <div class="profile-identity">
      <h1 id="name">Haolong Jia</h1>
      <p class="position">PhD Student</p>
      <p class="institution">Rutgers University</p>
      <p class="location">{{ site.author.location }}</p>
    </div>
    <div class="profile-contact">
      <a class="email-link" href="mailto:{{ site.author.email }}">{% include profile-icons/email.svg %}{{ site.author.email }}</a>
      <div class="profile-links" aria-label="Academic and social profiles">
        <a href="{{ site.author.googlescholar | escape }}" target="_blank" rel="noopener noreferrer">{% include profile-brand.html src="/images/platforms/scholar.ico" %}Google Scholar <span class="external-arrow" aria-hidden="true">↗</span></a>
        <a href="{{ site.author.openreview | escape }}" target="_blank" rel="noopener noreferrer">{% include profile-brand.html src="/images/platforms/openreview.png" %}OpenReview <span class="external-arrow" aria-hidden="true">↗</span></a>
        <a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">{% include profile-brand.html src="/images/platforms/github.svg" %}GitHub <span class="external-arrow" aria-hidden="true">↗</span></a>
        <a href="https://x.com/{{ site.author.twitter }}" target="_blank" rel="noopener noreferrer">{% include profile-brand.html src="/images/platforms/twitter.svg" %}X / Twitter <span class="external-arrow" aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/" target="_blank" rel="noopener noreferrer">{% include profile-brand.html src="/images/platforms/linkedin.png" %}LinkedIn <span class="external-arrow" aria-hidden="true">↗</span></a>
      </div>
    </div>
  </aside>

  <div class="academic-content">
    <section id="about-me" class="about-section" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <p>I am a PhD student in Computer Science at <strong>Rutgers University</strong> and a member of <a href="https://hwang595.github.io/group/" target="_blank" rel="noopener noreferrer">RAISL</a>. My research focuses on <strong>machine learning</strong> and <strong>reinforcement learning</strong>, with the goal of developing intelligent agents that can reason, learn, and adapt in complex environments.</p>
      <p>I’m broadly interested in building AI systems that are <strong>sample-efficient and generalizable</strong>, drawing on deep reinforcement learning, multi-agent systems, and the theoretical foundations of learning algorithms.</p>
      <p class="collaboration-note">I’m open to academic collaborations and ML / RL internship opportunities. <a href="mailto:{{ site.author.email }}">Get in touch <span aria-hidden="true">↗</span></a></p>
    </section>

    <section id="research" class="interests-section" aria-labelledby="interests-title">
      <h2 id="interests-title">Research interests</h2>
      <ul class="research-topics">
        <li>Deep reinforcement learning</li>
        <li>Multi-agent systems</li>
        <li>Learning theory</li>
        <li>Efficient LLM training</li>
      </ul>
    </section>

    <section id="news" class="news-section" aria-labelledby="news-title">
      <span id="-news" class="legacy-anchor" aria-hidden="true"></span>
      <h2 id="news-title">News</h2>
      <div class="news-item"><time datetime="2025">2025</time><p>Started my PhD at <strong>Rutgers University</strong>.</p></div>
    </section>

    {% include publications.html %}

    <div id="background">
      {% include career.html %}
    </div>

    <section id="contact" class="contact-section" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>For research discussions, collaborations, or internship opportunities:<br><a class="email-link" href="mailto:{{ site.author.email }}">{{ site.author.email }} <span aria-hidden="true">↗</span></a></p>
    </section>
  </div>
</div>

{% comment %}
Unverified content from the original template is retained here for the owner to
complete. It is deliberately excluded from the generated page and navigation.

Date note: original News said Jan 2025; LinkedIn says Sep 2025. The preview
uses 2025 until the owner confirms the month.

Advisor: [your advisor's name]
Undergraduate degree: [your undergraduate institution]
Honors and Awards: [Year]: [Award name] — [Institution]
Education: [Year - Present], Ph.D. in [Department], Rutgers University, New Jersey, USA.
Education: [Year - Year], B.S. in [Major], [Undergraduate Institution].
Internships & Research Experience: [Year - Year], Research Intern, [Institution/Company].
The old Invited Talks navigation item had no corresponding content.

The earlier K2-V2 illustration (images/k2v2.svg) is retained in the repository,
but not displayed: its December 2024 date and unlabeled benchmark bars were
inconsistent with the paper. arXiv 2512.06201 was first submitted Dec 5, 2025,
and revised Sep 17, 2026. The overview graphic shows only the training stages.
{% endcomment %}

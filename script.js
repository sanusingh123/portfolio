@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
  --bg: #0b1120;
  --panel: #111c31;
  --panel2: #15233b;
  --text: #edf3ff;
  --muted: #a9b7cc;
  --accent: #56d6c2;
  --line: rgba(255,255,255,.1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
}

a {
  color: inherit;
  text-decoration: none;
}

.header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 8%;
  background: rgba(11,17,32,.92);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}

.logo {
  font: 700 1.8rem 'Space Grotesk', sans-serif;
}

.logo span, .accent {
  color: var(--accent);
}

.navbar {
  display: flex;
  gap: 25px;
}

.navbar a {
  font-size: .95rem;
  color: var(--muted);
  transition: .2s;
}

.navbar a:hover,
.navbar a.active {
  color: var(--accent);
}

.menu-toggle {
  display: none;
  background: none;
  border: 0;
  color: var(--text);
  font-size: 1.8rem;
}

.section {
  padding: 100px 8%;
  scroll-margin-top: 75px;
}

.home {
  min-height: calc(100vh - 75px);
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  align-items: center;
  gap: 55px;
}

.eyebrow {
  color: var(--accent);
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 14px;
}

.home h1 {
  font: 700 clamp(2.8rem,6vw,5rem)/1.08 'Space Grotesk', sans-serif;
  margin-bottom: 18px;
}

.home h2 {
  font: 600 clamp(1.25rem,2.6vw,1.8rem) 'Space Grotesk', sans-serif;
  margin-bottom: 22px;
}

.intro {
  max-width: 650px;
  color: var(--muted);
  font-size: 1.05rem;
}

.social-links {
  display: flex;
  gap: 13px;
  margin: 27px 0;
}

.social-links a {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  font-size: 1.35rem;
  transition: .2s;
}

.social-links a:hover {
  background: var(--accent);
  color: var(--bg);
  transform: translateY(-3px);
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 8px;
  background: var(--accent);
  color: #07131c;
  font-weight: 700;
  transition: .2s;
}

.btn:hover {
  transform: translateY(-3px);
}

.btn-outline {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--line);
}

.home-image-wrap {
  justify-self: center;
  width: min(340px,80%);
  aspect-ratio: 4/5;
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(145deg,var(--accent),#344b78);
  box-shadow: 0 25px 80px rgba(0,0,0,.35);
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 20px;
  display: block;
}

.section-heading {
  text-align: center;
  margin-bottom: 38px;
}

.section-heading h2 {
  font: 700 clamp(2rem,4vw,3rem) 'Space Grotesk', sans-serif;
}

.about-card,
.experience-card,
.contact-card {
  max-width: 900px;
  margin: auto;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 32px;
}

.about-card h3,
.experience-card h3 {
  font: 600 1.35rem 'Space Grotesk', sans-serif;
  margin-bottom: 14px;
}

.about-card p,
.experience-card p {
  color: var(--muted);
  margin-top: 10px;
}

.skills-grid,
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 18px;
}

.skill-card,
.project-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 25px;
  transition: .25s;
}

.skill-card:hover,
.project-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  background: var(--panel2);
}

.skill-card > i {
  font-size: 2rem;
  color: var(--accent);
}

.skill-card h3,
.project-card h3 {
  font: 600 1.15rem 'Space Grotesk', sans-serif;
  margin: 12px 0 8px;
}

.skill-card p,
.project-card p {
  color: var(--muted);
  font-size: .95rem;
}

.project-number {
  color: var(--accent);
}

.tags {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.tags span {
  font-size: .75rem;
  color: var(--accent);
  border: 1px solid rgba(86,214,194,.25);
  border-radius: 30px;
  padding: 4px 9px;
}

.experience-card {
  max-width: 900px;
}

.experience-card h3 {
  margin-bottom: 5px;
}

.contact-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.contact-card a {
  color: var(--muted);
  overflow-wrap: anywhere;
}

.contact-card a:hover {
  color: var(--accent);
}

.contact-card i {
  color: var(--accent);
  font-size: 1.2rem;
  margin-right: 8px;
}

.footer {
  padding: 25px 8%;
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--muted);
}

.footer a {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--accent);
  color: var(--bg);
  font-size: 1.3rem;
}

@media(max-width:900px) {
  .header { padding: 16px 5%; }
  .section { padding: 80px 5%; }

  .home {
    grid-template-columns: 1fr;
    gap: 45px;
    text-align: center;
    padding-top: 65px;
  }

  .intro { margin: auto; }
  .social-links,.hero-actions { justify-content: center; }

  .home-image-wrap {
    grid-row: 1;
    width: min(270px,70%);
  }

  .skills-grid,.projects-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media(max-width:650px) {
  .menu-toggle { display: block; }

  .navbar {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    padding: 18px 5%;
    background: #0b1120;
    flex-direction: column;
    gap: 14px;
  }

  .navbar.open { display: flex; }

  .skills-grid,.projects-grid,.contact-card {
    grid-template-columns: 1fr;
  }

  .section { padding: 70px 5%; }

  .about-card,.experience-card,.contact-card {
    padding: 23px;
  }

  .footer {
    padding: 20px 5%;
    font-size: .85rem;
  }
}

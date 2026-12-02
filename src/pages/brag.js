import React, { useMemo, useState } from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import Seo from '@components/head';
import { Layout } from '@components';

// Display order of themes. Entries with an unknown theme fall into "Other".
const THEMES = [
  'Platform & Architecture',
  'Reliability & Incidents',
  'Cost & Efficiency',
  'Delivery & Automation',
  'Data & Analytics',
  'Leadership & Mentoring',
  'Learning & Community',
];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const StyledMain = styled.main`
  max-width: 1300px;
  counter-reset: section;

  & > section {
    padding: 40px 0;
  }

  /* Highlights use the full width; the timeline keeps a readable line length */
  & > .timeline {
    max-width: 700px;
    margin-left: 0;
  }

  & > header {
    margin-bottom: 20px;

    .intro {
      max-width: 640px;
      margin-top: 20px;
      color: var(--slate);
    }
  }

  .body {
    color: var(--slate);
    font-size: var(--fz-lg);

    p {
      margin: 0 0 10px;
    }

    ul {
      ${({ theme }) => theme.mixins.fancyList};
    }
  }

  .skills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 14px;

    span {
      padding: 4px 10px;
      border: 1px solid var(--lightest-navy);
      border-radius: var(--border-radius);
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
    }
  }

  .when {
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
  }
`;

const StyledHighlights = styled.div`
  .key {
    position: relative;
    margin-bottom: 60px;
    padding: 40px 45px;
    border: 1px solid var(--green);
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    box-shadow: 0 10px 30px -15px var(--navy-shadow);

    @media (max-width: 768px) {
      padding: 35px 25px 25px;
    }

    .when {
      margin: 0 0 12px;
    }

    /* Same green-block, navy-text language as the timeline year */
    .sticker {
      position: absolute;
      top: -16px;
      right: 30px;
      padding: 8px 14px;
      border-radius: var(--border-radius);
      background-color: var(--green);
      box-shadow: 0 10px 20px -10px var(--navy-shadow);
      color: var(--navy);
      font-size: var(--fz-sm);
      font-weight: 700;
      transform: rotate(4deg);

      @media (max-width: 768px) {
        right: 15px;
      }
    }

    h3 {
      margin: 0 0 15px;
      color: var(--lightest-slate);
      font-size: clamp(28px, 4vw, 40px);
      line-height: 1.15;
    }

    .impact {
      margin: 0 0 15px;
      color: var(--lightest-slate);
      font-size: var(--fz-xl);
    }

    .impact,
    .body {
      max-width: 700px;
    }
  }

  .group + .group {
    margin-top: 50px;
  }

  .group h3 {
    margin: 0 0 20px;
    color: var(--lightest-slate);
    font-size: var(--fz-xxl);
  }

  ul {
    ${({ theme }) => theme.mixins.resetList};
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
    gap: 20px;
  }

  li {
    display: flex;
    flex-direction: column;
    padding: 1.75rem;
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    box-shadow: 0 10px 30px -15px var(--navy-shadow);

    .title {
      color: var(--lightest-slate);
      font-size: var(--fz-xl);
      font-weight: 600;
      line-height: 1.3;
    }

    .impact {
      margin-top: 8px;
      color: var(--slate);
      font-size: var(--fz-md);
    }

    .when {
      margin-top: auto;
      padding-top: 20px;
    }
  }
`;

const StyledFilters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0 40px;

  button {
    padding: 6px 12px;
    border: 1px solid var(--lightest-navy);
    border-radius: var(--border-radius);
    background: transparent;
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    cursor: pointer;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      border-color: var(--green);
      color: var(--green);
    }

    &.active {
      border-color: var(--green);
      background-color: var(--green-tint);
      color: var(--green);
    }
  }
`;

const StyledTimeline = styled.div`
  /* Year text takes the page colour, so it reads as cut out of the green block */
  .year {
    display: inline-block;
    margin: 60px 0 30px;
    padding: 0.08em 0.14em 0 0.1em;
    background-color: var(--green);
    color: var(--navy);
    font-size: clamp(80px, 18vw, 180px);
    font-weight: 700;
    line-height: 0.9;
    letter-spacing: -0.04em;
  }

  .month {
    position: relative;
    padding: 0 0 20px 30px;
    border-left: 2px solid var(--lightest-navy);

    &::before {
      content: '';
      position: absolute;
      left: -7px;
      top: 18px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: var(--green);
    }

    h4 {
      display: inline-block;
      margin: 0 0 20px;
      padding: 4px 14px;
      border-radius: var(--border-radius);
      background-color: var(--green-tint);
      color: var(--green);
      font-size: clamp(24px, 4vw, var(--fz-heading));
      font-weight: 600;
      line-height: 1.2;
    }
  }

  article {
    margin-bottom: 30px;

    &.highlight {
      padding: 30px 35px;
      border-radius: var(--border-radius);
      background-color: var(--light-navy);
      box-shadow: 0 10px 30px -15px var(--navy-shadow);

      @media (max-width: 768px) {
        padding: 20px;
      }

      h5 {
        font-size: clamp(22px, 3vw, 28px);
      }
    }

    h5 {
      margin: 0;
      color: var(--lightest-slate);
      font-size: var(--fz-xl);
      line-height: 1.3;

      .star {
        margin-left: 8px;
        color: var(--green);
        font-size: var(--fz-md);
      }
    }

    .meta {
      margin: 6px 0 10px;
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
    }

    .impact {
      margin: 0 0 8px;
      color: var(--lightest-slate);
    }
  }

  .empty {
    color: var(--slate);
  }
`;

const monthLabel = date => {
  const d = new Date(date);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const BragPage = ({ location, data }) => {
  const entries = data.allMarkdownRemark.nodes.map(n => ({
    ...n.frontmatter,
    highlight: n.frontmatter.highlight || n.frontmatter.key_highlight,
    html: n.html,
    id: n.id,
  }));
  // Only one entry gets the feature tile: the most recent with key_highlight: true.
  const keyHighlight = entries.find(e => e.key_highlight);
  const [skill, setSkill] = useState(null);

  const allSkills = useMemo(() => {
    const counts = {};
    entries.forEach(e => (e.skills || []).forEach(s => (counts[s] = (counts[s] || 0) + 1)));
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  }, [entries]);

  const highlightsByTheme = useMemo(() => {
    const groups = {};
    entries
      .filter(e => e.highlight && e !== keyHighlight)
      .forEach(e => {
        const t = THEMES.includes(e.theme) ? e.theme : 'Other';
        (groups[t] = groups[t] || []).push(e);
      });
    return [...THEMES, 'Other'].filter(t => groups[t]).map(t => [t, groups[t]]);
  }, [entries, keyHighlight]);

  const timeline = useMemo(() => {
    const filtered = skill ? entries.filter(e => (e.skills || []).includes(skill)) : entries;
    const years = [];
    filtered.forEach(e => {
      const d = new Date(e.date);
      const y = d.getUTCFullYear();
      const m = d.getUTCMonth();
      let year = years.find(x => x.year === y);
      if (!year) {
        year = { year: y, months: [] };
        years.push(year);
      }
      let month = year.months.find(x => x.month === m);
      if (!month) {
        month = { month: m, label: MONTHS[m], items: [] };
        year.months.push(month);
      }
      month.items.push(e);
    });
    return years;
  }, [entries, skill]);

  return (
    <Layout location={location}>
      <StyledMain>
        <header>
          <h1 className="big-heading">Brag Document</h1>
          <p className="subtitle">The work I&apos;m proud of, updated monthly</p>
          <p className="intro">
            A running log of what I&apos;ve shipped, fixed, and helped others with — inspired by{' '}
            <a href="https://jvns.ca/blog/brag-documents/">Julia Evans&apos; brag documents</a>.
            Highlights are grouped by theme; the full timeline is below.
          </p>
        </header>

        {(keyHighlight || highlightsByTheme.length > 0) && (
          <section>
            <h2 className="numbered-heading">Highlights</h2>
            <StyledHighlights>
              {keyHighlight && (
                <article className="key">
                  <span className="sticker">Highlight of the Year</span>
                  <p className="when">
                    {monthLabel(keyHighlight.date)}
                    {keyHighlight.theme && ` / ${keyHighlight.theme}`}
                  </p>
                  <h3>{keyHighlight.title}</h3>
                  {keyHighlight.impact && <p className="impact">{keyHighlight.impact}</p>}
                  <div className="body" dangerouslySetInnerHTML={{ __html: keyHighlight.html }} />
                  {keyHighlight.skills?.length > 0 && (
                    <div className="skills">
                      {keyHighlight.skills.map(s => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                  )}
                </article>
              )}
              {highlightsByTheme.map(([theme, items]) => (
                <div className="group" key={theme}>
                  <h3>{theme}</h3>
                  <ul>
                    {items.map(e => (
                      <li key={e.id}>
                        <div className="title">{e.title}</div>
                        {e.impact && <div className="impact">{e.impact}</div>}
                        <div className="when">{monthLabel(e.date)}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </StyledHighlights>
          </section>
        )}

        <section className="timeline">
          <h2 className="numbered-heading">Timeline</h2>

          {allSkills.length > 0 && (
            <StyledFilters role="group" aria-label="Filter by skill">
              <button
                type="button"
                className={skill === null ? 'active' : ''}
                aria-pressed={skill === null}
                onClick={() => setSkill(null)}>
                All
              </button>
              {allSkills.map(s => (
                <button
                  type="button"
                  key={s}
                  className={skill === s ? 'active' : ''}
                  aria-pressed={skill === s}
                  onClick={() => setSkill(skill === s ? null : s)}>
                  {s}
                </button>
              ))}
            </StyledFilters>
          )}

          <StyledTimeline>
            {timeline.length === 0 && <p className="empty">Nothing here yet — check back soon.</p>}
            {timeline.map(y => (
              <div key={y.year}>
                <h3 className="year">{y.year}</h3>
                {y.months.map(m => (
                  <div className="month" key={m.month}>
                    <h4>{m.label}</h4>
                    {m.items.map(e => (
                      <article key={e.id} className={e.highlight ? 'highlight' : undefined}>
                        <h5>
                          {e.title}
                          {e.highlight && (
                            <span className="star" aria-label="Highlight">
                              ★
                            </span>
                          )}
                        </h5>
                        {e.theme && <div className="meta">{e.theme}</div>}
                        {e.impact && <p className="impact">{e.impact}</p>}
                        <div className="body" dangerouslySetInnerHTML={{ __html: e.html }} />
                        {e.skills?.length > 0 && (
                          <div className="skills">
                            {e.skills.map(s => (
                              <span key={s}>{s}</span>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </StyledTimeline>
        </section>
      </StyledMain>
    </Layout>
  );
};

BragPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
};

export default BragPage;

// No Head.propTypes: Gatsby strips Head from the page bundle, so the assignment would throw.
/* eslint-disable react/prop-types */
export const Head = ({ location }) => (
  <Seo
    title="Brag Document"
    description="A running log of Lloyd Armstrong's engineering achievements, updated monthly."
    pathname={location.pathname}
  />
);
/* eslint-enable react/prop-types */

export const pageQuery = graphql`
  {
    allMarkdownRemark(
      filter: {
        fileAbsolutePath: { regex: "/content/brag/" }
        frontmatter: { draft: { ne: true } }
      }
      sort: [{ frontmatter: { date: DESC } }, { frontmatter: { title: ASC } }]
    ) {
      nodes {
        id
        html
        frontmatter {
          date
          title
          impact
          theme
          skills
          highlight
          key_highlight
        }
      }
    }
  }
`;

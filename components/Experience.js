'use client';

import styled from 'styled-components';

const Wrapper = styled.section`
  padding: 6rem 2rem;
  background: rgba(18, 12, 38, 0.45);
  border-top: 1px solid rgba(255, 159, 252, 0.18);
  border-bottom: 1px solid rgba(255, 159, 252, 0.18);

  @media (max-width: 600px) {
    padding: 4rem 1.25rem;
  }
`;

const Inner = styled.div`
  width: min(1120px, 92vw);
  margin: 0 auto;
`;

const SectionLabel = styled.p`
  color: #FF9FFC;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800;
  color: #f8fafc;
  margin-bottom: 3rem;
  font-family: var(--font-display), sans-serif;

  span {
    background: linear-gradient(90deg, #FF9FFC, #B497CF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ColTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: #B497CF;
  margin-bottom: 1.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Timeline = styled.div`
  position: relative;
  padding-left: 1.5rem;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 2px;
    height: 100%;
    background: linear-gradient(180deg, #FF9FFC, #5227FF, transparent);
  }
`;

const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 2.5rem;

  &::before {
    content: '';
    position: absolute;
    top: 6px;
    left: -1.5rem;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF9FFC, #5227FF);
    transform: translateX(-4px);
    box-shadow: 0 0 10px rgba(255, 159, 252, 0.5);
  }
`;

const ItemPeriod = styled.span`
  display: inline-block;
  padding: 0.2rem 0.9rem;
  background: rgba(255, 159, 252, 0.12);
  border: 1px solid rgba(255, 159, 252, 0.28);
  color: #FF9FFC;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
`;

const ItemTitle = styled.h4`
  color: #f8fafc;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
`;

const ItemOrg = styled.p`
  color: #B497CF;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.5rem;

  a {
    color: inherit;
    text-decoration: none;
    transition: opacity 0.2s;
    &:hover {
      text-decoration: underline;
      opacity: 0.9;
    }
  }
`;

const ItemDesc = styled.p`
  color: #cbd5e1;
  font-size: 0.88rem;
  line-height: 1.7;
`;

const CertiBadge = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.6rem;
  color: #FF9FFC;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  border: 1px solid rgba(255, 159, 252, 0.3);
  background: rgba(255, 159, 252, 0.1);
  padding: 0.3rem 0.85rem;
  border-radius: 50px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 159, 252, 0.22);
    border-color: #FF9FFC;
    transform: translateY(-1px);
  }
`;

const experiences = [
  {
    period: 'Achievement',
    title: 'UGSF Student Contributor',
    org: 'Departmental Digital Initiatives',
    desc: 'Contributing to departmental digital initiatives through website development, maintenance, and technical support for faculty.',
  },
  {
    period: 'Ongoing',
    title: '210+ Coding Problems Solved',
    org: 'LeetCode, GeeksforGeeks & HackerRank',
    desc: 'Solved 210+ coding problems across LeetCode, GeeksforGeeks, and HackerRank, demonstrating strong proficiency in Data Structures & Algorithms, Problem Solving, C, and C++.',
  },
  {
    period: '2025',
    title: 'Data Structure and Algorithms using Java',
    org: 'NPTEL Online Certification, IIT Kharagpur',
    link: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS148S951400112',
    desc: 'Roll No: NPTEL25CS148S951400112. Comprehensive certification covering algorithm design, asymptotic evaluation, and core data structure implementations.',
  },
  {
    period: 'Certification',
    title: 'Foundations of Data Structures and Algorithm Analysis',
    org: 'Coursera',
    desc: 'Completed specialized coursework focusing on linear & non-linear data structures, graph algorithms, trees, sorting techniques, and complexity analysis.',
  },
];

const educationAndInternships = [
  {
    period: 'Internship · Cybersecurity',
    title: 'Cybersecurity Intern',
    org: 'CodeAlpha',
    desc: 'Completed a cybersecurity internship at CodeAlpha, gaining practical exposure to cybersecurity concepts and security assessment practices, exploring security tools and vulnerabilities, and strengthening technical problem-solving.',
  },
  {
    period: '2024 – 2028 (Expected)',
    title: 'B.Tech in Information Technology',
    org: 'CHARUSAT, Gujarat',
    desc: 'Undergraduate degree focusing on Data Structures & Algorithms, Database Management Systems (DBMS), OOP, Web Technologies, and REST APIs. CGPA: 7.78.',
  },
  {
    period: '2024',
    title: 'Higher Secondary Certificate (Class XII)',
    org: 'Gujarat State Board',
    desc: 'Completed higher secondary education with a strong scientific and mathematical foundation. Percentage: 86.15%.',
  },
  {
    period: '2022',
    title: 'Secondary School Certificate (Class X)',
    org: 'Gujarat State Board',
    desc: 'Completed secondary school certificate with academic distinction. Percentage: 89.15%.',
  },
];

export default function Experience() {
  return (
    <Wrapper id="experience" className="reveal">
      <Inner>
        <SectionLabel>My journey</SectionLabel>
        <SectionTitle>
          Experience, Education &amp; <span>Achievements</span>
        </SectionTitle>
        <TwoCol>
          <div>
            <ColTitle>💼 Internship &amp; Education</ColTitle>
            <Timeline>
              {educationAndInternships.map((e) => (
                <TimelineItem key={e.title}>
                  <ItemPeriod>{e.period}</ItemPeriod>
                  <ItemTitle>{e.title}</ItemTitle>
                  <ItemOrg>{e.org}</ItemOrg>
                  <ItemDesc>{e.desc}</ItemDesc>
                </TimelineItem>
              ))}
            </Timeline>
          </div>
          <div>
            <ColTitle>🏆 Achievements &amp; Certifications</ColTitle>
            <Timeline>
              {experiences.map((e) => (
                <TimelineItem key={e.title}>
                  <ItemPeriod>{e.period}</ItemPeriod>
                  <ItemTitle>{e.title}</ItemTitle>
                  <ItemOrg>
                    {e.link ? (
                      <a href={e.link} target="_blank" rel="noopener noreferrer">
                        {e.org} ↗
                      </a>
                    ) : (
                      e.org
                    )}
                  </ItemOrg>
                  <ItemDesc>{e.desc}</ItemDesc>
                  {e.link && (
                    <CertiBadge href={e.link} target="_blank" rel="noopener noreferrer">
                      Verify Certificate ↗
                    </CertiBadge>
                  )}
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        </TwoCol>
      </Inner>
    </Wrapper>
  );
}

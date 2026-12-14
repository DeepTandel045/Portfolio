'use client';

import styled from 'styled-components';
import ProfileCard from './ProfileCard';

const Section = styled.section`
  padding: 6rem 2rem;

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

  @media (max-width: 600px) {
    margin-bottom: 2rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
`;

const AvatarRing = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 22px;
  background: linear-gradient(135deg, #5227FF, #FF9FFC);
  padding: 3px;
`;

const AvatarInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 20px;
  background: #152527;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;

  strong {
    font-size: 1.05rem;
    color: #f8fafc;
  }

  p {
    color: #cbd5e1;
    font-size: 0.9rem;
  }
`;

const DecoCircle = styled.div`
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(82, 39, 255, 0.5), rgba(255, 159, 252, 0.5));
  top: -10px;
  right: -10px;
  z-index: -1;
`;

const TextBlock = styled.div``;

const Bio = styled.p`
  color: #cbd5e1;
  font-size: 1.05rem;
  line-height: 1.9;
  margin-bottom: 1.5rem;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: #152527;
  backdrop-filter: blur(12px);
  padding: 1rem 1.1rem;

  h4 {
    color: #f8fafc;
    margin-bottom: 0.35rem;
    font-size: 0.95rem;
  }

  p {
    color: #cbd5e1;
    font-size: 0.87rem;
    line-height: 1.6;
  }
`;

const Stats = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 2rem;

  @media (max-width: 480px) {
    justify-content: space-between;
    gap: 1rem;
  }
`;

const StatItem = styled.div`
  text-align: center;

  h3 {
    font-size: 2rem;
    font-weight: 800;
    color: #f8fafc;
  }

  p {
    color: #cbd5e1;
    font-size: 0.85rem;
    margin-top: 0.2rem;
  }
`;

const ResumeBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
  padding: 0.75rem 1.8rem;
  background: #152527;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s, background-color 0.2s, border-color 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);

  &:hover {
    transform: translateY(-2px);
    background: #1e3538;
    border-color: rgba(255, 255, 255, 0.45);
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

export default function About() {
  return (
    <Section id="about" className="reveal">
      <Inner>
        <SectionLabel>Get to know me</SectionLabel>
        <SectionTitle>
          About <span>Me</span>
        </SectionTitle>
        <Grid>
          <ImageWrapper>
            <ProfileCard
              avatarUrl="/profile.jpg"
              name="Deep Tandel"
              title="IT Undergraduate & Full-Stack Developer"
              handle="DeepTandel045"
              status="Available for Hire"
              showUserInfo={true}
              enableTilt={true}
              behindGlowEnabled={true}
              behindGlowColor="rgba(82, 39, 255, 0.65)"
            />
          </ImageWrapper>
          <TextBlock>
            <Bio>
              Information Technology undergraduate at CHARUSAT with hands-on experience in C++, Python, full-stack web development, databases, REST APIs, and AI-powered applications.
            </Bio>
            <Bio>
              Developer of <strong>FoodLens</strong>, a full-stack food intelligence platform integrating barcode-based product identification, OCR label extraction, external APIs, and AI explanations. Strong foundation in Data Structures &amp; Algorithms, DBMS, OOP, and problem solving.
            </Bio>
            <InfoGrid>
              <InfoCard>
                <h4>Education</h4>
                <p>B.Tech in IT at CHARUSAT, Gujarat (2024 – 2028 Expected, CGPA: 7.78).</p>
              </InfoCard>
              <InfoCard>
                <h4>Experience &amp; Roles</h4>
                <p>Cybersecurity Intern at CodeAlpha &amp; UGSF Student Contributor; Full-Stack Web Dev, DBMS &amp; DSA.</p>
              </InfoCard>
            </InfoGrid>
            <Stats>
              <StatItem>
                <h3>210+</h3>
                <p>DSA Problems Solved</p>
              </StatItem>
              <StatItem>
                <h3>7.78</h3>
                <p>CGPA (CHARUSAT)</p>
              </StatItem>
              <StatItem>
                <h3>3+</h3>
                <p>Featured Projects</p>
              </StatItem>
            </Stats>
            <ResumeBtn href="/resume.pdf?v=20261214-2" download="Deep_Tandel_Resume.pdf" rel="noopener noreferrer">
              Download Resume
            </ResumeBtn>
          </TextBlock>
        </Grid>
      </Inner>
    </Section>
  );
}

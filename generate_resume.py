import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

# Register TrueType fonts for native Unicode support and exact styling
font_dir = r"C:\Windows\Fonts"
times_regular = os.path.join(font_dir, "times.ttf")
times_bold = os.path.join(font_dir, "timesbd.ttf")
times_italic = os.path.join(font_dir, "timesi.ttf")
times_bold_italic = os.path.join(font_dir, "timesbi.ttf")

pdfmetrics.registerFont(TTFont("TimesNewRoman", times_regular))
pdfmetrics.registerFont(TTFont("TimesNewRoman-Bold", times_bold))
pdfmetrics.registerFont(TTFont("TimesNewRoman-Italic", times_italic))
pdfmetrics.registerFont(TTFont("TimesNewRoman-BoldItalic", times_bold_italic))
pdfmetrics.registerFontFamily(
    "TimesNewRoman",
    normal="TimesNewRoman",
    bold="TimesNewRoman-Bold",
    italic="TimesNewRoman-Italic",
    boldItalic="TimesNewRoman-BoldItalic",
)


class PageTracker(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.page_count = 0

    def showPage(self):
        self.page_count += 1
        super().showPage()


def generate_pdf(output_path):
    margin = 36  # 0.5 in
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=26,
        bottomMargin=24,
    )

    usable_width = letter[0] - 2 * margin
    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        'DocName',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=20,
        leading=22,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#000000'),
    )

    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=9.2,
        leading=12,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#111111'),
    )

    section_heading_style = ParagraphStyle(
        'DocSectionHeading',
        parent=styles['Normal'],
        fontName='TimesNewRoman-Bold',
        fontSize=10.5,
        leading=12,
        textColor=colors.HexColor('#000000'),
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=9.0,
        leading=11.3,
        alignment=TA_JUSTIFY,
        textColor=colors.HexColor('#111111'),
    )

    edu_style = ParagraphStyle(
        'DocEdu',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=9.0,
        leading=11.0,
        alignment=TA_LEFT,
        textColor=colors.HexColor('#111111'),
    )

    sub_italic_style = ParagraphStyle(
        'DocSubItalic',
        parent=styles['Normal'],
        fontName='TimesNewRoman-Italic',
        fontSize=8.8,
        leading=10.8,
        alignment=TA_LEFT,
        textColor=colors.HexColor('#111111'),
    )

    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=8.9,
        leading=11.1,
        alignment=TA_LEFT,
        leftIndent=12,
        firstLineIndent=-12,
        textColor=colors.HexColor('#111111'),
    )

    skill_line_style = ParagraphStyle(
        'DocSkillLine',
        parent=styles['Normal'],
        fontName='TimesNewRoman',
        fontSize=9.0,
        leading=11.4,
        alignment=TA_LEFT,
        textColor=colors.HexColor('#111111'),
    )

    story = []

    # 1. Header
    story.append(Paragraph("<b>Deep Tandel</b>", name_style))
    story.append(Spacer(1, 3))

    contact_line1 = (
        'Valsad, Gujarat, India &nbsp;|&nbsp; '
        '<a href="tel:+918128196106" color="#111111">+91 8128196106</a> &nbsp;|&nbsp; '
        '<a href="mailto:tandeldeep6106@gmail.com" color="#111111">tandeldeep6106@gmail.com</a>'
    )
    story.append(Paragraph(contact_line1, contact_style))
    story.append(Spacer(1, 1.5))

    links_line = (
        '<a href="https://github.com/DeepTandel045" color="#111111">GitHub</a> &nbsp;|&nbsp; '
        '<a href="https://www.linkedin.com/in/deep-tandel-63079a320/" color="#111111">LinkedIn</a> &nbsp;|&nbsp; '
        '<a href="https://deeptandel.dev" color="#111111">Portfolio</a> &nbsp;|&nbsp; '
        '<a href="https://leetcode.com/u/Tandel_Deep_45/" color="#111111">LeetCode</a>'
    )
    story.append(Paragraph(links_line, contact_style))
    story.append(Spacer(1, 4))

    def add_section_header(title):
        story.append(Spacer(1, 4))
        story.append(Paragraph(f"<b>{title}</b>", section_heading_style))
        story.append(Spacer(1, 1))
        story.append(HRFlowable(
            width="100%", thickness=0.6, color=colors.HexColor('#333333'),
            spaceBefore=0, spaceAfter=3
        ))

    # 2. Professional Summary
    add_section_header("Professional Summary")
    summary_text = (
        "Information Technology undergraduate at CHARUSAT with hands-on experience in C++, Python, "
        "full-stack web development, databases, REST APIs, and AI-powered applications. Developed FoodLens, "
        "a full-stack food intelligence platform integrating barcode-based product identification, OCR, "
        "external APIs, personalized analysis, and AI-generated explanations. Strong foundation in DSA, "
        "DBMS, OOP, and problem solving."
    )
    story.append(Paragraph(summary_text, body_style))

    # 3. Education
    add_section_header("Education")
    edu_data = [
        [
            Paragraph("<b>B.Tech in Information Technology — CHARUSAT, Gujarat</b>", edu_style),
            Paragraph("2024 – 2028 (Expected)", ParagraphStyle('R1', parent=edu_style, alignment=TA_RIGHT))
        ],
        [
            Paragraph("<i>CGPA: 7.78</i>", sub_italic_style),
            Paragraph("", edu_style)
        ],
        [
            Paragraph("<b>Higher Secondary Certificate (Class XII) — Gujarat State Board</b>", edu_style),
            Paragraph("2024", ParagraphStyle('R2', parent=edu_style, alignment=TA_RIGHT))
        ],
        [
            Paragraph("<i>Percentage: 86.15%</i>", sub_italic_style),
            Paragraph("", edu_style)
        ],
        [
            Paragraph("<b>Secondary School Certificate (Class X) — Gujarat State Board</b>", edu_style),
            Paragraph("2022", ParagraphStyle('R3', parent=edu_style, alignment=TA_RIGHT))
        ],
        [
            Paragraph("<i>Percentage: 89.15%</i>", sub_italic_style),
            Paragraph("", edu_style)
        ]
    ]

    t_edu = Table(edu_data, colWidths=[usable_width * 0.74, usable_width * 0.26])
    t_edu.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
        ('TOPPADDING', (0, 0), (-1, -1), 0.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(t_edu)

    # 4. Projects
    add_section_header("Projects")

    projects_data = [
        (
            "FoodLens — AI-Powered Food Intelligence Platform",
            "Tech Stack: React, FastAPI, Python, OCR, OpenCV, MySQL",
            [
                "Built to help users make informed food choices by analyzing packaged food through barcode scanning, OCR-based label extraction, and nutritional analysis.",
                "Developed a full-stack application using React, FastAPI, databases, Open Food Facts API, and AI-powered explanations with personalized recommendations.",
                "Gained practical experience in API integration, OCR, computer vision, backend development, database management, and AI-assisted application development.",
            ]
        ),
        (
            "Yuvalay — Youth Community Platform",
            "Tech Stack: Laravel, PHP, MySQL, HTML, CSS, JavaScript",
            [
                "Developed a community-focused platform for young people to connect, learn, create, explore opportunities, and participate in cultural activities.",
                "Built a semi-dynamic website using Laravel, PHP, and MySQL, focusing on website structure, interface design, and content organization.",
                "Gained practical experience in PHP development, Laravel framework, database integration, website architecture, and user experience design.",
            ]
        ),
        (
            "LearnDB — Interactive Database Learning Platform",
            "Tech Stack: React, Vite, JavaScript, SQL",
            [
                "Developed an interactive learning platform to help students understand database concepts and practice SQL through structured learning resources.",
                "Worked on a React-based frontend using Vite, focusing on interactive learning resources, reusable components, and user-friendly navigation.",
                "Gained practical experience in React development, component-based architecture, SQL concepts, frontend integration, and educational application design.",
            ]
        ),
    ]

    for idx, (title, stack, points) in enumerate(projects_data):
        if idx > 0:
            story.append(Spacer(1, 3))
        story.append(Paragraph(f"<b>{title}</b>", edu_style))
        story.append(Paragraph(f"<i>{stack}</i>", sub_italic_style))
        story.append(Spacer(1, 1))
        for pt in points:
            story.append(Paragraph(f"• {pt}", bullet_style))

    # 5. Internship Experience
    add_section_header("Internship Experience")
    story.append(Paragraph("<b>Cybersecurity Intern — CodeAlpha</b>", edu_style))
    story.append(Paragraph("<i>Domain: Cybersecurity</i>", sub_italic_style))
    story.append(Spacer(1, 1))
    internship_points = [
        "Completed a cybersecurity internship at CodeAlpha, gaining practical exposure to cybersecurity concepts and security assessment practices.",
        "Explored cybersecurity techniques and security tools to understand vulnerabilities and common security challenges.",
        "Strengthened understanding of cybersecurity fundamentals, security awareness, and technical problem-solving through internship activities.",
    ]
    for pt in internship_points:
        story.append(Paragraph(f"• {pt}", bullet_style))

    # 6. Technical Skills
    add_section_header("Technical Skills")
    skills = [
        ("Programming Languages", "C, C++"),
        ("Core Concepts", "Data Structures & Algorithms, Object-Oriented Programming, DBMS"),
        ("Tools", "Git, GitHub, VS Code"),
        ("Other Skills", "Problem Solving, API Integration, Database Design, Web Development, UI/UX Design"),
    ]
    for cat, items in skills:
        story.append(Paragraph(f"<b>{cat}:</b> {items}", skill_line_style))

    # 7. Achievements
    add_section_header("Achievements")
    story.append(Paragraph(
        "• <b>UGSF Student Contributor:</b> Contributing to departmental digital initiatives through website development, maintenance, and technical support for faculty.",
        bullet_style
    ))
    story.append(Paragraph(
        "• Solved 210+ coding problems across LeetCode, GeeksforGeeks, and HackerRank.",
        bullet_style
    ))

    doc.build(story, canvasmaker=PageTracker)
    print(f"Generated {output_path} successfully!")


if __name__ == '__main__':
    generate_pdf('public/resume.pdf')

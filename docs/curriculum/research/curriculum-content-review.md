# Curriculum content review — what the website may state

**Review date:** 2026-12-01
**Authority:** see `docs/curriculum/kicd/README.md` for source register S1–S10.
**Rule:** anything not in the verified column is either a clearly school-specific
programme or is marked for management confirmation.

## 1. Verified academic structure

| Stage in school | Grades | Status |
|---|---|---|
| Playgroup | Playgroup | **School early-childhood programme. Not an official CBC grade.** KICD's first formal level is Pre-Primary (S4). |
| Early Childhood / Pre-Primary | PP1, PP2 | Official KICD designs exist as separate documents (S5). |
| Lower Primary | 1, 2, 3 | Official KICD Grade 1–3 design library (S6). |
| Upper Primary | 4, 5, 6 | Separate official KICD designs per grade (S7). |
| Junior School | 7, 8, 9 | Separate official KICD designs per grade (S8). |

The KICD "Regular Curriculum Designs" page (S4) is the structural authority:
Pre-Primary → Primary (Lower 1–3, Upper 4–6) → Junior School 7–9 → Senior
School 10–12. Our school currently offers through Grade 9 only.

## 2. Learning areas by grade (verbatim from KICD page HTML)

### Lower Primary (Grades 1–3, combined list — S6)
English; Kiswahili; Mathematical Activities; Environmental Activities; Creative
Activities; Christian Religious Education; Hindu Religious Education; Islamic
Religious Education; Indigenous Languages.

### Upper Primary (S7)
Grades 4, 5 and 6 each list: English; Kiswahili; Mathematics; Science and
Technology; Agriculture; Social Studies; Creative Arts; Christian Religious
Education; Hindu Religious Education; Islamic Religious Education; Arabic;
French; German; Indigenous Language; Mandarin.

### Junior School (S8)
Grades 7 and 8 each list: English; Kiswahili; Mathematics; Integrated Science;
Social Studies; Agriculture; Pre-Technical Studies; Creative Arts and Sports;
Christian Religious Education; Hindu Religious Education; Islamic Religious
Education; Arabic; French; German; Indigenous Language; Mandarin.

Grade 9 lists the same areas **except Christian Religious Education**, which is
absent from the KICD page HTML. This must not be turned into an invented rule;
the website presents it as "learning areas listed by KICD" and flags it for
confirmation.

### Pre-Primary (S5)
KICD provides separate PP1 and PP2 curriculum design readers. The public page
does not render a learning-area list that could be extracted, so the website
does **not** publish an official PP1/PP2 learning-area list. It describes the
school's early-years approach in school-specific wording instead.

## 3. Core competencies (BECF 2017)

Communication and Collaboration · Self-efficacy · Critical Thinking and Problem
Solving · Creativity and Imagination · Citizenship · Digital Literacy ·
Learning to Learn.

These are used on the Academics page as "the seven core competencies in Kenya's
Basic Education Curriculum Framework". They are not attributed to the school.

## 4. Values (BECF 2017, citing the Constitution of Kenya 2010)

Responsibility · Respect · Excellence · Care and compassion · Understanding and
tolerance · Honesty and trustworthiness · Trust · Being ethical.

## 5. General learning outcomes

The BECF frames basic education outcomes as developing engaged, empowered and
ethical citizens who can apply knowledge and skills in real-life situations.
The school website summarises this in original wording; it does not reproduce
full curriculum text or claim specific assessment rules.

## 6. School enrichment programmes — not official CBC learning areas

### Computer lessons (Glorious)
Offered to **all learners from Grade 1 to Grade 9**. The school programme
covers computer fundamentals, digital literacy, hardware and software, basic
operations, keyboard and mouse skills, word processing, presentations, internet
safety, responsible technology use and age-appropriate practical activities.

Official-profile distinction: BECF states computer technology skills are
integrated across learning areas and lists Digital Literacy as a core
competency; KICD Junior School pages list Pre-Technical Studies. No standalone
"Computer Studies" learning area was verified. The website must describe
Computer lessons as a **Glorious enrichment programme**, not an official CBC
subject.

### German language (Glorious)
Offered to **all learners from Grade 1 to Grade 9**. The school programme
covers German vocabulary, greetings and introductions, listening and speaking,
pronunciation, reading, basic writing and everyday communication, with
age-appropriate language learning.

Official-profile distinction: KICD publishes German curriculum designs for
Grades 4–6 (S7) and 7–9 (S8). No German design was verified for Grades 1–3 or
Pre-Primary. The school programme must therefore be described as enrichment for
Grades 1–9, with the KICD design note limited to Grades 4–9.

### Other school programmes
Glorious German Trip and Free Fun Day are school activities, not curriculum
requirements. No dates or itineraries are published.

## 7. Differences — official curriculum vs Glorious offerings

| Item | Official CBC | Glorious website wording |
|---|---|---|
| Playgroup | Not a CBC grade | "School early-childhood programme" |
| Computer lessons | Digital Literacy is a core competency; computer skills integrated across areas; no standalone subject verified | "School enrichment programme for Grades 1–9" |
| German | KICD designs verified for Grades 4–9 only | "School enrichment for Grades 1–9; KICD designs exist for Grades 4–9" |
| Learning areas | Listed per grade from KICD pages | Listed verbatim with KICD link; PP1/PP2 list omitted pending verification |

## 8. Content decisions for implementation

- The exact sentence **"Computer and German lessons are offered to all learners from Grade 1 to Grade 9."** appears on the Academics page, both programme pages and the homepage enrichment section.
- The Academics page carries an "Official KICD references" section with links S2–S9 and a "Curriculum information reviewed: 1 December 2026" date.
- Curriculum descriptions that change over time (programme descriptions, learning-area notes, review date, objectives, activities) are stored in Supabase and editable by authorised administrators, with typed static defaults as fallback.
- No full KICD curriculum document text is reproduced on the school website.

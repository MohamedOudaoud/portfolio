# Content

## Projects

Each project is a folder in `content/projects/` with one MDX file per language:

```
content/projects/
└─ my-project/        ← the slug: lowercase kebab-case, used in the URL
   ├─ en.mdx
   └─ fr.mdx
```

Both files are required. The build fails if a language is missing or the frontmatter is invalid, and the error names the file and the field.

### Frontmatter

```yaml
---
title: "Booking platform"
summary: "One or two sentences for the card and the page description (max 220 characters)."
date: "2026-06" # YYYY-MM or YYYY-MM-DD: when it was finished or last worked on
role: "Full-stack developer, team of 4"
context: school # school | personal | internship | hackathon | freelance
stack: ["Spring Boot", "PostgreSQL", "React"]
featured: true # shown on the home page
order: 1 # lower comes first; ties are sorted by most recent date
cover: "/images/projects/my-project/cover.png" # optional, file in public/
repo: "https://github.com/..." # optional
demo: "https://..." # optional
---
```

Unknown keys are rejected, so a typo such as `feautred` fails the build instead of being ignored. Keep `date`, `context`, `stack`, `featured`, `order`, `repo` and `demo` identical in both languages; translate the rest.

### Body

Follow the same sections in every project:

1. Context
2. Problem
3. My role
4. Stack
5. Features
6. Hardest challenge
7. Result

Markdown with GitHub extensions (tables, task lists, autolinks) is supported. Code blocks are highlighted; add a file name with ` ```java title="BookingService.java" `. Links starting with `/` stay in the current language. JavaScript expressions (`{...}`) are not evaluated.

### Images

Put images in `public/images/projects/<slug>/` and reference them from the root, e.g. `/images/projects/my-project/cover.png`.

## Other content

Profile, experience, skills, education and certifications are typed data in `src/content/*.ts`, with an `en` and a `fr` entry each. TypeScript reports an error if one language is missing.

## CV

The "Download CV" buttons serve a static PDF per language:

```
public/cv/cv-en.pdf   → saved as Mohamed-Oudaoud-CV-EN.pdf
public/cv/cv-fr.pdf   → saved as Mohamed-Oudaoud-CV-FR.pdf
```

The files in the repo are placeholders. Replace them with your real CVs under the same names; nothing else needs to change.

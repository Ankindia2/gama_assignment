# Aarav Sharma GEMMA Student Portfolio

This project is a clean, responsive student portfolio website for a GEMMA/GEMA Club assignment. It uses realistic dummy content for Aarav Sharma and includes every required section from the assignment brief, plus bonus features such as animated counters, a certificate lightbox, a video introduction placeholder, a downloadable resume, and a dark mode toggle.

## Run Locally

From the project root, run:

```bash
npm run dev
```

Then open:

```text
http://127.0.0.1:5173
```

If port `5173` is already being used, the server automatically tries the next free port such as `5174`. In that case, open the URL printed in the terminal.

No package installation is required because the dev server uses Node.js built-in modules only.

## Website Structure

```text
Gama_Assignment/
  index.html
  package.json
  scripts/
    dev-server.js
  assets/
    css/
      styles.css
    js/
      main.js
    docs/
      aarav-sharma-resume.html
      aarav-sharma-resume.pdf
  report-content.md
  student-portfolio-report.pdf
```

## Included Sections

1. Homepage with student photo placeholder, name, grade, school, introduction, CTA buttons, and animated statistics.
2. About the Student with personal details, career goal, hobbies, and interests.
3. Academic Performance with subject grade cards and progress bars.
4. GEMMA Club Participation with club cards and key highlights.
5. Competition Achievements with a year-based timeline and result badges.
6. Project Showcase with three project cards, image placeholders, and detail preview buttons.
7. Certificates Gallery with certificate, medal, award, and participation placeholders plus lightbox preview.
8. Skills Section with academic, technical, and soft skills.
9. Student Blog with three sample post cards.
10. Testimonials for teacher and parent feedback.
11. Contact Section with email, social links, and a demo-ready contact form.

## Recommended WordPress Setup

### Theme

Use **Astra**, **Kadence**, **Blocksy**, or **GeneratePress**. Recommended beginner option: **Astra** with a child theme or Elementor/Gutenberg custom sections.

### Page Builder

Use **Elementor** for easier visual building, or **Gutenberg blocks** for a lighter and faster site. For maximum marks, Elementor is beginner-friendly, while Gutenberg scores well for performance.

### Plugins

- **WPForms Lite** or **Contact Form 7** for the contact form.
- **Envira Gallery**, **FooGallery**, or **Elementor Gallery** for the certificate gallery.
- **LiteSpeed Cache** or **WP Super Cache** for performance.
- **Rank Math SEO** or **Yoast SEO** for page titles, meta descriptions, and sitemap.
- **Elementor Header & Footer Builder** if the selected theme needs a custom header.

## Design Style Guide

### Visual Direction

- Clean student portfolio layout with professional spacing and readable cards.
- Light background, white content surfaces, and balanced accent colors.
- Student-friendly but not childish: academic, modern, and confidence-building.

### Color Palette

- Primary blue: `#2563eb`
- Teal accent: `#0f9f8f`
- Gold award accent: `#d99a16`
- Coral highlight: `#d94f70`
- Main text: `#142033`
- Muted text: `#607086`
- Border: `#dce5ef`
- Light background: `#f7f9fc`

### Typography

- Body font: system UI stack for speed and compatibility.
- Heading font: Georgia-style display serif for a polished academic feel.
- Button and badge text: bold, clear, and easy to scan.

### Layout Rules

- Use full-width sections with a max-width inner container.
- Keep cards for repeated content: clubs, projects, certificates, blogs, testimonials.
- Maintain generous spacing between sections.
- Use responsive grids that collapse cleanly on tablets and mobiles.

## WordPress Implementation Steps

1. Install WordPress on hosting or local server.
2. Install the Astra theme and create a child theme if custom code will be added.
3. Create pages: Home, About, Achievements, Projects, Certificates, Blog, Contact.
4. Build the homepage using Elementor or Gutenberg sections matching `index.html`.
5. Add the hero, about, academic, club, achievement, project, gallery, skills, blog, testimonials, and contact sections.
6. Upload placeholder certificate/project images to the WordPress Media Library.
7. Add the resume file to Media Library and link the Download Resume button.
8. Connect the contact form through WPForms Lite or Contact Form 7.
9. Add SEO title and meta description through Rank Math or Yoast SEO.
10. Enable caching, image optimization, and mobile testing before submission.

## Suggested WordPress Section Mapping

- Hero: Elementor Hero section or Gutenberg Cover/Columns block.
- Statistics: Counter widgets or custom HTML counters.
- About: Icon list, info boxes, and tags.
- Academics: Progress bars and table/card blocks.
- Achievements: Timeline widget or custom timeline HTML.
- Projects: Card grid using columns or loop/grid widget.
- Certificates: Gallery plugin with lightbox enabled.
- Skills: Progress bars and badge cards.
- Blog: Latest Posts block or three custom post cards.
- Testimonials: Testimonial widget/cards.
- Contact: WPForms Lite or Contact Form 7 shortcode.

## Testing Checklist

### Mobile Responsiveness

- Check at 360px, 390px, 768px, 1024px, and desktop widths.
- Confirm navigation opens and closes on mobile.
- Ensure buttons do not overflow.
- Verify project, certificate, skill, and blog cards stack properly.
- Confirm text remains readable without overlap.

### Speed and Performance

- Keep images compressed and use WebP where possible.
- Avoid too many heavy plugins.
- Enable browser caching with LiteSpeed Cache or WP Super Cache.
- Use lazy loading for gallery and project images.
- Remove unused scripts and styles.

### Forms and Interactions

- Test all form fields and success/error messages.
- Confirm email notifications are configured in the WordPress form plugin.
- Test gallery lightbox on desktop and mobile.
- Test Download Resume button.
- Test dark mode toggle and mobile navigation.

## Marking Criteria Coverage

- **Design & Creativity (25):** Modern hero, visual cards, timeline, gallery, dark mode, polished spacing.
- **WordPress Skills (25):** Clear theme/plugin plan, form, gallery, SEO, performance, and child-theme compatibility.
- **Content Presentation (20):** All assignment sections are included with realistic student content.
- **Mobile Responsiveness (15):** Responsive grids, mobile menu, full-width buttons on small screens.
- **Performance & Speed (10):** No external font dependency, simple CSS/JS, optimized structure.
- **Innovation & Extra Features (5):** Animated counters, timeline, lightbox, resume download, video placeholder, dark mode.

# 7-Dimension Design Taxonomy

Never classify design styles as a flat list. Every brief is assembled across 7 orthogonal dimensions:

| Dimension | Name | Examples |
| :--- | :--- | :--- |
| **A** | Design Discipline | Logo, Brand Identity, Web UI/UX, Dashboard, Landing Page, E-Commerce, Poster, Packaging, Product Photography, Social Media, Editorial, Motion, 3D, Design Audit |
| **B** | Historical / Visual Style | Swiss Modernism, Minimalism, Quiet Luxury, Art Deco, Bauhaus, Neo-Brutalism, Scandinavian, Wabi-Sabi, Mid-Century Modern |
| **C** | Art Direction | Cinematic Key Art, Editorial Monograph, Photorealistic Studio, Documentary, Surreal Conceptual, Technical Precision, Mixed-Media |
| **D** | Cultural & Regional Context | Iranian Contemporary, Persian Editorial, Arabic Contemporary, Japanese Editorial, Korean Beauty, Scandinavian Contemporary, French Luxury, American Commercial, Global Neutral |
| **E** | Mood & Emotional Register | Calm, Authoritative, Tactile, Dramatic, Playful, Warm, Stark, Ceremonial, Crisp |
| **F** | Technical Execution | Vector SVG, Raster Photo, CSS/React UI, Print CMYK, Packaging Dieline, 3D PBR Render, Motion Keyframes |
| **G** | Commercial Objective | Brand Awareness, Direct Conversion, Product Launch, Premium Positioning, Information Clarity, Retention |

## Registered Executable Style Profiles (`references/styles/`)

| ID | English Name | فارسی | Family | Cultural Scope |
| :--- | :--- | :--- | :--- | :--- |
| `swiss-minimalism` | Swiss Design & Neo-Minimalism | مینیمالیسم و سبک سوئیسی | Minimal & Modern | International |
| `contemporary-luxury` | Contemporary Luxury | لوکس معاصر | Luxury | International |
| `quiet-luxury` | Quiet Luxury | لوکس آرام و خاموش | Luxury / Minimal | International |
| `iranian-contemporary` | Iranian Contemporary | ایرانی معاصر (غیرکلیشه‌ای) | Cultural / Regional | Iran / Persian |
| `persian-editorial` | Persian Editorial | ادیتوریال فارسی | Cultural / Editorial | Iran / Persian |
| `japanese-editorial` | Japanese Editorial (Ma) | ادیتوریال ژاپنی | Cultural / Natural | Japan / Global |
| `scandinavian-japandi` | Scandinavian & Japandi | اسکاندیناوی و جاپاندی | Natural & Human | Nordic / Global |
| `neo-brutalism` | Neo-Brutalism | نئوبروتالیسم | Experimental | International |
| `art-deco-heritage` | Art Deco & Heritage Luxury | آرت‌دکو و لوکس میراثی | Historical / Luxury | International |
| `cinematic-key-art` | Cinematic Key Art | سینمایی و عکاسی تبلیغاتی | Cinematic & Realistic | International |
| `arabic-contemporary` | Arabic Contemporary | عربی معاصر | Cultural / Regional | GCC / Arabic |
| `tech-precision` | Technical Precision UI | دقیق مهندسی و داده‌محور | Technology (Non-Neon) | International |

## Extensibility Rules
- Stable IDs use lowercase kebab-case only.
- Record both English and Persian names + aliases.
- Never duplicate an existing profile under a synonym.
- Add new profiles using `references/style-profile-schema.md` and run `node scripts/validate-skill.mjs`.

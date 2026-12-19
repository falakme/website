export type DesignBlock =
  | { kind: 'intro' | 'color'; title: string; paragraphs: string[] }
  | { kind: 'type'; title: string; paragraphs: string[]; sample: string }
  | { kind: 'text'; title: string; copy: { text: string; bullet: boolean }[] }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'example'; title: string; example: string; paragraphs: string[] };

export const designSections: { id: string; title: string; blocks: DesignBlock[] }[] = [
  {
    "id": "introduction",
    "title": "Introduction",
    "blocks": [
      {
        "kind": "intro",
        "title": "Introduction",
        "paragraphs": [
          "This page documents every building block of Falak: its text styles, links, color styles, layout & spacing and components. Use it as the reference for building new pages that look and behave like the rest of the template."
        ]
      },
      {
        "kind": "text",
        "title": "Using this page with the agent",
        "copy": [
          {
            "text": "Type /design-system in the Agent panel, followed by your prompt. The agent then builds from the styles and components shown on this page.",
            "bullet": false
          },
          {
            "text": "/design-system Create an About page with a page hero, a card row with three team values, an FAQ and a closing CTA.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "text",
        "title": "Using this page yourself",
        "copy": [
          {
            "text": "Use the sidebar to jump between sections. To customize Falak, edit the source, not individual copies: change a color style and it updates across the whole site; edit a component in the Assets panel and every instance follows.",
            "bullet": false
          }
        ]
      }
    ]
  },
  {
    "id": "typography",
    "title": "Typography",
    "blocks": [
      {
        "kind": "intro",
        "title": "Typography",
        "paragraphs": [
          "Falak uses two typefaces: Inter for all headings, body text and interface text, and Geist Mono for code, file names and status labels. Each text style below already includes its font, size, weight, line height, letter spacing and default color. Headings scale down automatically on tablet and phone. Each entry follows the stacked format: a meta line, the live sample, then a usage line. Sizes are Desktop / Tablet / Phone, and the color is only listed when it isn't Foreground."
        ]
      },
      {
        "kind": "text",
        "title": "Headings",
        "copy": [
          {
            "text": "Used to introduce pages, sections and blocks of content.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "type",
        "title": "Heading 1 · H1 · 74 / 66 / 52px",
        "paragraphs": [
          "Hero headline on the homepage. Use only once per page."
        ],
        "sample": "Heading 1"
      },
      {
        "kind": "type",
        "title": "Heading 1 Small · H1 · 64 / 60 / 52px",
        "paragraphs": [
          "Page title on inner pages, such as Cases, Terms and Privacy. Use once per page."
        ],
        "sample": "Cases"
      },
      {
        "kind": "type",
        "title": "Heading 2 · H2 · 64 / 60 / 52px",
        "paragraphs": [
          "Short section titles of one to three words."
        ],
        "sample": "Heading 2"
      },
      {
        "kind": "type",
        "title": "Heading 2 Small · H2 · 56 / 56 / 48px",
        "paragraphs": [
          "Longer, sentence-style section titles longer than three words and CTA headlines."
        ],
        "sample": "Questions? Answered."
      },
      {
        "kind": "type",
        "title": "Heading 2 Extra Small · H2 · 30 / 30 / 26px",
        "paragraphs": [
          "Headings within long-form content, such as case studies, terms and articles."
        ],
        "sample": "1. Acceptance of terms"
      },
      {
        "kind": "type",
        "title": "Heading 3 · H3 · 42 / 36 / 30px",
        "paragraphs": [
          "Larger headings within a section, when heading 2 Extra Small is too small. Not for long-form content such as case studies or legal pages; use heading 2 Extra Small there."
        ],
        "sample": "Heading 3"
      },
      {
        "kind": "text",
        "title": "Body",
        "copy": [
          {
            "text": "Used for paragraphs and descriptions.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "type",
        "title": "Body Large · p · 18px",
        "paragraphs": [
          "Supporting text directly under a hero or page title, and titles of clickable accordion rows of one to three words."
        ],
        "sample": "We design, build and run your agents."
      },
      {
        "kind": "type",
        "title": "Body Medium · p · 16px",
        "paragraphs": [
          "Short descriptions in cards, and text inside product mockups."
        ],
        "sample": "AI Audits. We map your workflows and find where agents save the most time."
      },
      {
        "kind": "type",
        "title": "Body Regular · p · 16px",
        "paragraphs": [
          "Default paragraph text for long-form content, FAQ answers and general descriptions."
        ],
        "sample": "Every engagement starts with a proposal that sets out the scope, timeline and fees."
      },
      {
        "kind": "text",
        "title": "Interface",
        "copy": [
          {
            "text": "Used for short text in components.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "type",
        "title": "List Item · p · 15px",
        "paragraphs": [
          "Items in feature lists, such as pricing plan features."
        ],
        "sample": "Weekly progress reports"
      },
      {
        "kind": "type",
        "title": "Label · p · 14px",
        "paragraphs": [
          "Short interface text: tabs, tags, buttons and labels inside mockups."
        ],
        "sample": "Lead Qualifier"
      },
      {
        "kind": "type",
        "title": "Caption · p · 10px",
        "paragraphs": [
          "Counters and badges. Not for sentences."
        ],
        "sample": "6"
      },
      {
        "kind": "type",
        "title": "Mono · p · Geist mono · 14px",
        "paragraphs": [
          "Code, file names and status labels inside product mockups. Never as a label above a heading."
        ],
        "sample": "SDR_Agent.tsx"
      },
      {
        "kind": "text",
        "title": "Display",
        "copy": [
          {
            "text": "Used for large text that isn't a heading.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "type",
        "title": "Quote · p · 30 / 30 / 26px",
        "paragraphs": [
          "Review quotes and large standalone statements."
        ],
        "sample": "\"Our onboarding process was our first impression.\""
      },
      {
        "kind": "type",
        "title": "Price · p · 34px",
        "paragraphs": [
          "Prices on pricing cards."
        ],
        "sample": "AED 5,000"
      },
      {
        "kind": "type",
        "title": "Card Title · p · 20px",
        "paragraphs": [
          "Titles of cards and pricing plans. Also used for the Falak wordmark in the navigation and footer."
        ],
        "sample": "Card Title"
      }
    ]
  },
  {
    "id": "links",
    "title": "Links",
    "blocks": [
      {
        "kind": "intro",
        "title": "Links",
        "paragraphs": [
          "Link styles control how linked words look inside a text layer. A link takes its size and font from the text style it sits in; the link style only changes the color, underline and hover state. Buttons and navigation items aren't link styles. They're components, listed under Components."
        ]
      },
      {
        "kind": "type",
        "title": "Inline link",
        "paragraphs": [
          "Links inside body text, such as references in long-form content, case pages and announcement banners."
        ],
        "sample": "Read our privacy policy for more details."
      },
      {
        "kind": "type",
        "title": "Footer link",
        "paragraphs": [
          "Low-emphasis links in the footer, such as credits. Not for links inside body text."
        ],
        "sample": "©2026, Created by Bluestar Supply."
      }
    ]
  },
  {
    "id": "colors",
    "title": "Colors",
    "blocks": [
      {
        "kind": "intro",
        "title": "Colors",
        "paragraphs": [
          "Falak is monochrome: every color is black, white or a grey in between. There's no accent color. Hierarchy comes from contrast between the page, its surfaces and the text. Colors are grouped by role, and the greys within each group run from lightest to darkest or from back to front."
        ]
      },
      {
        "kind": "text",
        "title": "Backgrounds",
        "copy": [
          {
            "text": "Falak builds depth with near-black layers, not shadows. An element is always one step lighter than the surface it sits on, and its hover state moves one step lighter again.",
            "bullet": false
          },
          {
            "text": "Background → Surface 3 → Surface 4 → Surface 5. Surface 1 and Surface 2 sit outside this ladder. They're for large areas that should barely lift off the page.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "color",
        "title": "Background · #000000",
        "paragraphs": [
          "The page, every section, and cards that should blend into the page, such as feature cards, FAQ items, the footer and the announcement bar. Elements on background hover to surface 3."
        ]
      },
      {
        "kind": "color",
        "title": "Surface 1 · #030303",
        "paragraphs": [
          "Full-width areas just off black: the background color for the pattern bands between sections, and full-screen layers such as the open mobile menu. Not for cards or components."
        ]
      },
      {
        "kind": "color",
        "title": "Surface 2 · #050505",
        "paragraphs": [
          "Large areas that need to stand out from the page slightly: the highlighted pricing card and the logos in the case card component. Use it when a whole card should lift off the page. For smaller components, use Surface 3."
        ]
      },
      {
        "kind": "color",
        "title": "Surface 3 · #0A0A0A",
        "paragraphs": [
          "The standard surface for components on the page: panels, menus, badges, toggles, toasts, and panels inside product mockups. Also the label color on light buttons. Default when a component needs a background."
        ]
      },
      {
        "kind": "color",
        "title": "Surface 4 · #0F0F0F",
        "paragraphs": [
          "The hover and active state of anything with a Surface 3 background, such as a hovered card or an active row in a list. Also elements placed directly on a Surface 3 panel, such as tags and active rows inside mockups. Not as standalone background on the page."
        ]
      },
      {
        "kind": "color",
        "title": "Surface 5 · #171717",
        "paragraphs": [
          "The background of every dark button. Also small elements that need to stand out on Surface 3 or Surface 4. Use it when an element must be clearly visible on any other dark surface."
        ]
      },
      {
        "kind": "text",
        "title": "Text & Icons",
        "copy": [
          {
            "text": "Text and icons get lighter as they get more important. Foreground → Foreground Soft → Secondary → Tertiary → Muted → Dim. Headings and key text use Foreground, paragraphs use Secondary, the main navigation and footer use Tertiary, on-page navigation uses Foreground and Muted and meta text uses Muted. Dim is for decoration only, never for text that has to be read. On light buttons, the label uses Surface 3.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "color",
        "title": "Foreground · #FAFAFA",
        "paragraphs": [
          "The default for anything that must stand out: headings, labels, numbers, icons and active states. It's the default color of every heading style, Body Large, Body Medium, Label and Mono. Also the fill of light buttons, the label of dark buttons, the hover color of footer links, and the text of inline links."
        ]
      },
      {
        "kind": "color",
        "title": "Foreground Soft · #EDEDED",
        "paragraphs": [
          "A slightly softer white for elements that appear many times close together, where pure white would feel harsh: pricing feature lists (List Item), pricing icons, and the button in the open mobile menu."
        ]
      },
      {
        "kind": "color",
        "title": "Foreground Hover · #CCCCCC",
        "paragraphs": [
          "The hover state of light buttons: a button with a Foreground fill turns Foreground Hover on hover. Not for text."
        ]
      },
      {
        "kind": "color",
        "title": "Secondary · #999999",
        "paragraphs": [
          "Readable supporting text: paragraphs (the default of Body Regular), reviewer roles and names, placeholders, text inside product mockups, and secondary icons in menus. Use it for any running text below a heading."
        ]
      },
      {
        "kind": "color",
        "title": "Tertiary · #808080",
        "paragraphs": [
          "Navigation links, footer links and social icons in their resting state. They turn Foreground on hover. Not for paragraphs; use Secondary there. Use Muted for on-page navigation."
        ]
      },
      {
        "kind": "color",
        "title": "Muted · #5C5C5C",
        "paragraphs": [
          "The lowest-emphasis text that still needs to be readable: copyright, credits and legal links in the footer, labels inside mockups, inactive tabs and accordion rows, and the dimmed words in scroll-reveal text. Also the underline of inline links, and decorative details such as corner marks, pattern bands and chart bars."
        ]
      },
      {
        "kind": "color",
        "title": "Dim · #333333",
        "paragraphs": [
          "Decorative icons that should barely show, such as the arrow in FAQ items and the icon on the Summarize button. Not for text, because it's too dark to read on black."
        ]
      },
      {
        "kind": "text",
        "title": "Borders",
        "copy": []
      },
      {
        "kind": "color",
        "title": "Border · #1F1F1F",
        "paragraphs": [
          "Every line in Falak: the 0.5px section frames, dividers, row and cell borders, the navigation's bottom border, guide lines and the inline code outline. Also the line color of background patterns and pattern bands, and the hover fill of dark buttons (Surface 5 turns Border on hover). When an element needs an outline, use this."
        ]
      },
      {
        "kind": "color",
        "title": "Border · 65% · #1F1F1F at 65% opacity",
        "paragraphs": [
          "Lines inside visuals that should sit behind the content, such as the radar circles and the shimmer grid. Not for borders around components; use Border there."
        ]
      },
      {
        "kind": "text",
        "title": "Translucent surfaces",
        "copy": [
          {
            "text": "For elements with a background blur, use the 50% version of the surface you'd normally use, so the content behind it shows through the blur. Three color styles exist: Background · 50%, Surface 3 · 50%, and Surface 5 · 50%. Pair them with a background blur of 5–10px; 8px is the default, used on the navigation bar.",
            "bullet": false
          },
          {
            "text": "Examples: the navigation bar uses Background · 50%, the pricing tooltip uses Surface 3 · 50%, and small floating badges use Surface 5 · 50%. Without a background blur, use the solid surface.",
            "bullet": false
          }
        ]
      }
    ]
  },
  {
    "id": "layout",
    "title": "Layout & spacing",
    "blocks": [
      {
        "kind": "intro",
        "title": "Layout & Spacing",
        "paragraphs": [
          "Every Falak page is built from the same structure: full-width sections, each holding a centered content frame of at most 1200px with 0.5px lines on its sides. Sections are separated by pattern bands or corner marks, and lines and patterns give the page its structure instead of backgrounds and shadows. Everything is built with stacks set to Fill or Fit, so layouts adapt to each breakpoint."
        ]
      },
      {
        "kind": "text",
        "title": "Breakpoints",
        "copy": []
      },
      {
        "kind": "table",
        "rows": [
          [
            "Breakpoint",
            "Width",
            "Notes"
          ],
          [
            "Desktop",
            "1440px and up",
            "Primary breakpoint. Design here first."
          ],
          [
            "Desktop small",
            "1200 - 1440px",
            "Same layout; sections get 16px side padding."
          ],
          [
            "Tablet",
            "810 - 1199px",
            "Side padding inside blocks drops to 40px; most two-column rows stay side by side."
          ],
          [
            "Phone",
            "<810px",
            "Everything stacks vertically; spacing tightens (see Spacing)."
          ]
        ]
      },
      {
        "kind": "text",
        "title": "Page structure",
        "copy": [
          {
            "text": "Every page uses the layout template, which holds:",
            "bullet": false
          },
          {
            "text": "Navigation: the announcement bar plus the navigation bar, fixed to the top of the screen.",
            "bullet": true
          },
          {
            "text": "Page content: the page's own sections.",
            "bullet": true
          },
          {
            "text": "Footer: below the content. The navigation overlaps the top of the page, so the first block on every page starts with 100px top padding, like the hero and the top of inner pages such as Cases and Terms.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "text",
        "title": "Section anatomy",
        "copy": [
          {
            "text": "Each section is built in three layers:",
            "bullet": false
          },
          {
            "text": "Section: a stack set to Fill width, with no padding, centered, with a Background fill.",
            "bullet": true
          },
          {
            "text": "Content frame: a stack inside the section set to Fill width with a max width of 1200px, centered, with 0.5px Border lines on the left and right. Everything in the section goes inside it.",
            "bullet": true
          },
          {
            "text": "Blocks: the rows inside the content frame, stacked vertically. A typical section reads, top to bottom: Pattern band → section heading → content rows. Rows are separated by 0.5px Border lines on their top or bottom edge.",
            "bullet": true
          },
          {
            "text": "Blocks use one of two vertical paddings:",
            "bullet": false
          },
          {
            "text": "Section heading followed by content rows: 80px top and bottom (for example Services, Process and Cases). The content rows below carry their own padding.",
            "bullet": true
          },
          {
            "text": "Self-contained block, with heading and content together: 100px top and bottom, with a 50px gap between heading and content (for example Achievements, FAQ and Reviews).",
            "bullet": true
          }
        ]
      },
      {
        "kind": "text",
        "title": "Section dividers",
        "copy": [
          {
            "text": "Pattern band. Use the Pattern band component (50px high, filling the content frame) at the top and/or bottom of a section to separate it from the next. It has corner marks built in. Use the phone variant on the phone breakpoint. Vary the pattern between neighbouring sections so they stay distinct:",
            "bullet": false
          },
          {
            "text": "Vertical, scale 50: the default.",
            "bullet": true
          },
          {
            "text": "Vertical, scale 25: a denser alternative.",
            "bullet": true
          },
          {
            "text": "Diagonal (scale 20) or Grid (scale 50): occasional variation.",
            "bullet": true
          },
          {
            "text": "ZigZag: reserved for case pages.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Vertical, scale 50:",
        "example": "bands",
        "paragraphs": [
          "Vertical, scale 50:",
          "Vertical, scale 25:",
          "Diagonal, scale 20:",
          "ZigZag (case pages only): a 50px frame with a BackgroundPattern set to ZigZag and corner marks, not the Pattern band component."
        ]
      },
      {
        "kind": "text",
        "title": "",
        "copy": [
          {
            "text": "Corner marks. When two sections already have plenty of whitespace where they meet and work well together, leave the pattern band out. Place Corner mark instances (17px, absolutely positioned) in the corners where the two sections meet instead, as between the Logos and Services sections and at the top of Reviews. Use the small variant on the phone breakpoint.",
            "bullet": false
          },
          {
            "text": "Placement: position each Corner mark absolutely on the block, 8px outside both edges it touches (for example bottom −8px and left −8px), so it sits centered on the point where the lines cross. Give it z-index 3 so it stays above the content and background pattern, and name it by its corner, such as \"Corner Bottom Left\". Use the Corner Mark Large variant, and Corner Mark Small on Phone.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "example",
        "title": "Corner marks:",
        "example": "corners",
        "paragraphs": [
          "Corner marks:"
        ]
      },
      {
        "kind": "text",
        "title": "Background pattern",
        "copy": [
          {
            "text": "Most blocks have a BackgroundPattern instance behind their content, positioned absolutely and filling the block. The default setting:",
            "bullet": false
          },
          {
            "text": "Pattern: Vertical",
            "bullet": true
          },
          {
            "text": "Line count: 3",
            "bullet": true
          },
          {
            "text": "Position: Left center",
            "bullet": true
          },
          {
            "text": "Hide line: First",
            "bullet": true
          },
          {
            "text": "Line style: Dashed, 1px",
            "bullet": true
          },
          {
            "text": "Variations used where they suit the block better: line count 1 or 2 with position Center center.",
            "bullet": false
          },
          {
            "text": "Layering: the BackgroundPattern always has z-index 1 and the content in front of it z-index 2, so its lines stay behind the text.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "example",
        "title": "Background pattern with default settings:",
        "example": "guides",
        "paragraphs": [
          "Background pattern with default settings:",
          "Background pattern with line count 2 center:",
          "Background pattern with line count 4 left:"
        ]
      },
      {
        "kind": "text",
        "title": "Lines",
        "copy": [
          {
            "text": "Solid lines are 0.5px in Border. Use them for content frame sides, row dividers and column dividers, set as borders on the frame itself.",
            "bullet": true
          },
          {
            "text": "Dashed lines are 1px. Use them for dividers inside content, such as between accordion rows and legal text sections. They're BackgroundPattern instances set to Horizontal, line count 1, dashed, not borders.",
            "bullet": true
          },
          {
            "text": "Lines always connect: every line runs edge to edge and meets the lines it touches, with no gaps at either end.",
            "bullet": true
          },
          {
            "text": "Where two frames meet, exactly one line separates them: the upper frame's bottom border or the lower frame's top border, never both. The Pattern band draws its own border on all four sides.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "text",
        "title": "Column layouts",
        "copy": [
          {
            "text": "Separate columns with a 0.5px Border line on the edge of one column, not with a gap. The row holding the columns has no padding; the padding goes inside each column, and the column with the line is set to Fill height, so the line runs from the row's top border to its bottom border.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "table",
        "rows": [
          [
            "Layout",
            "Column widths",
            "Used in"
          ],
          [
            "Two equal columns",
            "1fr + 1fr",
            "Feature rows, security, CTA"
          ],
          [
            "One third / two thirds",
            "0.5fr + 1fr",
            "Data, FAQ, case pages, terms and privacy."
          ],
          [
            "Three columns",
            "1fr x 3",
            "Process steps, case overview, pricing section."
          ]
        ]
      },
      {
        "kind": "text",
        "title": "Spacing",
        "copy": []
      },
      {
        "kind": "table",
        "rows": [
          [
            "Used in",
            "Desktop",
            "Desktop (s)",
            "Tablet",
            "Phone"
          ],
          [
            "Section side padding",
            "0",
            "16px",
            "16px",
            "16px"
          ],
          [
            "Content frame max width",
            "1200px",
            "1200px",
            "1200px",
            "1200px"
          ],
          [
            "Section heading block, top / bottom",
            "80 / 80",
            "80 / 80",
            "80 / 80",
            "75 / 50"
          ],
          [
            "Self-contained block, top / bottom",
            "100 / 100",
            "100 / 100",
            "100 / 100",
            "75 / 75"
          ],
          [
            "Side padding inside blocks, columns and cards",
            "50px",
            "50px",
            "40px",
            "24px (cards 40px)"
          ],
          [
            "Heading → content",
            "50px",
            "50px",
            "50px",
            "50px"
          ],
          [
            "Title → subtitle within a heading",
            "25px",
            "25px",
            "25px",
            "25px"
          ],
          [
            "Inside cards",
            "40px",
            "40px",
            "40px",
            "40px"
          ],
          [
            "Text column (heading, text, buttons)",
            "30px",
            "30px",
            "30px",
            "30px"
          ],
          [
            "Between buttons",
            "10px",
            "10px",
            "10px",
            "10px"
          ],
          [
            "Pattern band height",
            "50px",
            "50px",
            "50px",
            "50px"
          ]
        ]
      },
      {
        "kind": "text",
        "title": "Sizing",
        "copy": [
          {
            "text": "Use Fill and Fit (auto) for width and height wherever possible. Fixed heights are only used on cards that hold a visual, such as the feature cards (450px, 425px on tablet and phone) and the process step cards, so the visuals line up. Text never gets a fixed height.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "text",
        "title": "Corners",
        "copy": [
          {
            "text": "Falak's structure is square: sections, content frames, columns, cards and pattern bands have no radius. Rounded corners only appear on small elements:",
            "bullet": false
          },
          {
            "text": "999px: pills, dots and round icons.",
            "bullet": true
          },
          {
            "text": "10px: menus and panels inside mockups.",
            "bullet": true
          },
          {
            "text": "5–8px: badges, tags, toasts and small rows.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "text",
        "title": "Responsive behavior",
        "copy": [
          {
            "text": "Desktop small: sections get 16px side padding so the content frame never touches the screen edge. Nothing else changes.",
            "bullet": true
          },
          {
            "text": "Tablet: side padding inside blocks drops from 50px to 40px. Two- and three-column rows stay side by side, except reviews, which stack.",
            "bullet": true
          },
          {
            "text": "Phone: every row stacks vertically, the 1/3 column becomes full width, side padding inside blocks drops to 24px, and block padding drops to 75px. Corner marks and pattern bands stay.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "text",
        "title": "Section patterns",
        "copy": [
          {
            "text": "Recipes for the blocks Falak’s pages are built from. Start a new section from the closest recipe instead of inventing a layout. Every recipe sits inside a section’s content frame (see Section anatomy) and uses the values from the Spacing table.",
            "bullet": false
          },
          {
            "text": "Home hero: a 700px-high block with 100px top padding. The content is centered with a 28px gap: Announcement badge → Heading 1 with Body Large below it (28px gap) → Light Large + Dark Large buttons (10px gap). An AnimatedDotGrid sits absolutely positioned behind the top. Home page only.",
            "bullet": true
          },
          {
            "text": "Inner page hero: a centered Heading 1 Small on its own, with 80px top and bottom padding (on top of the 100px page offset), a BackgroundPattern behind it and corner marks in the bottom corners. Used on Cases. Case and legal pages put their title in the long-form layout instead.",
            "bullet": true
          },
          {
            "text": "Section heading: a centered Heading 2 on its own, without a subtitle, with 80px top and bottom padding and a BackgroundPattern behind it. The section’s content rows follow directly below (Services, Process, Cases).",
            "bullet": true
          },
          {
            "text": "Self-contained block: a centered Heading 2 with its content 50px below it and 100px top and bottom padding (Achievements). When the heading is a full sentence, use a left-aligned Heading 2 Small in a ⅓ column next to the content instead (FAQ, Reviews).",
            "bullet": true
          },
          {
            "text": "Card row: two or three equal cards side by side (1fr each), with no gap, separated by 0.5px Border lines. Feature cards have 50px padding and a 40px gap. Cards with a visual get a fixed height (450px for feature cards, 465px for process steps), with the visual on top and Body Medium text below it.",
            "bullet": true
          },
          {
            "text": "CTA block: two equal columns. Left: a text column with 50px padding and a 30px gap, holding a left-aligned Heading 2 Small and Light Medium + Dark Medium buttons. Right: a PixelPlant, 420px high. Closes Home, Cases and every case page.",
            "bullet": true
          },
          {
            "text": "Long-form page: two columns, 0.5fr + 1fr. The ⅓ column is sticky 80px from the top, has 100px padding and holds a Heading 2 Extra Small label with an index or key facts. The ⅔ column has 100px padding. Each text section is a Heading 2 Extra Small + Body Regular pair, 16px apart, with 56px between sections. Used for case pages, Terms and Privacy.",
            "bullet": true
          },
          {
            "text": "Alignment: Heading 1, Heading 1 Small and Heading 2 are centered when they stand on their own. Heading 2 Small, Heading 2 Extra Small and all text inside columns and cards is left-aligned.",
            "bullet": false
          }
        ]
      }
    ]
  },
  {
    "id": "components",
    "title": "Components",
    "blocks": [
      {
        "kind": "intro",
        "title": "Components",
        "paragraphs": [
          "Falak's reusable components. Use an instance instead of rebuilding an element from frames. Components made for one section are left out: navigation parts, footer links, and the internals of the Security, Bonsai and Achievements sections. They aren't meant to be placed anywhere else. Structural components (Pattern band, Corner mark, BackgroundPattern) are documented under Layout & spacing."
        ]
      },
      {
        "kind": "text",
        "title": "Buttons",
        "copy": [
          {
            "text": "There's only one button in Falak. It's a pill with a rolling-text hover animation, built on the RollingText code component. Always use Button. Never insert RollingText to make a button. Variants are named Style Size, for example Light Large. Pricing cards use two extra variants: Light Pricing and Dark Pricing.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "example",
        "title": "Colors",
        "example": "buttons",
        "paragraphs": []
      },
      {
        "kind": "example",
        "title": "Sizes",
        "example": "button-sizes",
        "paragraphs": []
      },
      {
        "kind": "example",
        "title": "Pairing",
        "example": "button-pair",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "",
        "copy": [
          {
            "text": "Styling",
            "bullet": false
          },
          {
            "text": "All variants share a 999px radius, a 0.5px border in the Border color, and Inter Medium text.",
            "bullet": false
          },
          {
            "text": "Properties: Text, Link, New tab, Icon (optional, shown after the text; 16px, 15px in the Pricing variants) and Force hover (keeps the hover state on).",
            "bullet": true
          },
          {
            "text": "Pairing: put the Light button first and the Dark button second, at the same size.",
            "bullet": true
          },
          {
            "text": "Width: buttons hug their text. Set the instance to Fill for a full-width button, as in the phone menu. Pricing cards use the Pricing variants instead, which put the text on the left and the icon on the right.",
            "bullet": true
          },
          {
            "text": "Text links: footer and legal links use RollingText directly, with no background. That's the only place RollingText is used outside Button.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "table",
        "rows": [
          [
            "Style",
            "Fill → hover",
            "Use for"
          ],
          [
            "Light",
            "Foreground → Foreground Hover",
            "The main action. At most one per group."
          ],
          [
            "Dark",
            "Surface 5 → Border",
            "The second action, next to a Light button."
          ],
          [
            "Subtle",
            "Surface 3 → Surface 5",
            "Low-emphasis actions inside rows and panels, like the enterprise row in pricing."
          ],
          [
            "Soft",
            "Foreground Soft → Foreground Hover",
            "The phone navigation only."
          ],
          [
            "Light Pricing",
            "Foreground → Foreground Hover",
            "Full-width plan buttons in pricing cards: text left, icon right, 14px 25px padding, 15px icon."
          ],
          [
            "Dark Pricing",
            "Surface 5 → Border",
            "Same as Light Pricing, for the plans that aren’t highlighted."
          ]
        ]
      },
      {
        "kind": "table",
        "rows": [
          [
            "Size",
            "Text",
            "Padding",
            "Use for"
          ],
          [
            "Large",
            "15px",
            "14.5px 18px",
            "Hero and page-level calls to action, on every breakpoint."
          ],
          [
            "Medium",
            "14px",
            "12px 16px",
            "Section calls to action."
          ],
          [
            "Small",
            "14px",
            "10px 16px",
            "The navigation bar"
          ]
        ]
      },
      {
        "kind": "text",
        "title": "Announcement badge",
        "copy": [
          {
            "text": "The pill above the hero heading. It has a short label on the left, a logo and message that scroll in a fixed-width ticker, and an arrow on the right. All three parts get lighter on hover.",
            "bullet": false
          },
          {
            "text": "Properties: Label (keep it to one short word, like \"New\"), Text (the message), Logo (shown at 14 × 14px next to the message), Link and New tab.",
            "bullet": true
          },
          {
            "text": "Use: once per page, above the main heading, for news or launches. The message scrolls, so it can be longer than the space it sits in. If Link is empty, the badge isn't clickable.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "announcement",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Case card",
        "copy": [
          {
            "text": "The case study card, used in collection lists bound to the Cases CMS.",
            "bullet": false
          },
          {
            "text": "Variants: Desktop (with hover) and Tablet & Phone.",
            "bullet": true
          },
          {
            "text": "Properties: Title, Logo, Link, the logo sizing controls (Sizing, Size by, Logo size), Edge guides, Bound guides and Border.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "cases",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "FAQ Item",
        "copy": [
          {
            "text": "One question with its answer. Clicking it opens and closes it.",
            "bullet": false
          },
          {
            "text": "Variants: Closed (with hover) and Open.",
            "bullet": true
          },
          {
            "text": "Properties: Question, Answer, Border and Padding.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "faq",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Review",
        "copy": [
          {
            "text": "A testimonial.",
            "bullet": false
          },
          {
            "text": "Variants: Default, Centered, Case study page and Phone.",
            "bullet": true
          },
          {
            "text": "Properties: Review, Name, Function, Photo, Quote marks and Quote color.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Default",
        "example": "review",
        "paragraphs": []
      },
      {
        "kind": "example",
        "title": "Case study page",
        "example": "review-case",
        "paragraphs": []
      },
      {
        "kind": "example",
        "title": "Centered",
        "example": "review-center",
        "paragraphs": []
      },
      {
        "kind": "example",
        "title": "Phone",
        "example": "review-phone",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Metric chart",
        "copy": [
          {
            "text": "A chart card built on the Graph code component.",
            "bullet": false
          },
          {
            "text": "Style: line or dots.",
            "bullet": true
          },
          {
            "text": "Data: set by Points line 1, X titles and Y titles.",
            "bullet": true
          },
          {
            "text": "Optional extras: axes, grid lines, an event line, a hover panel and an entrance animation.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "chart",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Pricing feature",
        "copy": [
          {
            "text": "One row in a plan's feature list.",
            "bullet": false
          },
          {
            "text": "Variants: Regular and Explained. Explained is underlined and shows Explanation on hover.",
            "bullet": true
          },
          {
            "text": "Properties: Text, Suffix and Explanation.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "feature",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Pricing section",
        "copy": [
          {
            "text": "The complete pricing block. It has a heading, a Monthly/Yearly switch, three plan cards (Plan 1–3, left to right) and an optional enterprise row. Each whole card is a link. The button in Plan 1 uses Light Pricing, and Plans 2 and 3 use Dark Pricing, so Plan 1 stands out. Use it on the home page or a /pricing page.",
            "bullet": false
          },
          {
            "text": "Variants to choose: Default desktop and Default tablet & phone. The Plan 1–3 hover desktop variants turn on when you hover a card on desktop, so don't select them.",
            "bullet": true
          },
          {
            "text": "Properties:",
            "bullet": true
          },
          {
            "text": "Yearly billing: which side of the switch is on when the page loads.",
            "bullet": true
          },
          {
            "text": "Plan 3 monthly price and Plan 3 yearly price: numbers only. The component adds AED.",
            "bullet": true
          },
          {
            "text": "Plan 3 monthly unit and Plan 3 yearly unit: the text after the price, like \"/month\" or \"/year\".",
            "bullet": true
          },
          {
            "text": "Plan 1 link, Plan 2 link and Plan 3 link: where each card goes.",
            "bullet": true
          },
          {
            "text": "Enterprise row: shows or hides the \"custom enterprise plan\" row.",
            "bullet": true
          },
          {
            "text": "Padding: the space above the heading and below the Monthly/Yearly switch.",
            "bullet": true
          },
          {
            "text": "Edit inside the component: plan names, the prices of Plans 1 and 2, and the feature lists. Only Plan 3 is a subscription, so only its price changes with the switch.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "",
        "example": "pricing",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "Dot-grid visuals",
        "copy": [
          {
            "text": "Three animated visuals that share one renderer. They use the same square dots, spacing, colours, accents and glow, so they look like one system. Keep their dot settings the same when you use more than one on a page. They all pause when off-screen, on hidden tabs and on the Framer canvas, and they have an FPS cap.",
            "bullet": false
          }
        ]
      },
      {
        "kind": "text",
        "title": "AnimatedDotGrid",
        "copy": [
          {
            "text": "A field of dots that moves on its own, used as a background, for example behind the hero (when used with a mask).",
            "bullet": false
          },
          {
            "text": "Mode: Flow makes slow, organic shapes drift through the grid. Blink makes individual dots switch on and off, with Blink ratio and Cluster ratio setting how often and how grouped they change.",
            "bullet": true
          },
          {
            "text": "Main properties: Dot color, Accents (0–4 accent colours), Dot size, Spacing, Base opacity, Speed and Mask (a radial fade toward the edges).",
            "bullet": true
          },
          {
            "text": "Reveal: None, Hover or In view. The grid reveals in a bright wave, from the centre (Ring) or from the top or bottom.",
            "bullet": true
          },
          {
            "text": "Click burst: an optional glow pulse on click, starting from the click point or the centre.",
            "bullet": true
          },
          {
            "text": "Use: as a full-width background layer behind content. It sits absolutely positioned at the top of the hero.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "grid",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "PixelPlant",
        "copy": [
          {
            "text": "A dot-grid plant that grows from the bottom up and blooms a pixelated logo at its branch tips.",
            "bullet": false
          },
          {
            "text": "Plant: Tree, Shrub, Wildflowers, Bonsai or Willow. Seed, Branching, Spread and Wobble make variations of each.",
            "bullet": true
          },
          {
            "text": "Flowers: Flower logo takes any PNG, which works best with a transparent background. Without one, a built-in four-petal flower is used. Flower size and Flower amount set the bloom.",
            "bullet": true
          },
          {
            "text": "Grow: None (shown fully grown), Load, Hover or In view. On leave sets what happens when hover ends: Stay, Shrink or Fade.",
            "bullet": true
          },
          {
            "text": "Use: as a visual column next to text. It's used in the CTA section on the Home, /case-studies and the case detail page, filling the column at 420px tall.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "plant",
        "paragraphs": []
      },
      {
        "kind": "text",
        "title": "PixelBranch",
        "copy": [
          {
            "text": "A single dot-grid branch that grows across its frame, splits into side branches and twigs, and blooms logos along the stems and at the tips.",
            "bullet": false
          },
          {
            "text": "Direction: 8 presets, such as bottom-left to top-right, or Custom with start and end points in % of the frame.",
            "bullet": true
          },
          {
            "text": "Shape: Seed, Branches, Branch length, Branch angle, Bend, Twigs, Thickness and Taper.",
            "bullet": true
          },
          {
            "text": "Leaves: Leaf logo takes any PNG and falls back to the built-in Falak flower. Tip leaves and Stem leaves set where they appear.",
            "bullet": true
          },
          {
            "text": "Grow: None, Load, Hover or In view, with the same On leave options as PixelPlant.",
            "bullet": true
          },
          {
            "text": "Use: as a large background that crosses a whole area. It's used absolutely positioned behind the content on /404.",
            "bullet": true
          }
        ]
      },
      {
        "kind": "example",
        "title": "Example",
        "example": "branch",
        "paragraphs": []
      }
    ]
  }
];

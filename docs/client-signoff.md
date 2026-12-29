# Client sign-off: differences from the live site

A plain-English list of where the new website will look or behave differently from the current njmoses.com. Every other word is copied exactly, including typos, which are listed in ISSUES.md.

**Draft, 2026-12-20.** Joel has agreed every item below for the build. All ten pages are built. The list goes to Nicolette after Joel has tested the site.

## Wording

### 1. The contact form works

*The form has since moved to the home page (item 20) and been simplified (item 29).*

**What changes:** The form now works: messages sent from the Contact page will reach you. The fields and the "Send" button keep their wording. All three fields must be filled in. After a successful send, the visitor is taken to your existing "Success" page. The small envelope picture beside "Email" goes.

**Why:** The form on the current site was never connected, so no message sent through it has reached you.

**Worth knowing:** Messages pass through OpenSendForm, Joel's form service, and Cloudflare checks that the sender is human. The new privacy page mentions both: see item 35. A visitor with JavaScript switched off can still send a message, but sees OpenSendForm's own confirmation page instead of yours.

**Approved / Revert:** ______________________

### 2. "(Powered by Un-static Forms)" removed

**What changes:** The line under the contact form goes, with its link.

**Why:** The new form does not use that service, and the link leads to an error page.

**Approved / Revert:** ______________________

### 3. Search box and comments removed

**What changes:** The search box beside your articles goes, and so does "0 comments" under their titles. The list of articles stays.

**Why:** Both need the old system to work. There are two articles, both in the list, and the comments link led nowhere.

**Approved / Revert:** ______________________

## Look

### 4. No more sideways scrolling on phones

**What changes:** Pages fit the width of the screen, and the badges shrink to fit.

**Why:** At present every page can be dragged sideways on a phone, most of all the home page.

**Approved / Revert:** ______________________

### 5. Headings and quotes adjust to the screen

**What changes:** They are smaller on phones and unchanged on a computer.

**Why:** The large quote on the home page currently breaks the word "compassionate" in two.

**Approved / Revert:** ______________________

### 6. Slightly darker purple, text and links

**What changes:** The purple of the bands and buttons is a little darker: it is the purple your menu already uses for the current page. Grey text, blue links and the copyright line are a little darker too.

**Why:** Some of it is hard to read for people with low vision, and falls short of the accessibility guideline (WCAG AA).

**Approved / Revert:** ______________________

### 7. Icons above the four steps on the home page

*Replaced by item 19.*

**What changes:** The four grey icons (speech bubbles, puzzle piece and pencil) are replaced by a short grey line.

**Why:** They come from an icon font that belongs to the old theme.

**Approved / Revert:** ______________________

### 8. Narrower text in articles

*Kept in the new article design; the list at the side is gone (item 22).*

**What changes:** The lines of text in your articles are shorter, with more space between them. Titles and the list beside the article stay where they are.

**Why:** Long, tightly spaced lines are tiring to read.

**Approved / Revert:** ______________________

### 9. Small changes of position on the home page

**What changes:** The large quote beside your portrait lines up with the rest of the page, so its lines break in different places. Two short paragraphs in the purple band, and the footer, line up with the text around them. Gaps between some sections are slightly smaller.

**Why:** They were a few millimetres out of line.

**Approved / Revert:** ______________________

## Getting around

### 10. The menu stays on screen on phones

**What changes:** The header stays at the top as you scroll, a little smaller. On a computer it already does. On every screen, the current page is also underlined in the menu, and the menu button turns into a cross while the menu is open.

**Why:** The menu is always within reach.

**Approved / Revert:** ______________________

### 11. New "back to top" button

**What changes:** A round purple button at the bottom right replaces the grey tab at the edge.

**Why:** It is easier to see and to use with a keyboard.

**Approved / Revert:** ______________________

### 12. Simple links for two items on "Useful links"

**What changes:** The Sarafina Magazine preview, with its photo and extract, becomes a plain card that links to the article. The TED article gets the same card; today only its link shows. The YouTube video still plays on the page.

**Why:** The page loads faster and does not depend on those two sites.

**Worth knowing:** The video comes from YouTube's privacy-enhanced address, and only loads when a visitor scrolls near it.

**Approved / Revert:** ______________________

## Images

### 13. Descriptions added to images

**What changes:** Your portrait and the badges get a short description for screen readers. See alt-text-review.md.

**Why:** They have none now.

**Approved / Revert:** ______________________

### 14. A website icon

**What changes:** Browser tabs show the "N" from your logo, in white on purple.

**Why:** The current site has none.

**Approved / Revert:** ______________________

## The list beside your articles

### 15. A clearer font for the article titles at the side

*No longer applies: the list is gone (item 22).*

**What changes:** The short list of article titles beside your articles uses the same font as the rest of the site.

**Why:** It is in a very thin font from your computer's system today, which is hard to read and differs from one device to another.

**Approved / Revert:** ______________________

## The footer

### 16. A web services credit

**What changes:** The last line of every page ends with "| web services Joel Marks". "Joel Marks" links to Joel's LinkedIn profile, which opens in a new tab.

**Why:** Joel asked for the credit.

**Approved / Revert:** ______________________

### 17. "Carbon neutral hosting" removed

**What changes:** The phrase goes from the last line of every page.

**Why:** Joel asked for it to be removed. It described the current host.

**Approved / Revert:** ______________________

## The Profile page

### 18. Your portrait on the Profile page

**What changes:** The photo of you from the home page also appears on the Profile page, under your name in the left column. Today that column is empty below the name.

**Why:** The empty column looked unfinished next to the long text.

**Approved / Revert:** ______________________

## Redesign, round 1

Agreed by Joel on 2026-12-21, for Nicolette to accept or revert.

### 19. New icons above the four steps on the home page

**What changes:** Interview, Sessions, Plan and Re-check each get a thin purple line icon: speech bubbles, a target, a map and a clock with an arrow. This replaces the grey lines of item 7.

**Why:** The icons say at a glance what each step is about.

**Approved / Revert:** ______________________

### 20. The contact form is on the home page

**What changes:** The form is in the last section of the home page, in that section's colours. "Contact" in the menu scrolls to it and is underlined while you are there. The old address, njmoses.com/contact/, still works: it leads to the form.

The words are new, and put the form before the phone:

| Before | Now |
| --- | --- |
| "Call +27 83 256 1104", "or drop me a line using the contact form", and on the Contact page "Contact" and "Please drop me a line using the form below. It will go directly to my email and I’ll respond as soon as I can." | **Get in touch.** "Tell me a little about what you’re looking for. Your message comes straight to me, and I’ll reply as soon as I can." Then, after the form: "Prefer to talk? Call me on +27 83 256 1104." |

*The phone number has since been removed from this section (item 32).*

**Why:** Visitors can write to you without leaving the page they are reading.

**Approved / Revert:** ______________________

### 21. A new look for the Profile page

**What changes:** Your photo is round, with a thin ring and no shadow. Your name and title move to the top of the text beside it. "Areas of expertise" become rounded labels, and each of your clients gets a tile with a small icon. The section titles are bold. No words change.

**Why:** Bullet lists hid two of the most useful parts of the page. Visitors can now take them in at a glance.

**Worth knowing:** The clients keep your order: the three sectors first, then the three organisations.

**Approved / Revert:** ______________________

### 22. A new design for your articles

**What changes:** The Articles page shows a card for each article with a photo, the title, the date, the reading time and a short extract. Each article opens with a large photo. After the text come a short box about you with your portrait, links to the neighbouring articles, and a "Get in touch" button. The list at the side is gone. The Coaching and Nicolette Moses article lists have the same look.

**Why:** The old pages were plain lists. The new ones invite people to read, and then lead them to you.

**New words:** "3 min read" and "1 min read", "Previous article", "Next article", "Read Nicolette’s profile", and, for screen readers only, "Work with Nicolette". The sentence about you is from your Profile page, and the one above the button is from your home page. The extracts are shorter: the first sentence of Unlocking Wellness, and "Some useful links to resources from around the internet."

**We need from you:** a photo for "Useful links", which shows the trees from your home page for now. Unlocking Wellness has its own photo: see item 28.

**Approved / Revert:** ______________________

### 23. nxtwell removed

**What changes:** The last line of the Unlocking Wellness article read "Author: Nicolette Moses | Also posted on nxtwell.com | Image credit, Unspash." It now reads "Author: Nicolette Moses | Image credit, Unspash." (The image credit has changed since: item 28.)

| File | Original text | Action |
| --- | --- | --- |
| `src/content/blog/unlocking-wellness-in-the-entertainment-industry-the-transformative-power-of-coaching.md` | "Also posted on nxtwell.com \| ", linked to `http://nxtwell.com` | Text and link removed |

It was the only mention on the site: there was none in any other page, image, image description or page setting.

**Why:** Joel asked for it. The link also led to an error page.

**Approved / Revert:** ______________________

### 24. Testimonials as cards

**What changes:** Each testimonial sits in its own card with a soft shadow and a large purple quote mark. The name and the role are on two lines, so "— Ben Pienaar, Theatre Maker" becomes "Ben Pienaar" with "Theatre Maker" below it. The quote on the home page shows its name and role the same way. The testimonials themselves do not change.

**Why:** It is clearer who said what.

**Approved / Revert:** ______________________

### 25. Descriptions for search engines and shared links

**What changes:** Nothing you can see on the pages. Search engines get a description of each page, and a link shared on WhatsApp or LinkedIn shows the photo of the trees with that text. Search engines are also told your business name, phone numbers and email address (all from the foot of the site), and your ACC credential. People who use a screen reader hear a title for every part of the home page: "What I offer", "About me", "How it works", "What a client says" and "My credentials and memberships".

**Why:** The site had none of this, so search engines had to guess.

**Please check these texts:**

| Page | Description |
| --- | --- |
| Home | My coaching programme offers individuals and teams support to understand their circumstances, overcome their problems, and progress toward their goals. |
| Profile | Using the skills acquired through training as an Integral Coach®, clients can expect to engage in a holistic tailor-made coaching experience from Nicolette. |
| Articles | Articles by Nicolette Moses: coaching and wellness in the entertainment industry, and useful links to resources from around the internet. |
| Testimonials | What clients say about being coached by Nicolette Moses: a theatre maker, a dance maker, an associate professor and a consultant. |
| Success | Thanks for using the contact form. You’ve submitted your message and I’ll get back to you shortly. |
| Unlocking Wellness | The entertainment industry, known for its creativity and artistry, also comes with unique challenges. |
| Useful links | Some useful links to resources from around the internet. |
| Coaching (category) | Articles in the category “Coaching” on the website of Nicolette Moses, Integral Coach. |
| Nicolette Moses (author) | Everything written by Nicolette Moses, an Integral Coach with twenty-five years in the creative sector and an ACC™ credential from the ICF. |

**Approved / Revert:** ______________________

### 26. Lighter images

**What changes:** Nothing you can see. Browsers get smaller files in a modern format: the badges, for example, go from 481 KB to 10 KB or less.

**Why:** Pages open faster, above all on phones.

**We need from you:** the original of the trees photo by Nina Swart, 2560 pixels wide or more. Ours is 1280, so it looks soft on large screens.

**Approved / Revert:** ______________________

### 27. Profile photo replaced with a new image supplied by Joel

**What changes:** The new photo of you appears on the Profile page, in the box under each article, and beside the quote on the home page. Its description for screen readers is new too: see alt-text-review.md.

**Why:** Joel supplied it.

**Approved / Revert:** ______________________

### 28. A photo for the Unlocking Wellness article, supplied by Joel

**What changes:** The article, its card and its link preview show rows of red theatre seats instead of the trees.

The last line of the article read "Image credit, Unspash." It now reads "Image credit: Yunuen Zempoaltecatl, Pexels."

**Why:** The photo suits the article, and the credit names its photographer.

**Approved / Revert:** ______________________

### 29. The form asks for email and message only

*The message box has a new hint since item 34.*

**What changes:** The "Name" box and the grey hints inside the boxes go. "Email" and "Message" must both be filled in. After a send, the visitor sees OpenSendForm's own confirmation and is not taken to your "Success" page, for now. This replaces those parts of item 1.

**Why:** The form failed on the new site, so it now uses OpenSendForm's standard version with nothing added.

**Approved / Revert:** ______________________

## Badge, contact form and phone number

Agreed by Joel on 2026-12-22, for Nicolette to accept or revert.

### 30. A fourth badge on the home page

**What changes:** The ICF badge "MCS, Mentor Coach Specialization, ACC Level" joins the three others, last in the row and at the same size. On a phone it sits under them.

**Why:** Joel supplied it.

**Please check:** the description for screen readers, in alt-text-review.md.

**Approved / Revert:** ______________________

### 31. The contact form matches its dark background throughout

**What changes:** After a send, the confirmation takes the form's place in the same dark colours. Before, a white box covered the form. Error messages are light red and appear just above the "Send" button. While a message is on its way, the button turns grey-purple with a small spinner beside it.

**New words:** "Enter a valid email address" and "Enter a message", beside a box that is not filled in correctly.

**Worth knowing:** Cloudflare's "are you human" box is now always dark (item 33). The words of the confirmation ("Message sent", "Thanks — your message has been sent.", "Send another") are OpenSendForm's.

**Why:** The form was made for a white page.

**Approved / Revert:** ______________________

### 32. One phone number, +44 7304 019530

**What changes:**

| Where | Before | Now |
| --- | --- | --- |
| Foot of every page | "+27 83 256 1104 (ZA - WhatsApp)" and "+44 79 4959 6409 (UK)" | "+44 7304 019530". A tap on it starts a call |
| Beside the contact form | "Tell me a little about what you’re looking for. Your message comes straight to me, and I’ll reply as soon as I can. Prefer to talk? Call me on +27 83 256 1104." | "Tell me a little about what you’re looking for. Your message comes straight to me, and I’ll reply as soon as I can." |
| Details for search engines | both old numbers | the new number |

**Why:** It is your only current number, and that part of the page is now about the form only.

**Please check:** the foot of the page no longer mentions WhatsApp. Is the new number on WhatsApp?

**Approved / Revert:** ______________________

### 33. Text about personal details under the form

**New words:** "We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered."

**What changes:** This text stands under the message box. The human check has its own box under it, always in dark colours, and starts only when someone uses the form. The "Send" button is at the right.

**Why:** It comes with the newest version of the form service, and tells visitors what happens to their details.

**Approved / Revert:** ______________________

### 34. A hint in the message box

**New words:** "Please use this form to request contact, don’t disclose personal details."

**What changes:** The empty message box shows this hint in light grey. It goes away when someone clicks in the box.

**Why:** It asks visitors not to send private details.

**Approved / Revert:** ______________________

### 35. Privacy page

**What changes:** The site has a short privacy page at /privacy/. The line at the bottom of every page now ends "| Privacy", which links to it. The page is not in the menu.

**What it says:** Who owns the site and is responsible for personal details, that the site sets no cookies and does not track visitors, what happens to a message sent with the contact form, and how to ask about personal details or complain.

**Why:** The contact form collects personal details, so visitors should be able to read what happens to them.

**Please check:** The policy is in your name, and you are responsible for it. Please read the whole page.

**Approved / Revert:** ______________________

## Suggestions, nothing changed

- **Spelling and grammar:** 46 suggestions in proofread.md. Please tick the ones you want.
- **The email address in the footer** could be a link, so a tap starts an email.
- **The Certified Integral Coach badge** says "through 2020". Is there a newer one?
- **The photo at the top of the home page** is 1280 pixels wide and looks soft on large screens. A larger original would help.
- **One link leads to an error page:** health24, on "Useful links".

# Client sign-off: differences from the live site

A plain-English list of where the new website will look or behave differently from the current njmoses.com. Every other word is copied exactly, including typos, which are listed in ISSUES.md.

**Draft, 2026-12-20.** Nothing is built yet. Entries marked *proposed* wait for Joel's answer to a question in plan.md. The list is completed during the build, and then goes to Nicolette.

## Wording

### 1. The contact form works

**What changes:** Messages sent from the Contact page will reach you. The fields and the "Send" button keep their wording, and visitors then see your existing "Success" page. All three fields must be filled in. The small envelope picture beside "Email" goes.

**Why:** The form on the current site was never connected, so no message sent through it has reached you.

**Worth knowing:** Messages pass through OpenSendForm, Joel's form service, and Cloudflare checks that the sender is human. The site has no privacy notice. One that mentions both would be a good idea.

**Approved / Revert:** ______________________

### 2. "(Powered by Un-static Forms)" removed (*proposed*, Q6)

**What changes:** The line under the contact form goes, with its link.

**Why:** The new form does not use that service, and the link leads to an error page.

**Approved / Revert:** ______________________

### 3. Search box and "0 comments" removed (*proposed*, Q3)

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

### 6. Slightly darker text and colours (*partly proposed*, Q10)

**What changes:** Grey text, blue links and the copyright line are a little darker. So is the purple behind white text.

**Why:** Some of it is hard to read for people with low vision, and falls short of the accessibility guideline (WCAG AA).

**Approved / Revert:** ______________________

### 7. Icons above the four steps on the home page (*proposed*, Q11)

**What changes:** The four grey icons are replaced by a simple line.

**Why:** They come from an icon font that belongs to the old theme.

**Approved / Revert:** ______________________

## Getting around

### 8. The menu stays on screen on phones (*proposed*, Q4)

**What changes:** The header stays at the top as you scroll, a little smaller. On a computer it already does. The current page is also underlined in the menu.

**Why:** The menu is always within reach.

**Approved / Revert:** ______________________

### 9. New "back to top" button

**What changes:** A round purple button at the bottom right replaces the grey tab at the edge.

**Why:** It is easier to see and to use with a keyboard.

**Approved / Revert:** ______________________

### 10. Links instead of embedded content on "Useful links" (*proposed*, Q15)

**What changes:** The Sarafina Magazine preview and the YouTube video become links that open the article and the video.

**Why:** The page loads faster, and nothing is sent to other companies before a visitor clicks.

**Approved / Revert:** ______________________

## Images

### 11. Descriptions added to images

**What changes:** Your portrait and the badges get a short description for screen readers. See alt-text-review.md.

**Why:** They have none now.

**Approved / Revert:** ______________________

### 12. A website icon (*proposed*, Q16)

**What changes:** Browser tabs show a small icon taken from your logo.

**Why:** The current site has none.

**Approved / Revert:** ______________________

## Suggestions, nothing changed

- **Phone numbers and email in the footer** could be links, so a tap starts a call or an email.
- **"Carbon neutral hosting"** in the footer describes the current host. Should it stay after the move?
- **The Certified Integral Coach badge** says "through 2020". Is there a newer one?
- **The photo at the top of the home page** is 1280 pixels wide and looks soft on large screens. A larger original would help.
- **Two links lead to error pages:** nxtwell.com in the Unlocking Wellness article, and the health24 link on "Useful links".

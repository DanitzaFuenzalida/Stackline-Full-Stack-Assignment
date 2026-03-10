## Bugs Overview 

## Security Vulnerabilities:

# Bug 1: No Click-Jacking Policy In Content-Headers

- No Content-Header means website is vulnerable to click-jacking, which could result in PII being stolen from the user. 

- Changes made: Added next.config.js file with header configuration to prevent page from loading if it detects it is being click-jacked.

# Bug 2: No XXS Protection

- No security policies in place against XXS attacks.

- Changes made: next.config.js additions in header source to prevent against XXS attacks. 

## Note: Without these changes, there is a real risk of users having their data stolen, as this is a commerce website that will deal with sensitive PII storage such as credit card information.

# UX Errors

# Bug 3: Lack of Pagination

- No pagination is present in the website, so only the first twenty items are allowed to be seen.

- Changes made to page.tsx in order to allow for pagination. Specific lines are for change are commented.

- Changes were made with as many minimal changes as possible to the original code. 

# Functionality Bugs

# Bug 4: Lack of Fuzzy Search Setup

- Search is not done though fuzzy search, causing the searched items to not be aggregated together correctly based on similarities.

- Changes done to page.tsx to allow for fuzzy searches using fuse.js. Specific lines for this change are also commented.

- Fuzzy search is the easiest one to implement for the current website. Other possible options include a setup of SQL search, which we do not have current access to, or additional third party libraries.
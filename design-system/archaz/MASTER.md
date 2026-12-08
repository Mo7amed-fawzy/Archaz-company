# ARCHAZ design system

Built using the ui-ux-pro-max architecture portfolio search and the supplied ARCHAZ brand references. The search matched a hero-led presentation, minimal Swiss structure, strong image hierarchy and restrained interaction. The industrial orange palette was not adopted: the actual portfolio uses dark surfaces and gold accents.

## Direction

Architecture-led editorial portfolio, generous spacing, large real project imagery, fine dividers and square corners. Default Arabic with a complete English counterpart. One comprehensive page per language: introduction, design and execution services, all projects, studio and board, process, contact and privacy.

## Tokens

- Background: `#f7f6f2`
- Alternate surface: `#eeeee7`
- Text: `#272e27`
- Secondary text: `#63675e`
- Dark surface: `#252d25`
- Gold on dark: `#e8cb96`
- Accent on light: `#8b682d`
- Arabic: locally hosted Noto Sans Arabic
- English: locally hosted Archivo
- Body: 16px minimum, except secondary metadata and labels
- Container: 1360px maximum, adaptive gutters

## Interaction

Native anchor navigation, visible keyboard focus, 44px minimum controls, native modal dialog for project details and images, Escape dismissal, thumbnails and explicit previous/next controls. Browser Back dismisses an opened project. Closing restores focus to its trigger without moving the underlying page. Project URLs use a project query parameter and the work anchor; old routes redirect to the matching section or project. Search and filters operate on curated projects, with clear empty states and reset.

Mobile navigation is a full-viewport modal dialog outside document flow. Opening or closing it must not change header height, document height or the underlying scroll offset. Close it before scrolling to the selected section. Escape and the close button dismiss without navigating. Background scrolling is locked only while a dialog is open.

Section links scroll explicitly to their target, with a fixed-header offset and heading focus. The navigation highlights the section currently in view using aria-current="location". Language switching keeps that section. Preserve native Back/Forward restoration and deep links. Global smooth scrolling remains disabled; reduced motion makes explicit anchor movement immediate. The existing route crossfade applies only when changing localized routes, never to anchor navigation.

## Motion

Three connected moments: a one-shot architectural curtain and whole-line headline reveal in the hero; one finite concept-to-visualization reveal using actual Jonathan Villa assets; restrained pointer depth and light on project images. Below-fold cards enter once using the same reveal language. No autoplaying media, animation loops or blocking intro.

Every viewport uses a brief viewport-entry reveal with a replay button. The scene never pins, changes document height after hydration, or consumes extra scroll distance. Native scrolling remains untouched. The concept image is a massing study and the final image an architectural visualization, not completed-construction photography.

The four process markers draw a check sequentially as they enter the viewport. Each square compresses gently over 280ms, then its check draws over 460ms before the next step begins; an offscreen next step waits until visible. The sequence runs once per mount in content order, including RTL grids. Reduced motion and missing animation support show completed checks immediately. These decorative checks do not indicate a submitted inquiry or live project status.

Project filters animate each keyed card with React ViewTransition, keeping the staggered layout and native filtering as a fallback. Gallery photographs fade only after loading. Project dialogs have a short exit before native dismissal; Escape, Back, focus restoration and scroll locking remain intact. Mobile navigation uses progressive CSS entry/exit transitions. A thin header line shows scroll progress without React updates per frame. Buttons provide subtle press feedback; service arrows mirror in RTL.

Use platform CSS, IntersectionObserver, Web Animations and requestAnimationFrame without extra animation dependencies. No React state updates per frame. Scope listeners to mounted components, stop frames outside the scene, clean up on unmount, and respond to live reduced-motion preference changes. HTML stays readable without JavaScript; reduced motion shows the final render immediately. Keyboard focus reveals prepared content immediately. Pointer depth is restricted to fine mouse pointers.

## Content

Use source project identities and source-backed locations. Distinguish visualization from completed-project photography. Do not invent figures, executive identities, testimonials or delivery promises. Contact form prepares a user-controlled WhatsApp draft without claiming submission.

## Scope

The project implements the public portfolio. CMS, persistent inquiries, authentication and commerce are outside this version. Original downloaded material remains in the sibling imports directory.

# Follow Button UI Upgrade

Responsive HTML/CSS/JavaScript reconstruction of the **FOLLOW BUTTON UI UPGRADE** shown in the supplied 12.07-second video.

## Recreated from the video

### Basic Follow Button UI
- White profile card.
- Circular Alex Morgan portrait.
- Name and `1,245 followers` count.
- Blue Follow button that changes to Following when clicked.

### Premium Follow Button UI
- Lavender card with layered neumorphic shadows.
- Framed circular profile portrait.
- Alex Morgan name and animated follower count.
- Neumorphic Follow/Following pill button.
- Notification bell appears after following.
- Bell pop-in animation and notification ringing state.
- Small celebratory particle animation.
- Follower count changes between 1,245 and 1,246.

## Interactions
- Basic and Premium follow states work independently.
- Premium follow toggles the follower count.
- Premium notification bell appears only while following.
- Bell toggles notification state.
- Accessible pressed states and live feedback text.
- Responsive mobile and desktop layout.
- Reduced-motion preferences supported.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
follow-button-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
│   └── alex-morgan.jpg
└── README.md
```

## Source fidelity and limitations
The video visibly shows `.premium-card`, `.avatar-wrap`, `.profile-info`, `.premium-actions`, `.premium-btn`, `.bell-btn`, `.count`, and the `followBtn` click handler. The displayed JavaScript toggles the following state, toggles button/bell classes, and updates the count between `1,245` and `1,246`. The CSS panel shows the lavender premium card, neumorphic button shadows, and `bell-pop` animation. These visible patterns are reflected in this project. The small code panels do not expose every original line, so this is a complete runnable reconstruction, not a byte-for-byte extraction. Follow and notification states are local UI demo behavior; there is no social network/API integration.

# Local fonts

These Latin variable WOFF2 files are the same font assets used by the previous
`next/font/google` configuration, copied from a successful production build.
`app/layout.tsx` loads them with `next/font/local`, so subsequent builds do not
need to download fonts from Google. Keep these files in version control.

| Font | Weight range | CSS variable | License |
| --- | --- | --- | --- |
| Geist | 100–900 | `--font-sans` | [SIL Open Font License](./geist-OFL.txt) |
| Fredoka | 300–700 | `--font-heading` | [SIL Open Font License](./fredoka-OFL.txt) |
| DM Sans | 100–1000 | `--font-body` | [SIL Open Font License](./dm-sans-OFL.txt) |

The font families and license notices are maintained in the official Google Fonts
repository: [Geist](https://github.com/google/fonts/tree/main/ofl/geist),
[Fredoka](https://github.com/google/fonts/tree/main/ofl/fredoka), and
[DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans).

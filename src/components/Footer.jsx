import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__quote">
        「生きることとは、苦しむことではない。苦しむことは、生きることの副産物にすぎない。」
      </p>
      <p className="footer__credit">
        {profile.name} ({profile.years})
      </p>
      <p className="footer__note">
        このサイトは学習・紹介目的のポートフォリオです。
      </p>
    </footer>
  )
}

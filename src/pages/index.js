import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Icon from '@site/src/components/Icon';

const ABOUT = [
  {icon: 'graduation', title: 'Ingénieur diplômé', text: "Diplômé de l'EICNAM Paris."},
  {icon: 'cloud', title: 'Cloud et SRE/DevOps', text: 'Spécialisé en systèmes distribués, cloud et SRE/DevOps.'},
  {
    icon: 'briefcase',
    title: 'CEO',
    text: <>De <Link to="https://www.comwork.io">comwork.io</Link> et <Link to="https://www.cwcloud.tech">cwcloud</Link>.</>,
  },
  {
    icon: 'clock',
    title: "Plus de 13 ans d'expérience",
    text: 'En DevOps, cloud, développement backend et architectures microservices.',
  },
];

const TUTORIALS = [
  {icon: 'terminal', topic: 'Shell', title: 'Cours complet sur la programmation Shell', to: '/docs/shell/prog-shell'},
  {icon: 'terminal', topic: 'Shell', title: "Quelques bonnes pratiques dans l'écriture de scripts en Bash", to: '/docs/shell/bash-bonnes-pratiques'},
  {icon: 'terminal', topic: 'Shell', title: "Liste d'exercices shell scripts corrigés", to: '/docs/shell/exercices-shell'},
  {icon: 'coffee', topic: 'Java', title: 'FAQ sur les tests en Java', to: '/docs/java/faq-tests'},
  {icon: 'database', topic: 'Bases de données', title: 'Initiation à la conception de bases de données relationnelles avec MERISE', to: '/docs/bdd/initiation-merise'},
  {icon: 'users', topic: 'Divers', title: 'Présentation des méthodes agiles et Scrum', to: '/docs/divers/agile_scrum'},
];

const SITE = 'https://www.ineumann.fr/';

// For the search engines: who the site is about
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}#person`,
      name: 'Idriss Neumann',
      url: SITE,
      image: `${SITE}img/authors/idriss-neumann.jpeg`,
      jobTitle: 'CEO',
      worksFor: {'@type': 'Organization', name: 'CWCloud', url: 'https://www.cwcloud.tech'},
      knowsAbout: ['Systèmes distribués', 'Cloud', 'SRE', 'DevOps', 'Microservices'],
      sameAs: [
        'https://www.linkedin.com/in/idrissneumann',
        'https://github.com/idrissneumann',
        'https://stackoverflow.com/users/2900196',
        'https://www.youtube.com/channel/UCC2MNPcLGd_yrfwdEFvnByg',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}#website`,
      name: 'Idriss Neumann',
      url: SITE,
      inLanguage: 'fr',
      publisher: {'@id': `${SITE}#person`},
    },
  ],
};

export default function Home() {
  return (
    <Layout
      title="Tutoriels, blog et CV"
      description="Page personnelle d'Idriss Neumann, ingénieur en systèmes distribués, cloud et SRE/DevOps : tutoriels Shell, Java et bases de données, articles de blog et CV.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Head>
      <header className="in-hero">
        <div className="container in-hero-inner">
          <div>
            <h1 className="in-hero-title">Idriss Neumann</h1>
            <p className="in-hero-text">
              Ingénieur spécialisé en systèmes distribués, cloud et SRE/DevOps. Vous trouverez ici mes tutoriels,
              mes articles de blog et mon CV à jour.
            </p>
            <div className="in-actions">
              <Link className="in-btn in-btn-primary" to="/docs">Lire les tutoriels</Link>
              <Link className="in-btn in-btn-ghost" to="/docs/cv">Voir mon CV</Link>
            </div>
          </div>
          <img className="in-hero-photo" src="/img/authors/idriss-neumann.jpeg" alt="Idriss Neumann" />
        </div>
      </header>
      <main>
        <section className="in-section">
          <div className="container">
            <h2 className="in-h2">Je me présente</h2>
            <ul className="in-about">
              {ABOUT.map((a) => (
                <li key={a.title}>
                  <span className="in-ic"><Icon name={a.icon} /></span>
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="in-section in-soft">
          <div className="container">
            <h2 className="in-h2">Tutoriels</h2>
            <p className="in-lead">
              Je les ai rédigés ou co-rédigés en licence open source. À l'origine, ils étaient publiés
              sur <Link to="https://developpez.com">developpez.com</Link>, entre 2009 et 2016.
            </p>
            <div className="in-grid">
              {TUTORIALS.map((t) => (
                <Link key={t.to} to={t.to} className="in-card">
                  <span className="in-card-topic"><Icon name={t.icon} size={16} />{t.topic}</span>
                  <h3>{t.title}</h3>
                  <span className="in-card-go"><Icon name="arrow" size={18} /></span>
                </Link>
              ))}
            </div>
            <p className="in-licence">
              Les licences sont précisées pour chacun des tutoriels. Lorsque ce n'est pas le cas, il s'agit de la
              licence <Link to="https://creativecommons.org/licenses/by-nc-sa/3.0/deed.fr">CC BY-NC-SA 3.0</Link>.
            </p>
          </div>
        </section>
        <section className="in-section">
          <div className="container">
            <div className="in-band">
              <div>
                <h2 className="in-h2">Mes publications récentes</h2>
                <p>
                  Aujourd'hui, je publie davantage d'articles sur le blog de CWCloud, en anglais, et des tutoriels dans sa
                  documentation, en anglais et <Link to="https://doc.cwcloud.tech/docs/translations/fr/tutorials/">traduits en français</Link>.
                </p>
              </div>
              <div className="in-actions">
                <Link className="in-btn in-btn-primary" to="https://www.cwcloud.tech/blog">Blog de CWCloud</Link>
                <Link className="in-btn in-btn-ghost" to="https://doc.cwcloud.tech/docs/tutorials">Documentation</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

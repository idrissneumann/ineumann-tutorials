# Page personnelle d'Idriss Neumann

Je me présente, Idriss Neumann :
* Ingénieur diplômé de l'EICNAM Paris
* Ingénieur spécialisé en systèmes distribués, cloud et SRE/DevOps
* CEO de [comwork.io](https://www.comwork.io) et [cwcloud](https://www.cwcloud.tech)
* Plus de 13 ans d'expérience en DevOps, Cloud, développement backend et architectures microservices

Ce site comporte un ensemble de tutoriels et articles de blogs que j'ai rédigés ou co-rédigés en licence opensource qui à l'origine étaient publiés sur [developpez.com](https://developpez.com) entre 2009 et 2016. Ce site comporte également mon [CV à jour](./docs/cv/README.md).

Aujourd'hui, je publie davantage d'articles sur le [blog de CWCloud](https://www.cwcloud.tech/blog) en anglais, et des tutoriels sur la [documentation de CWCloud](https://doc.cwcloud.tech/docs/tutorials) (en anglais et [traduits en français ici](https://doc.cwcloud.tech/docs/translations/fr/tutorials/)).

Les licences seront précisées pour chacun des tutoriels, lorsque ce n'est pas le cas, il s'agira de la licence [![cc-by-nc-sa](./docs/img/cc-by-nc-sa.png)](https://creativecommons.org/licenses/by-nc-sa/3.0/deed.fr).

## Tutoriels

### Shell

* [Cours complet sur la programmation Shell](./docs/shell/prog-shell/README.md)
* [Quelques bonnes pratiques dans l'écriture de scripts en Bash](./docs/shell/bash-bonnes-pratiques.md)
* [Liste d'exercices shell scripts corrigés](./docs/shell/exercices-shell.md)

### Java

* [FAQ sur les tests en Java](./docs/java/faq-tests/README.md)

### Bases de données

* [Initiation à la conception de bases de données relationnelles avec MERISE](./docs/bdd/initiation-merise.md)

### Divers

* [Présentation des méthodes agiles et Scrum](./docs/divers/agile_scrum.md)

## Développement

Le site est fait avec [Docusaurus](https://docusaurus.io) :

* `docs/` : les tutoriels et le CV
* `blog/` : les articles
* `src/` : la page d'accueil et le style
* `static/` : les images du site et les CV en PDF

```shell
pnpm install
pnpm start
```

L'image qui est mise en production, sur http://localhost:3000 :

```shell
docker compose -f docker-compose-local.yml up --build
```

Le conteneur lit ces variables d'environnement à son démarrage :

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `CWCLOUD_CONTACT_FORM_ID` | L'identifiant du formulaire de contact CWCloud | vide : le formulaire dit qu'il n'est pas configuré |
| `CWCLOUD_API_URL` | L'adresse de l'API de CWCloud | `https://api.cwcloud.tech` |

La version du site est dans le fichier `VERSION`. La CI la publie dans `/manifest.json`, avec le dernier commit.

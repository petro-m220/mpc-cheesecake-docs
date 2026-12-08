import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

// Список разделов для главной страницы — здесь можно менять названия, описания и ссылки
const SectionsList = [
  {
    title: 'Базовые адреса сред, авторизация по токену и первый запрос к каталогу чизкейков за 2 минуты',
    description: 'Страница с разделами.',
    link: '/docs/category/руководства-и-сценарии',
    buttonText: 'Перейти к разделам',
  },
  {
    title: 'Примеры интеграции на Python и TypeScript, импорт в Postman и словарь терминов MPC API',
    description: 'Страница с разделами.',
    link: '/docs/category/инструменты-и-справочники',
    buttonText: 'Перейти к разделам',
  },
  {
    title: 'Интерактивная документация эндпоинтов: витрина десертов, оформление и отслеживание заказов',
    description: 'Интерактивная спецификация OpenAPI с примерами запросов, ответов и возможностью протестировать методы.',
    link: '/docs/api/maryps-cheesecake-api-mpc',
    buttonText: 'Перейти к API',
  },
];

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/category/руководства-и-сценарии">
            Открыть документацию
          </Link>
        </div>
      </div>
    </header>
  );
}

function SectionCard({ title, description, link, buttonText }) {
  return (
    <div className={clsx('col col--4', styles.cardCol)}>
      <div className={styles.card}>
        <Heading as="h3">{title}</Heading>
        <p className={styles.cardDesc}>{description}</p>
        <Link className="button button--primary button--block" to={link}>
          {buttonText}
        </Link>
      </div>
    </div>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Главная | ${siteConfig.title}`}
      description="Документация по проекту MaryP's Cheesecake API (MPC) — REST API кондитерской студийных чизкейков">
      <HomepageHeader />
      <main className={styles.mainSection}>
        <div className="container">
          <div className="row">
            {SectionsList.map((props, idx) => (
              <SectionCard key={idx} {...props} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
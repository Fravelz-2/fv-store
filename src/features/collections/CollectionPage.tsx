import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon, ArrowLeftIcon, ShoppingBagIcon } from "lucide-react";

import { SkipToMain } from "@/components/layout/SkipToMain";
import { CHANNEL_STOREFRONTS } from "@/lib/nav";
import { SITE_NAME } from "@/lib/site";

import { getCollection, type CollectionSlug } from "./collections";
import styles from "./CollectionPage.module.css";

export function CollectionPage({ slug }: { slug: CollectionSlug }) {
  const collection = getCollection(slug);
  const {
    assets,
    banner,
    description,
    headline,
    internationalShippingPlanned,
    items,
    merchAlt,
    name,
    theme,
  } = collection;

  return (
    <div className={`${styles.page} ${styles[theme]}`}>
      <SkipToMain />
      <header className={styles.masthead}>
        <div className={styles.mastheadInner}>
          <Link href="/" className={styles.storeLink}>
            <ArrowLeftIcon aria-hidden="true" size={16} />
            <span>{SITE_NAME}</span>
          </Link>
          <nav
            aria-label="Tiendas de los canales"
            className={styles.channelNav}
          >
            {CHANNEL_STOREFRONTS.map((channel) => (
              <Link
                key={channel.slug}
                href={`/${channel.slug}`}
                className={styles.channelLink}
                aria-current={slug === channel.slug ? "page" : undefined}
              >
                {channel.name}
              </Link>
            ))}
          </nav>
          <Link href="/carrito" className={styles.cartLink}>
            <ShoppingBagIcon aria-hidden="true" size={18} />
            <span>Carrito</span>
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="collection-heading">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <div className={styles.identity}>
                <Image
                  className={styles.brandLogo}
                  src={`${assets}/logo.webp`}
                  alt=""
                  width={64}
                  height={64}
                />
                <span>{name}</span>
              </div>
              <h1 className={styles.heroTitle} id="collection-heading">
                {headline}
              </h1>
              <p className={styles.heroDescription}>{description}</p>
              <a href="#coleccion" className={styles.heroAction}>
                Explorar colección
                <ArrowDownIcon aria-hidden="true" size={18} />
              </a>
            </div>

            <figure className={styles.heroMedia}>
              <div className={styles.merchImage}>
                <Image
                  src={`${assets}/merch.webp`}
                  alt={merchAlt}
                  fill
                  preload
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 700px"
                />
              </div>
              <figcaption className={styles.mediaCaption}>
                Vista conceptual de la colección
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="coleccion"
          className={styles.lineup}
          aria-labelledby="lineup-heading"
        >
          <div className={styles.lineupInner}>
            <div className={styles.lineupHeader}>
              <h2 className={styles.lineupTitle} id="lineup-heading">
                La colección
              </h2>
              <p className={styles.lineupIntro}>
                Colección en preparación.
                {internationalShippingPlanned
                  ? " Envío internacional previsto."
                  : null}
              </p>
            </div>
            <ul className={styles.lineupGrid}>
              {items.map(({ title, description, icon: ItemIcon }) => (
                <li className={styles.lineupCard} key={title}>
                  <ItemIcon
                    aria-hidden="true"
                    className={styles.itemIcon}
                    size={24}
                  />
                  <h3 className={styles.itemTitle}>{title}</h3>
                  <p className={styles.itemDescription}>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <figure className={styles.banner}>
          <Image
            className={styles.bannerImage}
            src={`${assets}/banner.webp`}
            alt={banner.alt}
            width={banner.width}
            height={banner.height}
            sizes="(max-width: 1200px) 100vw, 1120px"
          />
        </figure>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.storeLink}>
            <ArrowLeftIcon aria-hidden="true" size={16} />
            <span>Volver a {SITE_NAME}</span>
          </Link>
          <nav aria-label="Otras tiendas" className={styles.channelNav}>
            {CHANNEL_STOREFRONTS.filter((channel) => channel.slug !== slug).map(
              (channel) => (
                <Link
                  className={styles.channelLink}
                  key={channel.slug}
                  href={`/${channel.slug}`}
                >
                  {channel.name}
                </Link>
              ),
            )}
          </nav>
        </div>
      </footer>
    </div>
  );
}

import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { STORE_NAME } from './contact';

export interface PageInfo {
  title: string;
  description: string;
  keywords: string[];
  image: string;
  path: string;
}

/** Actualiza título y metadatos al navegar (buscadores que ejecutan JavaScript). */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set(page: PageInfo) {
    const title = page.title === STORE_NAME ? STORE_NAME : `${page.title} · ${STORE_NAME}`;
    const image = new URL(page.image, this.document.baseURI).href;
    const url = new URL(page.path, this.document.baseURI).href;
    this.title.setTitle(title);
    const names = {
      description: page.description,
      keywords: page.keywords.filter(Boolean).join(', '),
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': page.description,
      'twitter:image': image,
    };
    for (const [name, content] of Object.entries(names)) this.meta.updateTag({ name, content });
    const properties = { 'og:title': title, 'og:description': page.description, 'og:image': image, 'og:url': url };
    for (const [property, content] of Object.entries(properties)) this.meta.updateTag({ property, content });
  }
}

lumpiambakcun-web/
├── .claude/
│   └── settings.local.json
├── docs/
│   ├── admin.md
│   ├── ckeditor.md
│   ├── dnd-kit.md
│   ├── embla-carousel.md
│   ├── figcraft.md
│   ├── media.md
│   ├── midtrans.md
│   ├── react-day-picker.md
│   ├── resend.md
│   ├── sanitize-html.md
│   ├── seo.md
│   ├── shadcn-ui.md
│   ├── sonner.md
│   ├── supabase.md
│   └── zod.md
├── public/
│   ├── icons/
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   └── mstile-150x150.png
│   ├── images/
│   │   ├── 404/
│   │   │   └── piring-lumpia.webp
│   │   ├── brand/
│   │   │   ├── emblem.webp
│   │   │   ├── halal.webp
│   │   │   ├── logo-footer.webp
│   │   │   ├── logo-wordmark-white.webp
│   │   │   ├── pattern-krem.webp
│   │   │   └── pattern.webp
│   │   ├── doodles/
│   │   │   ├── doodle-01.webp
│   │   │   ├── doodle-02.webp
│   │   │   ├── doodle-03.webp
│   │   │   ├── doodle-04.webp
│   │   │   ├── doodle-05.webp
│   │   │   ├── doodle-06.webp
│   │   │   ├── doodle-07.webp
│   │   │   ├── doodle-08.webp
│   │   │   ├── doodle-09.webp
│   │   │   ├── doodle-10.webp
│   │   │   ├── doodle-11.webp
│   │   │   ├── doodle-lumpia-oval.webp
│   │   │   └── doodle-piscok.webp
│   │   ├── hero/
│   │   │   └── piring-lumpia.webp
│   │   ├── icons/
│   │   │   ├── gofood.webp
│   │   │   ├── grabfood.webp
│   │   │   └── shopeefood.webp
│   │   ├── katalog/
│   │   │   ├── goreng.webp
│   │   │   └── mentah.webp
│   │   ├── menu/
│   │   │   ├── detail/
│   │   │   │   ├── lumpia-1.webp
│   │   │   │   ├── lumpia-2.webp
│   │   │   │   ├── lumpia-3.webp
│   │   │   │   ├── pisang-coklat-1.webp
│   │   │   │   ├── pisang-coklat-2.webp
│   │   │   │   ├── pisang-coklat-3.webp
│   │   │   │   ├── tahu-bakso-1.webp
│   │   │   │   ├── tahu-bakso-2.webp
│   │   │   │   ├── tahu-bakso-3.webp
│   │   │   │   ├── tahu-rebung-1.webp
│   │   │   │   ├── tahu-rebung-2.webp
│   │   │   │   └── tahu-rebung-3.webp
│   │   │   ├── lumpia-frozen.webp
│   │   │   ├── lumpia-goreng.webp
│   │   │   ├── pisang-coklat-frozen.webp
│   │   │   ├── pisang-coklat-goreng.webp
│   │   │   ├── tahu-bakso-frozen.webp
│   │   │   ├── tahu-bakso-goreng.webp
│   │   │   ├── tahu-rebung-frozen.webp
│   │   │   └── tahu-rebung-goreng.webp
│   │   ├── peta/
│   │   │   └── peta-google.webp
│   │   └── reviewers/
│   │       ├── chrisna-n.webp
│   │       ├── ekka-n.webp
│   │       └── inggit-n.webp
│   └── browserconfig.xml
├── scripts/
│   ├── seed/
│   │   └── articles-data.ts
│   ├── create-admin.ts
│   └── seed-articles.ts
├── src/
│   ├── app/
│   │   ├── (share)/
│   │   │   └── share/
│   │   │       └── page.tsx
│   │   ├── (site)/
│   │   │   ├── artikel/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── cara-pesan/
│   │   │   │   └── page.tsx
│   │   │   ├── checkout/
│   │   │   │   ├── actions.ts
│   │   │   │   └── page.tsx
│   │   │   ├── lokasi/
│   │   │   │   └── page.tsx
│   │   │   ├── menu/
│   │   │   │   ├── [slug]/
│   │   │   │   │   ├── opengraph-image.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── pesanan/
│   │   │   │   └── [kode]/
│   │   │   │       ├── nota/
│   │   │   │       │   └── route.ts
│   │   │   │       └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── not-found.tsx
│   │   │   └── page.tsx
│   │   ├── admin/
│   │   │   ├── (auth)/
│   │   │   │   ├── atur-password/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── lupa-password/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── actions.ts
│   │   │   │   └── layout.tsx
│   │   │   ├── (panel)/
│   │   │   │   ├── akun/
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── artikel/
│   │   │   │   │   ├── [id]/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── baru/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── faq/
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── footer/
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── header/
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── produk/
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── actions.ts
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── midtrans/
│   │   │   │   └── notification/
│   │   │   │       └── route.ts
│   │   │   └── revalidate/
│   │   │       └── route.ts
│   │   ├── auth/
│   │   │   └── confirm/
│   │   │       └── route.ts
│   │   ├── apple-icon.png
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── icon.png
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── assets/
│   │   └── og/
│   │       ├── emblem.png
│   │       ├── menu-lumpia.jpg
│   │       ├── menu-pisang-coklat.jpg
│   │       ├── menu-tahu-bakso.jpg
│   │       ├── menu-tahu-rebung.jpg
│   │       └── plate.png
│   ├── components/
│   │   ├── admin/
│   │   │   ├── account-card.tsx
│   │   │   ├── account-content.tsx
│   │   │   ├── account-dialog.tsx
│   │   │   ├── account-row.tsx
│   │   │   ├── active-badge.tsx
│   │   │   ├── add-order-button.tsx
│   │   │   ├── add-order-dialog.tsx
│   │   │   ├── add-product-button.tsx
│   │   │   ├── admin-header.tsx
│   │   │   ├── admin-sidebar-nav.tsx
│   │   │   ├── admin-sidebar.tsx
│   │   │   ├── article-edit-content.tsx
│   │   │   ├── article-editor.tsx
│   │   │   ├── article-form.tsx
│   │   │   ├── article-row-actions.tsx
│   │   │   ├── article-table.tsx
│   │   │   ├── articles-content.tsx
│   │   │   ├── auth-form.tsx
│   │   │   ├── auth-shell.tsx
│   │   │   ├── auto-grow-textarea.tsx
│   │   │   ├── change-email-dialog.tsx
│   │   │   ├── change-password-dialog.tsx
│   │   │   ├── choice-chips.tsx
│   │   │   ├── currency-field.tsx
│   │   │   ├── dialog-form.tsx
│   │   │   ├── edit-order-dialog.tsx
│   │   │   ├── editable-list.tsx
│   │   │   ├── faq-content.tsx
│   │   │   ├── faq-dialog.tsx
│   │   │   ├── faq-form.tsx
│   │   │   ├── faq-list.tsx
│   │   │   ├── faq-row-actions.tsx
│   │   │   ├── field-prefix.tsx
│   │   │   ├── footer-settings-content.tsx
│   │   │   ├── form-section.tsx
│   │   │   ├── google-preview.tsx
│   │   │   ├── header-content.tsx
│   │   │   ├── icon-picker.tsx
│   │   │   ├── link-fields.tsx
│   │   │   ├── manual-order-form.tsx
│   │   │   ├── order-row-actions.tsx
│   │   │   ├── order-status-badge.tsx
│   │   │   ├── orders-content.tsx
│   │   │   ├── orders-live-filters.tsx
│   │   │   ├── orders-pagination.tsx
│   │   │   ├── orders-skeleton.tsx
│   │   │   ├── orders-table.tsx
│   │   │   ├── page-header.tsx
│   │   │   ├── password-field.tsx
│   │   │   ├── pending-email-notice.tsx
│   │   │   ├── phone-field.tsx
│   │   │   ├── photo-dropzone.tsx
│   │   │   ├── photo-field.tsx
│   │   │   ├── pickup-picker.tsx
│   │   │   ├── product-dialog.tsx
│   │   │   ├── product-form.tsx
│   │   │   ├── product-picker.tsx
│   │   │   ├── product-row-actions.tsx
│   │   │   ├── product-table.tsx
│   │   │   ├── products-content.tsx
│   │   │   ├── profile-menu-view.tsx
│   │   │   ├── profile-menu.tsx
│   │   │   ├── quantity-stepper.tsx
│   │   │   ├── reset-link-notice.tsx
│   │   │   ├── select-with-custom.tsx
│   │   │   ├── settings-form.tsx
│   │   │   ├── settings-skeleton.tsx
│   │   │   ├── site-footer-form.tsx
│   │   │   ├── site-header-form.tsx
│   │   │   ├── sortable-rows.tsx
│   │   │   ├── styles.ts
│   │   │   ├── table-card.tsx
│   │   │   └── table-skeleton.tsx
│   │   ├── icons/
│   │   │   ├── brand-icons.tsx
│   │   │   └── social-icon.tsx
│   │   ├── layout/
│   │   │   ├── brand-logo.tsx
│   │   │   ├── footer-link-column.tsx
│   │   │   ├── footer-styles.ts
│   │   │   ├── header-row.tsx
│   │   │   ├── menu-toggle.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   ├── nav-links.tsx
│   │   │   ├── site-footer.tsx
│   │   │   ├── site-header.tsx
│   │   │   ├── site-link.tsx
│   │   │   ├── site-shell.tsx
│   │   │   └── top-bar.tsx
│   │   ├── providers/
│   │   │   └── site-contact-provider.tsx
│   │   ├── sections/
│   │   │   ├── article-body.tsx
│   │   │   ├── article-card.tsx
│   │   │   ├── article-grid.tsx
│   │   │   ├── artikel-empty.tsx
│   │   │   ├── checkout-card.tsx
│   │   │   ├── checkout-content.tsx
│   │   │   ├── checkout-form.tsx
│   │   │   ├── copy-order-link-button.tsx
│   │   │   ├── delivery-options.tsx
│   │   │   ├── faq.tsx
│   │   │   ├── feature-card.tsx
│   │   │   ├── features.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── location-info-card.tsx
│   │   │   ├── location.tsx
│   │   │   ├── menu-browser.tsx
│   │   │   ├── menu-section.tsx
│   │   │   ├── not-found-hero.tsx
│   │   │   ├── order-apps.tsx
│   │   │   ├── order-banner.tsx
│   │   │   ├── order-card.tsx
│   │   │   ├── order-methods.tsx
│   │   │   ├── order-section.tsx
│   │   │   ├── order-status-card.tsx
│   │   │   ├── order-status-content.tsx
│   │   │   ├── order-steps.tsx
│   │   │   ├── order-summary.tsx
│   │   │   ├── payment-method-options.tsx
│   │   │   ├── price-card.tsx
│   │   │   ├── price-catalog.tsx
│   │   │   ├── product-actions.tsx
│   │   │   ├── product-card.tsx
│   │   │   ├── product-detail.tsx
│   │   │   ├── product-gallery.tsx
│   │   │   ├── product-grid.tsx
│   │   │   ├── quick-order-panel.tsx
│   │   │   ├── quick-order-product-card.tsx
│   │   │   ├── quick-order.tsx
│   │   │   ├── related-products.tsx
│   │   │   ├── resume-payment.tsx
│   │   │   ├── share-link-button.tsx
│   │   │   ├── share-order-button.tsx
│   │   │   ├── share-profile.tsx
│   │   │   ├── step-card.tsx
│   │   │   ├── testimonial-card.tsx
│   │   │   ├── testimonials-carousel.tsx
│   │   │   ├── testimonials.tsx
│   │   │   ├── use-drag-scroll.ts
│   │   │   └── whatsapp-card.tsx
│   │   ├── seo/
│   │   │   ├── json-ld.tsx
│   │   │   └── organization-json-ld.tsx
│   │   ├── shared/
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── channel-card.tsx
│   │   │   ├── channel-logos.tsx
│   │   │   ├── confirm-dialog.tsx
│   │   │   ├── container.tsx
│   │   │   ├── cta-band.tsx
│   │   │   ├── date-picker.tsx
│   │   │   ├── doodle.tsx
│   │   │   ├── empty-state.tsx
│   │   │   ├── form-field.tsx
│   │   │   ├── icon-badge.tsx
│   │   │   ├── info-row.tsx
│   │   │   ├── map-link.tsx
│   │   │   ├── page-shell.tsx
│   │   │   ├── password-input.tsx
│   │   │   ├── rating-stars.tsx
│   │   │   ├── responsive-dialog.tsx
│   │   │   ├── scroll-reveal.tsx
│   │   │   ├── section-heading.tsx
│   │   │   ├── section.tsx
│   │   │   ├── select-field.tsx
│   │   │   ├── snap-script.tsx
│   │   │   ├── stable-height.tsx
│   │   │   ├── submit-button.tsx
│   │   │   ├── time-select.tsx
│   │   │   ├── titled-section.tsx
│   │   │   ├── whatsapp-button.tsx
│   │   │   └── whatsapp-link.tsx
│   │   └── ui/
│   │       ├── accordion.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── carousel.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── popover.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── sonner.tsx
│   │       ├── switch.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── toggle-group.tsx
│   │       ├── toggle.tsx
│   │       └── tooltip.tsx
│   ├── config/
│   │   ├── admin.ts
│   │   ├── hidden-pages.ts
│   │   ├── site-defaults.ts
│   │   └── site.ts
│   ├── content/
│   │   ├── artikel.ts
│   │   ├── beranda.ts
│   │   ├── cara-pesan.ts
│   │   ├── checkout.ts
│   │   ├── doodles.ts
│   │   ├── lokasi.ts
│   │   ├── menu.ts
│   │   ├── not-found.ts
│   │   └── share.ts
│   ├── fonts/
│   │   ├── AtypKido-Bold.otf
│   │   ├── AtypKido-Medium.otf
│   │   └── AtypKido-Semibold.otf
│   ├── hooks/
│   │   ├── use-mobile.ts
│   │   └── use-transient-state.ts
│   ├── lib/
│   │   ├── email/
│   │   │   ├── auth-emails.ts
│   │   │   ├── layout.ts
│   │   │   └── resend.ts
│   │   ├── supabase/
│   │   │   ├── admin.ts
│   │   │   ├── client.ts
│   │   │   ├── middleware.ts
│   │   │   └── server.ts
│   │   ├── admin-articles.ts
│   │   ├── admin-auth.ts
│   │   ├── admin-faqs.ts
│   │   ├── admin-order-options.ts
│   │   ├── admin-orders.ts
│   │   ├── admin-products.ts
│   │   ├── admin-site-settings.ts
│   │   ├── admin-storage.ts
│   │   ├── articles.ts
│   │   ├── cache-tags.ts
│   │   ├── checkout.ts
│   │   ├── cms.ts
│   │   ├── currency.ts
│   │   ├── faqs.ts
│   │   ├── form-data.ts
│   │   ├── format.ts
│   │   ├── initials.ts
│   │   ├── manual-order-values.ts
│   │   ├── midtrans.ts
│   │   ├── og.tsx
│   │   ├── order-nota.tsx
│   │   ├── order-url.ts
│   │   ├── orders.ts
│   │   ├── password-rules.ts
│   │   ├── product-options.ts
│   │   ├── products.ts
│   │   ├── profiles.ts
│   │   ├── purge-site-cache.ts
│   │   ├── reveal.ts
│   │   ├── sanitize-article.ts
│   │   ├── seo.ts
│   │   ├── site-links.ts
│   │   ├── site-settings-schema.ts
│   │   ├── site-settings.ts
│   │   ├── slug.ts
│   │   ├── snap.ts
│   │   ├── structured-data.ts
│   │   ├── utils.ts
│   │   └── whatsapp.ts
│   └── proxy.ts
├── supabase/
│   └── migrations/
│       ├── 20261120031054_init.sql
│       ├── 20261124000000_orders.sql
│       ├── 20261124010000_orders_grants.sql
│       ├── 20261125000000_orders_manual.sql
│       ├── 20261125010000_profiles.sql
│       ├── 20261126000000_cms.sql
│       ├── 20261126010000_products_single_page.sql
│       ├── 20261126020000_product_unit_pcs.sql
│       ├── 20261126030000_articles.sql
│       ├── 20261126040000_site_settings.sql
│       ├── 20261130060646_orders_delivery_fee.sql
│       └── 20261130062629_orders_delete_grant.sql
├── .env.example
├── .gitignore
├── .mcp.json
├── AGENTS.md
├── bun.lock
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── README.md
├── rules.md
├── structure.md
└── tsconfig.json

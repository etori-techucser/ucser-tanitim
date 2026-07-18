# UÇSER — Akıllı Restoran Sistemleri

UÇSER restoran yönetim programının tanıtım sitesidir.

## Canlı site

- Ana alan adı: [ucser.com](https://ucser.com)
- GitHub deposu: [etori-techucser/ucser-tanitim](https://github.com/etori-techucser/ucser-tanitim)

## Yerel çalıştırma

```bash
pnpm install
pnpm dev
```

## Yayınlama

`main` dalına gönderilen değişiklikler GitHub Actions tarafından statik siteye
dönüştürülür ve GitHub Pages'e otomatik yayımlanır.

```bash
pnpm build:github
```

Demo formu FormSubmit üzerinden `techucser@gmail.com` adresine iletilir.

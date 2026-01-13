# Next.js Beautifier

## Türkçe

`nextjs-beautifier`, tarayıcı üzerinde çalışan bir kod biçimlendirme (beautify) uygulamasıdır. Next.js App Router + TypeScript ile geliştirilmiştir.

### Özellikler
- Çoklu sekme (tab) desteği ve kalıcı durum
- Otomatik dil algılama
- Dosya yükleme/indirme
- Kısayol tuşları
- Ayarların yönetimi (Local Storage)

### Kurulum
```bash
npm install
npm run dev
```

Production için:
```bash
npm run build
npm start
```

### Ekran görüntüsü
![Uygulama ekran görüntüsü](public/screenshot.png)

### Kullanım
- Uygulamayı aç
- Kodu yapıştır veya dosya yükle
- Biçimlendir (Beautify)
- Çıktıyı kopyala veya indir

### Ortam değişkenleri
Gerekirse `.env.example` dosyasını `.env.local` olarak kopyalayıp değerleri doldur.

### Proje yapısı (kısa)
```
app/            # Next.js App Router
components/     # UI ve feature bileşenleri
hooks/          # Özel React hook'ları
lib/            # Servisler, tipler, utils
styles/         # Global stiller
public/         # Statik dosyalar
```

### Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS (clsx, tailwind-merge)
- Lucide React
- js-beautify

---

## English

`nextjs-beautifier` is a browser-based code beautifier built with Next.js App Router and TypeScript.

### Features
- Multi-tab workflow with persistence
- Auto language detection
- File upload/download
- Keyboard shortcuts
- Settings stored in Local Storage

### Setup
```bash
npm install
npm run dev
```

For production:
```bash
npm run build
npm start
```

### Screenshot
![App screenshot](public/screenshot.png)

### Usage
- Open the app
- Paste code or upload a file
- Beautify
- Copy or download the output

### Environment variables
If needed, copy `.env.example` to `.env.local` and fill in the values.

### Project structure (short)
```
app/            # Next.js App Router
components/     # UI + feature components
hooks/          # Custom React hooks
lib/            # Services, types, utils
styles/         # Global styles
public/         # Static assets
```

### Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS (clsx, tailwind-merge)
- Lucide React
- js-beautify

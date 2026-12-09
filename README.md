# Musr Chelak — 3D landing sahifa

Sensorli musr chelak uchun bitta sahifali sayt. Chelak brauzerda WebGL bilan 3D chiziladi. Hech qanday kutubxona yoki CDN ishlatilmagan, faqat Google Fonts (Inter, Space Grotesk) ulanadi.

![Sayt](renders/sayt-desktop.png)

![4 rang](renders/musr-chelak-4-rang.png)

<img src="renders/sayt-mobil.png" width="300" alt="Mobil ko‘rinish"> <img src="renders/sayt-modellar.png" width="520" alt="Modellar">

## Ishga tushirish

`index.html` faylini brauzerda oching. Server shart emas.

GitHub Pages'da ochish uchun: **Settings → Pages → Branch: `main`, papka: `/ (root)`**.

## Saytda nimalar bor

- 3D chelak: sichqoncha bilan aylantiriladi, qo‘l yaqinlashsa qopqoq o‘zi ochiladi
- 4 rang: Titan, Grafit, Qor, Bronza
- 3 o‘lcham: Mini 12 L, Uy 30 L, Oila 40 L
- "Ichini ko‘rish" (rentgen) va "Bo‘sh fonda" rejimlari
- "Qanday ishlaydi" bo‘limida scroll bilan o‘zgaradigan 3D
- O‘zbek va rus tili
- Mobil uchun moslashgan

Bu demo sahifa: narxlar, telefon raqami va buyurtma tugmalari namuna sifatida qo‘yilgan.

## Fayllar

| Yo‘l | Nima |
|---|---|
| `index.html` | Tayyor sayt (yig‘ilgan) |
| `design/Main.dc.html` | Claude Design manbasi: HTML, uslub, 3D shader va mantiq shu yerda |
| `design/Mobile.dc.html`, `design/canvas.json` | Claude Design'dagi mobil artboard va kanvas sozlamasi |
| `src/prelude.js`, `src/runtime.js` | Dizayn faylini oddiy saytda ishlatadigan kichik runtime |
| `build.py` | `design/Main.dc.html` dan `index.html` ni qayta yig‘adi |
| `tools/render/` | 3D chelakni headless Chrome'da rasmga olish va saytni tekshirish skriptlari |
| `renders/` | Saytning hozirgi skrinshotlari va 4 rangdagi chelak renderi |
| `tools/skills/hallmark/` | Dizaynda qo‘llangan Hallmark skill nusxasi (MIT, o‘z litsenziyasi bilan) |

## O‘zgartirish

1. `design/Main.dc.html` ni tahrirlang (rang: `MC_COLORS`, matnlar: `MC_T`, o‘lchamlar: `MC_SIZES`, 3D: `mcMakeView` / `mcFrame`).
2. `python3 build.py` — `index.html` yangilanadi.
3. Tekshirish (ixtiyoriy): `npm install && npx playwright install chromium && npm run check`.

3D chelakning o‘zini rasmga olish:

```
cd tools/render
python3 gen.py
node shot.js '[{"name":"grafit","yaw":-0.5,"scene":true,"col":"#6A6E74"}]'
```

## Dizaynda ishlatilgan skill'lar

- [Hallmark](https://github.com/Nutlope/hallmark) — nusxasi `tools/skills/hallmark/` da
- [unslop](https://github.com/heydamir/unslop)
- [papercraft](https://github.com/xikhar/papercraft)

unslop va papercraft'da litsenziya fayli yo‘qligi uchun ular nusxalanmadi, faqat havola berildi.

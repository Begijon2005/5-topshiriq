# Custom Blockchain Implementation (Task 5)

Ushbu loyiha Blockchain texnologiyasining asosiy ishlash tamoyillarini ko'rsatib beruvchi sodda zanjir tizimidir.

## Bajarilgan vazifalar:
1.  **Block Klassi**: `index`, `timestamp`, `data`, `hash` va `previousHash` atributlaridan iborat blok tuzilmasi yaratildi.
2.  **SHA-256 Hashing**: `crypto-js` kutubxonasi yordamida ma'lumotlarni xavfsiz hash qilish funksiyasi yozildi.
3.  **Genesis Blok**: Zanjirning birinchi bloki avtomatik yaratiladi.
4.  **Proof-of-Work (PoW)**: Oddiy mining mexanizmi qo'shildi (difficulty-based hashing).
5.  **Chain Validation**: Zanjir butunligini tekshirish funksiyasi orqali har bir blokning hashi va oldingi blok bilan bog'liqligi tekshiriladi.
6.  **Integrity Test**: Ma'lumot o'zgartirilganda zanjirning buzilishini isbotlovchi test o'tkazildi.

## Qanday ishga tushirish:
1.  `npm install` - kutubxonalarni o'rnatish.
2.  `npx ts-node blockchain.ts` - blockchain dasturini konsolda ishga tushirish va natijalarni ko'rish.

## Dastur natijasi:
Dastur bloklarni mine qiladi, konsolga chiqaradi va zanjirning validatsiyasini tekshiradi. Agar biron-bir blokda ma'lumot o'zgartirilsa, tizim darhol buni aniqlaydi.

---
*Loyiha ZohkhidPro topshiriqlari doirasida yaratildi.*

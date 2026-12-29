# Kernal

بوابة مذاكرة سنة تانية ذكاء اصطناعي في حاسبات الزقازيق: ملفات الدكاترة وشيتات السكاشن، شرح تفاعلي، فيديوهات، ملخصات، كويزات وامتحانات سابقة، وجدول كل مجموعة وسكشن.

**الموقع:** https://ahm-333.github.io/Sem2_portal/

| المادة | الكود |
|---|---|
| Computer Architecture | CS221 |
| Computer Graphics | CS222 |
| Data Structures | CS213 |
| Database Systems | IS211 |
| Operating Systems | CS214 |
| Report Writing | HUM201 |

## عايز تعمل إيه؟

| | |
|---|---|
| تضيف محاضرة أو شرح أو كويز أو ملخص أو مادة، أو تعدّل الجدول | [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md) |
| تعدّل في الموقع نفسه | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| تعرف الألوان والخطوط وقواعد الشكل | [DESIGN.md](DESIGN.md) |
| تشغّل إضافة المحاضرات من الواتساب | [automation/README.md](automation/README.md) |

## التشغيل على جهازك

محتاج Node 24 أو أحدث:

```powershell
npm ci --ignore-scripts
npm start
```

وافتح http://127.0.0.1:8765/. وللنظرة السريعة ممكن تفتح `index.html` بدوسة مزدوجة من غير أي تثبيت؛ صفحة دروس قواعد البيانات بس هي اللي محتاجة `npm start`.

## أوامر المشروع

| الأمر | بيعمل إيه |
|---|---|
| `npm start` | يشغّل الموقع على جهازك |
| `npm run build` | يحدّث الملفات المولّدة بعد أي تعديل |
| `npm run validate` | يراجع كل المواد والروابط والأسئلة والصور |
| `npm run content:accept` | يعتمد تعديل مقصود في الشرح أو الأسئلة |
| `npm run lint` | يراجع الكود |
| `npm test` | الاختبارات السريعة |
| `npm run test:browser` | يجرّب الموقع كله في متصفح حقيقي |
| `npm run verify` | كل اللي فات بالترتيب؛ شغّله قبل أي دمج |

اختبارات المتصفح محتاجة مرة واحدة: `npx playwright install chromium`.

## النشر

GitHub Pages بينشر فرع `main` زي ما هو، فأي دمج عليه بيوصل للطلاب خلال دقايق. علشان كده الشغل بيتعمل في فرع لوحده، وGitHub بيشغّل نفس الفحوصات على كل Pull Request.

للنشر على Vercel: `npm run build` وبعده `npm run package`، والناتج في `dist/`. إعدادات الحماية في `vercel.json`.

## الفريق

م. أحمد أمير وم. إياد أحمد.

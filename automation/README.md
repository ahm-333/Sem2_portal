# إضافة المحاضرات من جروب الواتساب

لما حد يبعت ملف محاضرة أو سكشن أو تكليف في جروب البورتال:

1. **Evolution API** بيستلم الرسالة والملف من الواتساب.
2. **n8n** بيطلب من Gemini يحدد المادة والنوع والمعيد، ويرفع الملف على مجلد Drive المناسب.
3. رسالة بتتبعت في الجروب فيها رابط الاعتماد، والسير بيستنى لحد 48 ساعة.
4. بعد الاعتماد، **GitHub Actions** بيضيف المادة في `js/data/courses-data.js` ويراجعها ويفتح Pull Request.
5. المادة بتظهر للطلاب بعد ما الـ Pull Request يتدمج.

```
جروب الواتساب ← Evolution API ← n8n (Gemini + Drive) ← اعتماد في الجروب ← GitHub Actions ← Pull Request
```

| الملف | بيعمل إيه |
|---|---|
| `docker-compose.yml` | يشغّل n8n وEvolution API وقاعدة بياناتها، على جهازك بس |
| `n8n/whatsapp_to_drive_and_portal.json` | خطوات العمل؛ بتتستورد جوه n8n |
| `scan_qr.html` | صفحة محلية لربط رقم الواتساب |
| `../.github/workflows/whatsapp-portal-sync.yml` | إضافة المادة وفتح الـ Pull Request |
| `../tools/add_material_from_webhook.js` | إضافة المادة لملف البيانات |
| `../tools/portal_local_listener.js` | بديل للتجربة: يستلم المادة على جهازك من غير GitHub |

## التشغيل أول مرة

محتاج Docker Desktop، ومفتاح Gemini، وحساب Google Drive، وGitHub token بصلاحية على الريبو.

1. اعمل ملف `.env` جوه الفولدر ده (مش بيترفع على GitHub) فيه كلمتين سر من اختيارك:

   ```
   EVOLUTION_API_KEY=...
   PORTAL_WEBHOOK_SECRET=...
   ```

2. شغّل الخدمات:

   ```powershell
   docker compose up -d
   ```

   n8n على http://localhost:5678 وEvolution API على http://localhost:8085.

3. اعمل جلسة الواتساب واربطها بـ n8n (حط المفتاح بتاعك مكان `KEY`):

   ```bash
   curl -X POST http://localhost:8085/instance/create -H "apikey: KEY" -H "Content-Type: application/json" \
     -d '{"instanceName": "portal-bot", "qrcode": true}'

   curl -X POST http://localhost:8085/webhook/set/portal-bot -H "apikey: KEY" -H "Content-Type: application/json" \
     -d '{"enabled": true, "url": "http://portal-n8n:5678/webhook/whatsapp-materials", "events": ["MESSAGES_UPSERT"]}'
   ```

4. افتح `scan_qr.html`، اكتب المفتاح، وامسح الكود من واتساب ← الأجهزة المرتبطة.
5. في n8n: ‏Workflows ← Import from file ← `n8n/whatsapp_to_drive_and_portal.json`، وضيف `GEMINI_API_KEY` و`GITHUB_PAT` وحساب Google Drive، وبعدين Active.

## تجربة من غير واتساب

الأمر ده بيوريك المادة هتتضاف إزاي، من غير ما يغيّر حاجة:

```bash
node tools/add_material_from_webhook.js '{"courseId":"computer-architecture","type":"lecture","number":6,"title":"Cache Memory","arabicTitle":"ذاكرة الكاش","driveId":"1p1zE6XWM2uYRn7_MnnkN51IL_HWirf-m"}' --dry-run
```

الأنواع: `lecture` و`section` و`assignment`. الروابط المقبولة هي Drive وYouTube وGitHub والمواقع المكتوبة في أول الأداة بس.

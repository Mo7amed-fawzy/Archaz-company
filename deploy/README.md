# تشغيل المعاينة على الجهاز

الخدمة `archaz-preview.service` تشغّل بناء الإنتاج على المنفذ 3000. نسخة الوحدة الدائمة تُثبّت داخل `~/.config/systemd/user/` وتُفعّل على `default.target`، بدل وحدة `systemd-run` المؤقتة التي تختفي بعد إعادة التشغيل.

```bash
install -Dm644 deploy/archaz-preview.service ~/.config/systemd/user/archaz-preview.service
systemctl --user daemon-reload
systemctl --user enable --now archaz-preview.service
```

ميزة Linger للمستخدم مفعّلة على هذا الجهاز، مما يسمح ببدء مدير خدمات المستخدم عند تشغيل الجهاز واستمراره بعد تسجيل الخروج.

```bash
systemctl --user status archaz-preview.service
systemctl --user restart archaz-preview.service
systemctl --user stop archaz-preview.service
journalctl --user -u archaz-preview.service -n 50 --no-pager
```

بعد تغيير كود الموقع، شغّل `npm run build` ثم أعد تشغيل الخدمة. لا تشغّل نسخة أخرى على المنفذ نفسه.

عند تنفيذ الأوامر من جلسة أدوات لا تحمل بيئة جلسة المستخدم، اضبط:

```bash
export XDG_RUNTIME_DIR=/run/user/1000
export DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/1000/bus
```

Funnel مُعدّ بالفعل لتمرير رابط `https://abdin-02.tail88b1df.ts.net/` إلى `http://127.0.0.1:3000`. يتطلب وصول العميل تشغيل الجهاز واتصاله بالإنترنت.

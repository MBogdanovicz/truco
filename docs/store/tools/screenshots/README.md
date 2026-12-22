# Play Store screenshots

Made from `app/tool/store_shots.dart`: the real app with made-up players, an
online room, a tournament and a ranking (no server involved).

```sh
cd app
flutter build web --release -t tool/store_shots.dart --no-web-resources-cdn \
  --dart-define=APP_STYLE=material -o /tmp/shotsweb
(cd /tmp/shotsweb && python3 -m http.server 8090 &)
cd ..
mkdir -p /tmp/raw/{phone,t7,t10}
for d in phone t7 t10; do RAW=/tmp/raw node docs/store/tools/screenshots/capture.js $d; done
python3 docs/store/tools/screenshots/compose.py /tmp/raw /tmp/loja
```

`capture.js` needs Playwright; `compose.py` needs Pillow. The table scene
uses `seed=1516` (a hand where Lu asks truco, Duda says "Seis!" and Rafa
holds a manilha); `_tableMoment` in store_shots.dart searches from that seed.
Captions are in `compose.py`.

Feature graphic: `python3 docs/store/tools/screenshots/destaque.py /tmp/raw /tmp/loja`.

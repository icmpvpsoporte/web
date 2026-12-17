"""Baja y achica los videos que la portada muestra en movimiento.

Corre en GitHub (taller "Videos de la portada"), no en el PC:
- Lee assets/js/config.js: las publicaciones de Instagram y los videos de YouTube.
- Reels de Instagram: baja el video, lo deja sin sonido, 480 px y 10 s, en bucle.
- Fotos de Instagram: guarda una copia propia (480 px), así no dependen de Instagram.
- YouTube: baja 12 s desde el segundo "inicio", sin sonido, 640 px.
- Escribe assets/media/media.json con lo que quedó listo. La web usa solo lo que
  aparece ahí; lo que falte se sigue viendo como antes (foto o reproductor de YouTube).
Lo que ya está bajado no se vuelve a bajar. Lo que se quita de config.js se borra.
"""
import json, os, re, shutil, subprocess, sys, time, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = os.path.join(RAIZ, "assets", "media")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0 Safari/537.36")
FORZAR = os.environ.get("FORZAR") == "1"
FF = shutil.which("ffmpeg")
if not FF:
    try:
        import imageio_ffmpeg
        FF = imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        sys.exit("Falta ffmpeg")


def bloque(txt, clave):
    """Texto del arreglo `clave: [ ... ]` de config.js."""
    m = re.search(r"\n\s*" + clave + r"\s*:\s*\[", txt)
    if not m:
        return ""
    i, nivel = m.end(), 1
    while i < len(txt) and nivel:
        nivel += {"[": 1, "]": -1}.get(txt[i], 0)
        i += 1
    return txt[m.end():i - 1]


def leer_config():
    txt = open(os.path.join(RAIZ, "assets", "js", "config.js"), encoding="utf-8").read()
    ig = []
    for linea in re.findall(r"\{[^{}]*\}", bloque(txt, "instagram")):
        m = re.search(r"\bid\s*:\s*'([\w-]+)'", linea)
        if m:
            ig.append({"id": m.group(1), "reel": bool(re.search(r"tipo\s*:\s*'reel'", linea))})
    yt = []
    for linea in re.findall(r"\{[^{}]*\}", bloque(txt, "videos")):
        m = re.search(r"\bid\s*:\s*'([\w-]{11})'", linea)
        if m:
            n = re.search(r"inicio\s*:\s*(\d+)", linea)
            yt.append({"id": m.group(1), "inicio": int(n.group(1)) if n else 0})
    return ig, yt


def pedir(url, binario=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-CL,es;q=0.9"})
    with urllib.request.urlopen(req, timeout=40) as r:
        d = r.read()
    return d if binario else d.decode("utf-8", "replace")


def ff(*args):
    subprocess.run([FF, "-y", "-loglevel", "error", *args], check=True, timeout=300)


def achicar_video(origen, destino, ancho, segundos, desde=0):
    tmp = destino + ".tmp.mp4"
    ff(*(["-ss", str(desde)] if desde else []), "-i", origen, "-t", str(segundos), "-an",
       "-vf", "scale=%d:-2,fps=30" % ancho, "-c:v", "libx264", "-preset", "slow", "-crf", "29",
       "-profile:v", "main", "-pix_fmt", "yuv420p", "-movflags", "+faststart", tmp)
    os.replace(tmp, destino)


def foto_de_video(video, destino):
    ff("-ss", "0.5", "-i", video, "-frames:v", "1", "-q:v", "4", destino)


def url_video_ig(ident):
    """Dirección del video de un reel: primero la página "embed" (sin sesión)."""
    for ruta in ("p", "reel"):
        try:
            html = pedir("https://www.instagram.com/%s/%s/embed/captioned/" % (ruta, ident))
        except Exception as ex:
            print("  embed %s: %s" % (ruta, ex))
            continue
        m = re.search(r'video_url\\{0,3}"\s*:\s*\\{0,3}"(https:[^"]+?)\\{0,3}"', html)
        if m:
            u = m.group(1).replace("\\\\/", "/").replace("\\/", "/").replace("\\u0026", "&")
            return u.encode().decode("unicode_escape") if "\\u" in u else u
    return ""


def bajar_ig(p, man):
    ident = p["id"]
    carpeta = os.path.join(DEST, "ig")
    jpg, mp4 = os.path.join(carpeta, ident + ".jpg"), os.path.join(carpeta, ident + ".mp4")
    item = {}
    # foto propia
    if FORZAR or not os.path.exists(jpg):
        try:
            crudo = jpg + ".orig"
            open(crudo, "wb").write(pedir("https://www.instagram.com/p/%s/media/?size=l" % ident, True))
            ff("-i", crudo, "-vf", "scale='min(480,iw)':-2", "-q:v", "4", jpg)
            os.remove(crudo)
        except Exception as ex:
            print("  foto %s: %s" % (ident, ex))
    if os.path.exists(jpg):
        item["i"] = "assets/media/ig/%s.jpg" % ident
    # video (solo reels)
    if p["reel"] and (FORZAR or not os.path.exists(mp4)):
        u = url_video_ig(ident)
        if not u:
            try:   # segundo intento: yt-dlp
                subprocess.run(["yt-dlp", "-q", "--no-warnings", "-f", "mp4/best", "-o", mp4 + ".orig",
                                "https://www.instagram.com/reel/%s/" % ident], check=True, timeout=180)
                u = "archivo"
            except Exception as ex:
                print("  sin video %s (%s)" % (ident, "reel" if p["reel"] else "publicación"))
        if u:
            try:
                if u != "archivo":
                    open(mp4 + ".orig", "wb").write(pedir(u, True))
                achicar_video(mp4 + ".orig", mp4, 480, 10)
                if not os.path.exists(jpg):
                    foto_de_video(mp4, jpg)
                    item["i"] = "assets/media/ig/%s.jpg" % ident
            except Exception as ex:
                print("  video %s: %s" % (ident, ex))
            finally:
                if os.path.exists(mp4 + ".orig"):
                    os.remove(mp4 + ".orig")
    if os.path.exists(mp4):
        item["v"] = "assets/media/ig/%s.mp4" % ident
    if item:
        man["ig"][ident] = item
    time.sleep(1.5)


def bajar_yt(v, man):
    ident, desde = v["id"], v["inicio"]
    carpeta = os.path.join(DEST, "yt")
    mp4, jpg = os.path.join(carpeta, ident + ".mp4"), os.path.join(carpeta, ident + ".jpg")
    if FORZAR or not os.path.exists(mp4):
        crudo = os.path.join(carpeta, ident + ".orig.mp4")
        try:
            subprocess.run(["yt-dlp", "-q", "--no-warnings", "-f", "bv*[height<=720][ext=mp4]/bv*[height<=720]/b",
                            "--download-sections", "*%d-%d" % (desde, desde + 14), "--force-keyframes-at-cuts",
                            "--remux-video", "mp4", "--extractor-args", "youtube:player_client=tv_simply,web_embedded,mweb,default",
                            "-o", crudo, "https://www.youtube.com/watch?v=" + ident],
                           check=True, timeout=300)
            achicar_video(crudo, mp4, 640, 12)
            foto_de_video(mp4, jpg)
        except Exception as ex:
            print("  youtube %s: %s" % (ident, ex))
        finally:
            for f in os.listdir(carpeta):
                if f.startswith(ident + ".orig"):
                    os.remove(os.path.join(carpeta, f))
    if os.path.exists(mp4):
        man["yt"][ident] = {"v": "assets/media/yt/%s.mp4" % ident}
        if os.path.exists(jpg):
            man["yt"][ident]["i"] = "assets/media/yt/%s.jpg" % ident


def limpiar(carpeta, validos):
    for f in os.listdir(carpeta):
        if f.split(".")[0] not in validos:
            os.remove(os.path.join(carpeta, f))
            print("  borrado", f)


def main():
    ig, yt = leer_config()
    print("config: %d publicaciones de Instagram, %d videos de YouTube" % (len(ig), len(yt)))
    for c in ("ig", "yt"):
        os.makedirs(os.path.join(DEST, c), exist_ok=True)
    man = {"ig": {}, "yt": {}}
    for p in ig:
        print("instagram", p["id"])
        bajar_ig(p, man)
    for v in yt:
        print("youtube", v["id"])
        bajar_yt(v, man)
    limpiar(os.path.join(DEST, "ig"), {p["id"] for p in ig})
    limpiar(os.path.join(DEST, "yt"), {v["id"] for v in yt})
    json.dump(man, open(os.path.join(DEST, "media.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    nv = sum(1 for x in man["ig"].values() if "v" in x)
    print("listo: %d fotos IG, %d videos IG, %d clips YouTube" % (len(man["ig"]), nv, len(man["yt"])))


if __name__ == "__main__":
    main()

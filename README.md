# API Diff

Compares sample API responses and reports fields that disappeared or changed type.

**[Open in the browser](https://osmantugraseker35-lab.github.io/api-diff/?lang=en)** · **[Download for Windows](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe)**

English · [Türkçe](#sapma)

![API Diff](docs/screenshot-en.webp)

It reports when a field disappears, changes type or starts to appear in only some of the objects in an array. Value changes and ordering are ignored. In the browser no data is sent anywhere. The command line needs Node.js 22+ and no packages.

The interface opens in English; the button next to the theme button switches to Turkish. The command line writes in English; add `--lang tr` for Turkish.

~~~sh
node cli.mjs old.json plus.json
node cli.mjs plus.json old.json --json
node --test
~~~

The first command shows the new `$.name` field. The second reports the same field as lost and exits with 1. In CI, give the old response as the first argument.

| Code | Meaning |
|---|---|
| 0 | No difference, or only additions |
| 1 | A field was lost or partly lost, or a type changed. With `--strict` (or `--siki`), additions count too. |
| 2 | File, usage, depth or JSON error |

## Download

For Windows: [api-diff.exe](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe). Download and double-click; no installation, works offline. The file is unsigned, so Windows warns on first run: choose "More info", then "Run anyway". It needs Microsoft Edge WebView2, which Windows 11 includes. It checks GitHub for a new version at startup and updates itself.

If you still have `sapma.exe`, download `api-diff.exe` once by hand; the old file cannot update itself. Your saved work stays.

## VS Code and Visual Studio

Open the new .json file. When you run the command, pick the previous file. Field and type changes are written to the terminal. Needs Node.js 24+.

- **VS Code**: [download the VSIX package](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest/download/Editor-Araclari.vsix). Install it with **Install from VSIX** in the Extensions menu. Right-click in the file and choose **Sapma: Önceki JSON dosyasıyla karşılaştır** (compare with the previous JSON file).
- **Visual Studio 2022 or 2026**: [download the ZIP package](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest/download/VisualStudio.zip) and unpack it into a permanent folder. Add the Sapma command under **Tools → External Tools** with the settings in the [setup guide](https://github.com/osmantugraseker35-lab/editor-tools#readme) (in Turkish). Save the file and run it with **Tools → Sapma**.

## Limits

A JSON document may be at most 128 levels deep. Array items are merged into one common shape; `$[*].id` stands for the id field of all records. Items of empty arrays are not compared. When a parent field is lost, its children are not listed one by one. Samples may be incomplete. The results do not prove API compatibility. The browser shows the first 500 differences; the command line writes all of them.

## Disclaimer

Software, models and documentation may contain errors. Verify results and back up your data before important operations. To the extent permitted by applicable law, I accept no liability for calculation errors, incomplete or incorrect results, data loss, user mistakes or other damage arising from use of this material.

---

# sapma

API yanıtı örneklerini karşılaştırıp kaybolan ya da türü değişen alanları bildirir.

**[Tarayıcıda aç](https://osmantugraseker35-lab.github.io/api-diff/?lang=tr)** · **[Windows için indir](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe)**

[English](#api-diff) · Türkçe

![API Diff, Türkçe arayüz](docs/screenshot-tr.webp)

API yanıtlarının örneklerini karşılaştırır. Bir alan kaybolduğunda, türü değiştiğinde veya dizideki nesnelerin yalnızca bir kısmında görülmeye başladığında haber verir. Değer değişikliklerini ve sıralamayı yok sayar. Tarayıcıda veri göndermez. Node.js 22+ ile ek paket gerekmez. Komut satırı İngilizce yazar, `--lang tr` eklersen Türkçe.

~~~sh
node cli.mjs old.json plus.json
node cli.mjs plus.json old.json --json
node --test
~~~

İlk komut yeni `$.name` alanını gösterir. İkincisi aynı alanın kaybolduğunu bildirir ve 1 ile çıkar. CI içinde eski yanıtı ilk argüman olarak verin.

| Kod | Anlamı |
|---|---|
| 0 | Fark yok veya yalnızca ekleme var |
| 1 | Alan kaybı, kısmi kayıp veya tür değişikliği var. --siki (ya da --strict) ile eklemeler de dahildir. |
| 2 | Dosya, kullanım, derinlik veya JSON hatası |

## İndir

Windows için [api-diff.exe](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe): indirip çift tıkla, kurulum istemez, internetsiz çalışır. Dosya imzalı olmadığı için Windows ilk açılışta uyarır; "Ek bilgi", sonra "Yine de çalıştır" de. Microsoft Edge WebView2 gerekir, Windows 11'de hazır gelir. Program her açılışta yeni sürüm var mı diye GitHub'a bakar ve kendini günceller.

Eski `sapma.exe` sende duruyorsa `api-diff.exe` dosyasını bir kez elle indir; eskisi kendini güncelleyemez. Kayıtların durur.

## VS Code ve Visual Studio

Yeni .json dosyasını aç. Komutu çalıştırınca önceki dosyayı seç. Alan ve tür değişiklikleri terminale yazılır. Node.js 24+ gerekir.

- **VS Code** için [VSIX paketini indir](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest/download/Editor-Araclari.vsix). Eklentiler menüsünde **Install from VSIX** ile kur. Dosyada sağ tıkla ve **Sapma: Önceki JSON dosyasıyla karşılaştır** komutunu seç.
- **Visual Studio 2022 veya 2026** için [ZIP paketini indir](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest/download/VisualStudio.zip) ve sabit bir klasöre çıkar. **Araçlar → Harici Araçlar** altında Sapma komutunu [kurulum kılavuzundaki](https://github.com/osmantugraseker35-lab/editor-tools#readme) ayarlarla ekle. Dosyayı kaydedip **Araçlar → Sapma** ile çalıştır.

## Sınırlar

Bir JSON belgesi en fazla 128 düzey içerebilir. Dizi öğeleri ortak bir yapıda toplanır. Mesela `$[*].id` tüm kayıtlardaki id alanını temsil eder. Boş dizilerin öğeleri karşılaştırılmaz. Bir üst alan kaybolunca alt alanlar tek tek listelenmez. Örnekler eksik olabilir. Sonuçlar API uyumluluğunu kanıtlamaz. Tarayıcı ilk 500 farkı gösterir. CLI tüm farkları yazar.

## Sorumluluk reddi

Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.

# API Diff

Compares sample API responses and reports fields that disappeared, changed type or are now missing from some array items. Value changes and ordering are ignored. Nothing is uploaded.

**[Try it in the browser](https://osmantugraseker35-lab.github.io/api-diff/)** · [Türkçe](#sapma)

Windows: [download api-diff.exe](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe). No installer, works offline, needs WebView2 (included in Windows 11). The file is unsigned, so Windows warns on first run. It checks GitHub for a new version at startup and updates itself.

If you have an older `sapma.exe`, download `api-diff.exe` once by hand: the old file cannot update itself. Your saved work is kept.

The interface opens in English; the button next to the theme button switches to Turkish. Command line (Node.js 22+, no packages): `node cli.mjs old.json new.json`. It exits with 1 on a removed field or a type change, 2 on bad input.

---

# sapma

[Tarayıcıda dene](https://osmantugraseker35-lab.github.io/api-diff/)

API yanıtlarının örneklerini karşılaştırır. Bir alan kaybolduğunda, türü değiştiğinde veya dizideki nesnelerin yalnızca bir kısmında görülmeye başladığında haber verir. Değer değişikliklerini ve sıralamayı yok sayar. Tarayıcıda veri göndermez. Node.js 22+ ile ek paket gerekmez.

~~~sh
node cli.mjs old.json plus.json
node cli.mjs plus.json old.json --json
node --test
~~~

İlk komut yeni `$.name` alanını gösterir. İkincisi aynı alanın kaybolduğunu bildirir ve 1 ile çıkar. CI içinde eski yanıtı ilk argüman olarak verin.

| Kod | Anlamı |
|---|---|
| 0 | Fark yok veya yalnızca ekleme var |
| 1 | Alan kaybı, kısmi kayıp veya tür değişikliği var. --siki ile eklemeler de dahildir. |
| 2 | Dosya, kullanım, derinlik veya JSON hatası |

## İndir

Windows için [api-diff.exe](https://github.com/osmantugraseker35-lab/api-diff/releases/latest/download/api-diff.exe): indirip çift tıkla, kurulum istemez, internetsiz çalışır. Dosya imzalı olmadığı için Windows ilk açılışta uyarır; "Ek bilgi", sonra "Yine de çalıştır" de. Microsoft Edge WebView2 gerekir, Windows 11'de hazır gelir. Program her açılışta yeni sürüm var mı diye GitHub'a bakar ve kendini günceller.

Eski `sapma.exe` sende duruyorsa `api-diff.exe` dosyasını bir kez elle indir; eskisi kendini güncelleyemez. Kayıtların durur.

## VS Code ve Visual Studio

Yeni .json dosyasını aç. Komutu çalıştırınca önceki dosyayı seç. Alan ve tür değişiklikleri terminale yazılır. Node.js 24+ gerekir.

- **VS Code** için [VSIX paketini indir](https://github.com/osmantugraseker35-lab/editor-araclari/releases/latest/download/Editor-Araclari.vsix). Eklentiler menüsünde **Install from VSIX** ile kur. Dosyada sağ tıkla ve **Sapma: Önceki JSON dosyasıyla karşılaştır** komutunu seç.
- **Visual Studio 2022 veya 2026** için [ZIP paketini indir](https://github.com/osmantugraseker35-lab/editor-araclari/releases/latest/download/VisualStudio.zip) ve sabit bir klasöre çıkar. **Araçlar → Harici Araçlar** altında Sapma komutunu [kurulum kılavuzundaki](https://github.com/osmantugraseker35-lab/editor-araclari#readme) ayarlarla ekle. Dosyayı kaydedip **Araçlar → Sapma** ile çalıştır.

## Sınırlar

Bir JSON belgesi en fazla 128 düzey içerebilir. Dizi öğeleri ortak bir yapıda toplanır. Mesela `$[*].id` tüm kayıtlardaki id alanını temsil eder. Boş dizilerin öğeleri karşılaştırılmaz. Bir üst alan kaybolunca alt alanlar tek tek listelenmez. Örnekler eksik olabilir. Sonuçlar API uyumluluğunu kanıtlamaz. Tarayıcı ilk 500 farkı gösterir. CLI tüm farkları yazar.

## Sorumluluk reddi

Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.

## Disclaimer

Software, models and documentation may contain errors. Verify results and back up your data before important operations. To the extent permitted by applicable law, I accept no liability for calculation errors, incomplete or incorrect results, data loss, user mistakes or other damage arising from use of this material.

---
title: "Tasarımdan fabrikaya: Çizdiğiniz her şey neden üretilemez?"
slug: cad-to-real-sheet-metal
description: "Abkant presini, takım sınırlarını ve bilgisayar modeli ile gerçek parça arasındaki farkı anlamak."
author: MSADDI.EST
lang: tr
series: Tasarımdan fabrikaya
level: Başlangıç
article_number: 11
cover_image: /images/blog/assets/tr/11-01-press-brake.svg
---

# Tasarımdan fabrikaya: Çizdiğiniz her şey neden üretilemez?

Bilgisayarda bir köşeyi ya da kapalı bir kutuyu saniyeler içinde çizebilirsiniz. Ama fabrikada metalin bir makineye, bir takıma ve hareket edeceği bir boşluğa ihtiyacı vardır. Üretilebilir tasarım, dosyayı gönder tuşuna basmadan önce bu adımları düşünmek demektir.

## 1. Abkant presini tanıyın

Preste, üst bıçak denilen bir üst takım ve alt kalıp denilen bir alt takım bulunur. Havada büküm sırasında üst bıçak iner ve sacı alt kalıbın ağzına doğru iter. Malzeme kesilmez, bükülür.

![Büküm öncesi ve sırasında sac: üç temas noktası ve alt kalıbın tabanı üzerinde bir boşluk.](/images/blog/assets/tr/11-01-press-brake.svg)

Bütün büküm bıçakları aynı biçimde değildir. Düz bıçak birçok şekle uygundur; kaz boynu (Gooseneck) bıçak ise daha önce bükülmüş kenarlara boşluk tanır. Sivri bir bıçak, uygun bir alt kalıpla birlikte daha küçük iç köşelerin yapılmasına izin verir. Her takımın bir yük sınırı ve kontrol edilmesi gereken bir bağlama sistemi vardır.

![Düz, sivri ve kaz boynu bıçakların tipik kesitleri.](/images/blog/assets/tr/11-03-punch-profiles.svg)

Alt kalıba gelince, tek bir V ağzı, yan yana iki ağız ya da birkaç yüzeyde ağızlar taşıyabilir. V ağzının genişliği; bükülebilirliği, yarıçapı ve gereken kuvveti etkiler.

![1V, 2V ve 4V alt kalıplar.](/images/blog/assets/tr/11-04-die-profiles.svg)


## 2. Takımın boşluğa ihtiyacı var

Geri dönük bir kenar modelde güzel görünebilir, ama bıçağın girişini engeller. Çözüm; fabrikayla görüştükten sonra şekli değiştirmek, başka bir takım seçmek ya da büküm sırasını değiştirmek olabilir.

![Aynı parça: geri dönük kenar düz bıçağa çarpar, kaz boynu bıçak ise daha fazla boşluk sağlayabilir.](/images/blog/assets/tr/11-02-tool-access.svg)

Köşenin matematiksel olarak mümkün olması yeterli değildir; parçanın bütün biçiminin takıma ve takım tutucusuna çarpmadan yanından geçmesi ve büküm sonrasında dışarı çıkarılabilmesi gerekir.


## 3. Metal, hiç değişmeyen katı bir malzeme değildir

Bıçak kaldırıldıktan sonra köşe biraz açılabilir. Bu, geri yaylanma olayıdır; malzemeye ve takıma göre değişir.

## 4. Açınımı tahminle çizmeyin

Kesilecek olan düz şekil, büküm bölgesindeki boy değişimini hesaba katmalıdır. Malzeme ve takım verileri üzerinde fabrikayla anlaşın, ardından programdaki Sheet Metal kurallarını kullanın.

## 5. Gerçek parçadan öğrenin

Mümkünse parçayı büküm öncesinde ve sonrasında görün. Belli bir takımın ya da sıranın neden seçildiğini sorun. Bu bilgi, CAD programında öğrendiklerinizi tamamlar.

## Pratik sonuç

İyi bir tasarım iki soruya yanıt verir: Parça işlevini yerine getiriyor mu? Ve fabrika bunu bu geometriyle üretebilir mi? DFM'in, yani üretilebilirlik için tasarımın özü budur.

Ekrandaki model, bıçağın kalınlığını da metalin geri yaylanmasını da bilmez; biz biliriz. Parçanın dosyasını ya da çizimini ve metal türünü bize gönderin; üretimden önce onu fabrika gözüyle inceleyelim ki gerçek parça aklınızdakine birebir uygun gelsin. [CNC abkant preslerle metal büküm](https://www.msaddi.com/tr/services/cnc-bending) hizmetimizi tanıyın.

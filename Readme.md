# Valorant Karakterleri

Valorant API'sinden karakter verilerini çeken, karakterleri ve yeteneklerini gösteren web uygulaması.

## Özellikler

- **Dinamik Karakter Gösterimi**: Resmi API'den tüm Valorant ajanlarını çeker ve görüntüler
- **Gerçek Zamanlı Arama**: Yazdıkça karakterleri isme göre filtreleyin
- **Responsive Grid Düzeni**: Otomatik uyum sağlayan grid ile farklı ekran boyutlarına uyumlu
- **Karakter Bilgileri**: Karakter portresi, isim, açıklama ve yetenek ikonlarını gösterir
- **Akıcı Animasyonlar**: Daha iyi kullanıcı deneyimi için hover efektleri ve geçişler

## Kullanılan Teknolojiler

- HTML5
- CSS3
- Vanilla JavaScript
- [Valorant API](https://valorant-api.com/v1/agents)
- Font Awesome İkonları

## Kurulum

1. Repoyu klonlayın:

```bash
git clone https://github.com/YusufYesilyurt/Agents-listing-valorant.git
```

2. Proje dizinine gidin:

```bash
cd valorant-characters
```

3. `index.html` dosyasını tarayıcınızda açın veya lokal sunucu kullanın

## Dosya Yapısı

```bash
├── index.html          # Ana HTML yapısı
├── index.css           # Stil ve düzen
└── index.js            # API çağrıları ve DOM manipülasyonu
```

## Kullanım

1. Uygulamayı tarayıcınızda açın
2. Sayfa otomatik olarak tüm Valorant karakterlerini yükleyecektir
3. Arama çubuğunu kullanarak karakterleri isme göre filtreleyin
4. Etkileşimli efektler için karakter kartlarının ve görsellerin üzerine gelin
5. Her karakterin dört ana yeteneğini dairesel ikonlar halinde görüntüleyin

## API Referansı

Bu proje karakter verilerini çekmek için [Valorant API](https://valorant-api.com/) kullanır:

- **Endpoint**: `https://valorant-api.com/v1/agents`
- **Method**: GET
- **Response**: İsimler, açıklamalar, portreler ve yetenekler dahil tüm ajan verilerini içeren JSON

## Kod Yapısı

### JavaScript Sınıfları

- `defineCharacter`: İsim, açıklama, görsel ve yeteneklerle karakter nesneleri oluşturan sınıf
  - `characterAbilities()`: Yetenek verilerinden yetenek ikonlarını çıkaran metod

### Ana Fonksiyonlar

- `getApi()`: Valorant API'sinden veri çeker
- `character()`: API yanıtını işler ve karakterler üzerinde döngü kurar
- `getCharacterData()`: Her karakter nesnesinden ilgili verileri çıkarır
- `createCharacter()`: Dinamik olarak karakter kartları oluşturur ve DOM'a ekler

### Arama İşlevi

Gerçek zamanlı arama filtresi:

- Büyük/küçük harf duyarsız eşleştirme için girdiyi büyük harfe çevirir
- Karakter isimleriyle karşılaştırma yapar
- Arama sonuçlarına göre kartları gösterir/gizler

## Stil Özellikleri

- Koyu kırmızıdan parlak turuncuya gradient arka plan
- Gölge efektli kart tabanlı düzen
- Koyu arka planlı dairesel yetenek ikonları
- Kartlar ve görseller için hover animasyonları
- CSS Grid

## Tarayıcı Uyumluluğu

Aşağıdakileri destekleyen tüm modern tarayıcılarda çalışır:

- ES6+ JavaScript özellikleri
- CSS Grid
- Flexbox
- Fetch API

## Krediler

- Karakter verileri ve görseller [Valorant API](https://valorant-api.com/)'den alınmıştır
- İkonlar [Font Awesome](https://fontawesome.com/)'dan alınmıştır
- Oyun Riot Games tarafından geliştirilmiştir

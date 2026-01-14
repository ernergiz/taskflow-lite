# 📝 TaskFlow Lite

TaskFlow Lite, sade ve odaklı bir yapılacaklar (To-Do) uygulamasıdır.  
Görevlerini ekleyebilir, tamamlayabilir, silebilir ve önem sırasına göre **sürükleyerek yeniden sıralayabilirsin**.

Bu proje eğitim ve kişisel kullanım amacıyla geliştirilmiştir.

---

## 🚀 Özellikler

- 📌 Görev ekleme
- ✅ Görev tamamlama (tamamlanma tarihi ile)
- 🗑️ Soft delete (Son Silinenler)
- ♻️ Silinen görevleri geri yükleme
- ❌ Kalıcı silme (onay kutusu ile)
- 🎯 Otomatik **Odak Görev** (ilk aktif görev)
- 📊 Görev ilerleme göstergesi
- 🖱️ Mouse ile sürükle–bırak sıralama (desktop)
- 💾 LocalStorage ile veri saklama
- 🔐 Basit login sistemi (frontend)

> ❗ Mobil sürükleme bilinçli olarak **devre dışı bırakılmıştır**.

---

## 🔐 Giriş Bilgileri

Uygulamaya giriş yapmak için:

- **E-posta:** `admin@test.com`
- **Şifre:** `123456`

---

## 🛠️ Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage
- Responsive Web Design

Herhangi bir framework veya kütüphane kullanılmamıştır.

---

## 📂 Proje Yapısı

taskflow-lite/
│
├── index.html # Ana görev sayfası
├── login.html # Giriş ekranı
├── deleted.html # Son silinen görevler
├── style.css # Stil dosyası
├── login.css # Login sayfasına ait stil dosyası
├── script.js # JavaScript dosyası
├── login.js # Login sayfasına ait JavaScript dosyası
├── README.md # Proje açıklaması


---

## 🧠 Kullanım İpuçları

- Görevler **üstten alta doğru önem sırasına** göre sıralanır
- En üstteki aktif görev, sağ panelde **Odak Görev** olarak gösterilir
- Görevleri **basılı tutup sürükleyerek** sırasını değiştirebilirsin (masaüstü)
- Hiç görev yoksa ekranda yönlendirici mesaj gösterilir

---

## ▶️ Projeyi Çalıştırma

1. Bu repoyu bilgisayarına klonla:
   ```bash
   git clone https://github.com/ernergiz/taskflow-lite.git
Proje klasörüne gir:

bash
Kodu kopyala
cd taskflow-lite
Tarayıcıda login.html dosyasını aç.

Not: Proje backend içermediği için ekstra kurulum gerekmez.

🎯 Projenin Amacı
Bu proje;

JavaScript pratiği yapmak

LocalStorage mantığını öğrenmek

To-Do uygulaması geliştirme deneyimi kazanmak

Responsive tasarım pratiği yapmak

GitHub portföyü oluşturmak

amacıyla geliştirilmiştir.

📌 Notlar

Proje tamamen frontend odaklıdır

Veriler tarayıcı LocalStorage’da tutulur

Sunucu veya veritabanı içermez


✨ Geliştirilebilir Özellikler
🌙 Dark / Light tema geçişi

⏰ Görev hatırlatıcı

🗑️ Belirli süreden sonra otomatik silme

👤 Çoklu kullanıcı desteği

👩‍💻 Geliştirici
Nergiz Er
Bilgisayar Programcılığı Öğrencisi

GitHub: https://github.com/ernergiz

LinkedIn: https://www.linkedin.com/in/nergizer

📜 Lisans
Bu proje eğitim amaçlıdır ve serbestçe kullanılabilir.
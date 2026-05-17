# Üniversite Kulüp ve Etkinlik Yönetim Sistemi

Bu proje, öğrencilerin kulüpleri keşfetmesini, etkinlikleri takip etmesini ve yönetmesini sağlayan tam yığın (full-stack) bir web uygulamasıdır.

## 🚀 Kullanılan Teknolojiler

### Frontend

- **React.js** (Vite ile oluşturulmuş)
- **Tailwind CSS** (Stil ve tasarım için)
- **React Router** (Sayfa yönlendirmeleri için)
- **Bağlam API (Context API)** (`AuthContext` ile kimlik doğrulama yönetimi)

### Backend

- **Node.js & Express.js** (API sunucusu muhtemelen `server.js` içerisinde)
- **Prisma ORM** (Veritabanı yönetimi ve şema tasarımı)
- Veritabanı (Prisma üzerinden yapılandırılan SQLite/PostgreSQL/MySQL vb.)

## 📂 Proje Yapısı

Proje temel olarak iki ana klasöre ayrılmıştır:

- `/frontend`: Kullanıcı arayüzünü (UI) içeren React uygulaması.
- `/backend`: API uç noktalarını, veritabanı bağlantılarını ve Prisma şemalarını içeren sunucu tarafı.

## 🛠️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1 önkoşullar

Bilgisayarınızda [Node.js](https://nodejs.org/)'in kurulu olduğundan emin olun.

### 2. Backend'i Ayağa Kaldırma

1. `backend` klasörüne gidin:
   ```bash
   cd backend
   ```
2. Gerekli bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Gerekli ortam değişkenlerini ayarlayın (bir `.env` dosyası oluşturarak veritabanı url'inizi `DATABASE_URL` olarak ekleyin).
4. Veritabanı tablolarını oluşturmak için Prisma'yı çalıştırın (Veya `npx prisma db push` / `npx prisma migrate dev`):
   ```bash
   npx prisma generate
   ```
5. Sunucuyu başlatın:
   ```bash
   npm start
   # veya
   node server.js
   ```

### 3. Frontend'i Ayağa Kaldırma

1. Yeni bir terminal açın ve `frontend` klasörüne gidin:
   ```bash
   cd frontend
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Uygulamayı geliştirme modunda başlatın:
   ```bash
   npm run dev
   ```

Uygulamanız terminalde belirtilen yerel adreste (genellikle `http://localhost:5173`) çalışmaya başlayacaktır.

## 🌟 Ana Özellikler (Mevcut Sayfalar)

- **Kullanıcı Kayıt / Giriş:** Yeni hesap oluşturma ve sisteme giriş yapabilme (`AuthContext` destekli).
- **Kulüpler:** Okuldaki mevcut kulüpleri görüntüleme (`ClubPage`) ve detaylı kulüp profili inceleme (`ClubProfilePage`).
- **Etkinlikler:** Yaklaşan etkinlikleri görme (`EventsPage`) ve etkinlik detaylarına ulaşma (`EventDetailPage`).
- **Profil:** Kullanıcıya ait özel profil sayfası (`ProfilePage`).

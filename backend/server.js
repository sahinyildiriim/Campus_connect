const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt"); // Şifre güvenliği için eklendi

// Ortam değişkenlerini yükle
dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Middlewares
app.use(cors());
app.use(express.json());

// --- AUTH ROUTES ---

// Kayıt Olma (Register)
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // E-posta kontrolü
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        error: "Bu e-posta adresi zaten kullanılıyor.",
      });
    }

    // Şifreyi hashle
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword, // Hashlenmiş şifreyi kaydet
        role: role || "student",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    res.status(201).json({
      message: "Kayıt başarılı",
      user,
      token: "dummy-token-" + user.id,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

// Giriş Yapma (Login)
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Kullanıcı kontrolü ve şifre doğrulama
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({
        error: "Email veya şifre hatalı.",
      });
    }

    // Şifreyi objeden çıkarıp geri kalanı gönder
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      message: "Giriş başarılı",
      user: userWithoutPassword,
      token: "dummy-token-" + user.id, // JWT entegrasyonu yapılana kadar
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

// --- USER & PROFILE ROUTES ---

// Profil Bilgilerini Getir (Kayıtlı Etkinlikler ve Kulüpler Dahil)
app.get("/api/users/:id/profile", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        participations: {
          include: {
            event: {
              include: {
                club: { select: { name: true } },
                category: { select: { name: true } },
              },
            },
          },
        },
        followedClubs: {
          include: {
            club: true,
          },
        },
      },
    });

    if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı." });
    res.json(user);
  } catch (error) {
    console.error("Fetch profile error:", error);
    res.status(500).json({ error: "Profil bilgileri getirilemedi." });
  }
});

// Profili Güncelle
app.put("/api/users/:id", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, email },
      select: { id: true, name: true, email: true, role: true },
    });
    res.json({ message: "Profil güncellendi.", user: updatedUser });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Profil güncellenemedi." });
  }
});

// --- CLUBS ROUTES ---

// Tüm Kulüpleri Getir
app.get("/api/clubs", async (req, res) => {
  try {
    const clubs = await prisma.club.findMany({
      include: {
        _count: {
          select: {
            followers: true,
            events: true,
          },
        },
      },
    });
    res.json(clubs);
  } catch (error) {
    console.error("Fetch clubs error:", error);
    res.status(500).json({ error: "Kulüpler getirilemedi." });
  }
});

// Tekil Kulüp Detayı
app.get("/api/clubs/:id", async (req, res) => {
  try {
    const club = await prisma.club.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        events: true,
        _count: { select: { followers: true } },
      },
    });
    if (!club) return res.status(404).json({ error: "Kulüp bulunamadı." });
    res.json(club);
  } catch (error) {
    console.error("Fetch club error:", error);
    res.status(500).json({ error: "Kulüp getirilemedi." });
  }
});

// Kulübü Takip Et
app.post("/api/clubs/:id/follow", async (req, res) => {
  try {
    const clubId = parseInt(req.params.id);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId gerekli." });
    }

    const existing = await prisma.clubFollower.findFirst({
      where: { clubId, userId },
    });

    if (existing) {
      return res.status(400).json({ error: "Zaten bu kulübe üyesiniz." });
    }

    await prisma.clubFollower.create({
      data: { clubId, userId },
    });

    res.json({ message: "Kulübe başarıyla Üye oldunuz." });
  } catch (error) {
    console.error("Follow club error:", error);
    res.status(500).json({ error: "Kulübe üye olunmadı." });
  }
});

// Kulübü Takibi Bırak
app.post("/api/clubs/:id/unfollow", async (req, res) => {
  try {
    const clubId = parseInt(req.params.id);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId gerekli." });
    }

    await prisma.clubFollower.deleteMany({
      where: { clubId, userId },
    });

    res.json({ message: "Kulüp üyeliği başarıyla bırakıldı." });
  } catch (error) {
    console.error("Unfollow club error:", error);
    res.status(500).json({ error: "Kulüp üyeliği bırakılamadı." });
  }
});

// --- EVENTS ROUTES ---

// Tüm Etkinlikleri Getir
app.get("/api/events", async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        club: { select: { id: true, name: true, imageUrl: true } },
        category: { select: { id: true, name: true } },
        _count: { select: { participants: true } },
      },
      orderBy: { eventDate: "asc" },
    });
    res.json(events);
  } catch (error) {
    console.error("Fetch events error:", error);
    res.status(500).json({ error: "Etkinlikler getirilemedi." });
  }
});

// Tekil Etkinlik Detayı
app.get("/api/events/:id", async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        club: {
          select: { id: true, name: true, contactEmail: true, imageUrl: true },
        },
        category: { select: { id: true, name: true } },
        _count: { select: { participants: true } },
      },
    });
    if (!event) return res.status(404).json({ error: "Etkinlik bulunamadı." });
    res.json(event);
  } catch (error) {
    console.error("Fetch event error:", error);
    res.status(500).json({ error: "Etkinlik getirilemedi." });
  }
});

// Etkinliğe Katıl
app.post("/api/events/:id/join", async (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const { userId } = req.body; // Gerçekte auth middleware'den alınmalı

    if (!userId) {
      return res.status(400).json({ error: "userId gerekli." });
    }

    // Katılım var mı kontrol et
    const existing = await prisma.eventParticipant.findFirst({
      where: { eventId, userId },
    });

    if (existing) {
      return res.status(400).json({ error: "Zaten bu etkinliğe katıldınız." });
    }

    await prisma.eventParticipant.create({
      data: { eventId, userId },
    });

    res.json({ message: "Etkinliğe başarıyla katıldınız." });
  } catch (error) {
    console.error("Join event error:", error);
    res.status(500).json({ error: "Etkinliğe katılım sağlanamadı." });
  }
});

// Etkinlikten Ayrıl
app.post("/api/events/:id/leave", async (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId gerekli." });
    }

    await prisma.eventParticipant.deleteMany({
      where: { eventId, userId },
    });

    res.json({ message: "Etkinlikten başarıyla ayrıldınız." });
  } catch (error) {
    console.error("Leave event error:", error);
    res.status(500).json({ error: "Etkinlikten ayrılma işlemi başarısız." });
  }
});

// Sağlık Kontrolü
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "CampusConnect API is running!" });
});

// Port ve Sunucu Başlatma
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

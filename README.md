# 200 Chat (React + Node/Express + Socket.IO)

Bu repo iki parçadan oluşur:

- `client/`: React + Vite
- `server/`: Node.js + Express + MongoDB + Socket.IO

## Kurulum

### 1) Backend (server)

```bash
cd server
npm install
```

`server/.env.example` dosyasını kopyalayıp `server/.env` oluştur:

- `MONGO_URI`: MongoDB bağlantı adresi
- `JWT_SECRET`: uzun ve rastgele bir secret (public repoda paylaşma)
- `CLIENT_ORIGIN`: frontend URL (local için `http://localhost:5173`)
- `PORT`: backend portu (varsayılan 5000)

Ardından çalıştır:

```bash
npm start
```

### 2) Frontend (client)

```bash
cd client
npm install
npm run dev
```

Frontend varsayılan olarak `http://localhost:5173` üzerinde açılır.

## Notlar

- Bu repo **public** olduğu için `.env` dosyaları repoya eklenmez. Gerekli örnek dosya: `server/.env.example`
- Frontend ve backend URL'leri şu an local geliştirme için `localhost` varsayıyor. Deploy edecekseniz:
  - CORS origin (`CLIENT_ORIGIN`) ve API base URL'lerini prod domainlerinize göre ayarlamanız gerekir.


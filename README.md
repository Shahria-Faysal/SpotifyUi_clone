# 🎵 Spotify UI Clone (React + Vite)

A clean and modern **Spotify UI clone** built using **React**, **Vite**, and **Tailwind CSS**.  
This project is **static**, featuring fixed playlists, fixed songs, and a functional audio player using local audio files.  
It focuses purely on **UI/UX**, layout structure, and component design.

---

## 🚀 Features

- 🎨 Fully responsive Spotify-like UI  
- 🧭 Sidebar navigation (Home, Search, Library)  
- 🎧 Playlist view with songs table  
- ▶️ Working audio player with play/pause/skip  
- 📀 Static song data (no API)  
- 🗂 Reusable components  
- ⚡ Fast development environment using **Vite**

---

## 🛠️ Tech Stack

- **React**
- **Vite**
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **HTML5 Audio API**

---

## 📁 Folder Structure

```
📦SpotifyUi_clone
 ┣ 📂public
 ┣ 📂src
 ┃ ┣ 📂assets
 ┃ ┣ 📂components
 ┃ ┣ 📂Context
 ┃ ┣ 📜App.jsx
 ┃ ┣ 📜index.css
 ┃ ┗ 📜main.jsx
 ┣ 📜.gitignore
 ┣ 📜eslint.config.js
 ┣ 📜index.html
 ┣ 📜package-lock.json
 ┣ 📜package.json
 ┣ 📜vite.config.js
```


---

## 📸 Screenshots

### Home Page
![Home Page](./screenshots/home.png)

### Playlist Page
![Playlist](./screenshots/playlist.png)


---

## 🏃 How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Shahria-Faysal/SpotifyUi_clone.git
cd SpotifyUi_clone
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the app in your browser:

```
http://localhost:5173/
```

---

## 📦 Production Build

```bash
npm run build
npm run preview
```

---

## 🎶 Audio Player Note
This project uses **local static audio files** from the `assets` folder.  
There is **no backend or Spotify API** — all songs and playlists are fixed manually.

---

## ✨ Future Improvements (Optional)

- Add dynamic playback state with context  
- Fetch real playlists via Spotify Web API  
- Add user authentication  
- Add volume control, shuffle & loop  
- Add animations and transitions

---

## 📝 License

This project is free to use and modify for learning purposes.

---

## 👤 Author

**Fardin FW**  
Built for practice and design replication using React + Vite.


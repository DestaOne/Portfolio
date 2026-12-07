// Foto, nama lengkap, dan deskripsi di bagian About.
export const ABOUT = {
  photo: "/images/about/desta.jpeg",
  // bagian foto yang dipertahankan saat dipotong: "kiri-kanan atas-bawah" (0% = paling atas)
  photoPosition: "50% 3%",
  name: "I Komang Desta",
  bio: [
    "I'm a Web Developer who learns best by building. I enjoy turning ideas into real, working things on the web and understanding how they run underneath.",
    "Most of what I know came from small projects that broke in but running. I'm looking for chances to keep growing and to build with good people.",
  ],
};

// Tiga kartu skill. Urutan menentukan tumpukan: pertama di depan, terakhir di belakang.
export const SKILLS = [
  { title: "Frontend", color: "#ffe500", tilt: "-rotate-1", items: ["HTML", "CSS", "JavaScript", "Next.js", "Tailwind CSS","WordPress"] },
  { title: "Backend", color: "#ff4fa3", tilt: "rotate-1", items: ["Node.js", "REST API", "MySQL", "Laravel", "PHP"] },
  { title: "Tools", color: "#b6ff3b", tilt: "-rotate-1", items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Wordpress"] },
];

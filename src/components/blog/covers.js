// Ảnh bìa dạng gradient cho bài blog (cùng phong cách thẻ khóa học)
const COVERS = {
  sky: 'bg-gradient-to-br from-sky-500 to-cyan-400',
  amber: 'bg-gradient-to-br from-amber-400 to-orange-500',
  emerald: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  violet: 'bg-gradient-to-br from-violet-500 to-fuchsia-500',
  rose: 'bg-gradient-to-br from-rose-500 to-orange-500',
  indigo: 'bg-gradient-to-br from-sky-500 to-indigo-500',
};

export const coverClass = (name) => COVERS[name] || COVERS.sky;

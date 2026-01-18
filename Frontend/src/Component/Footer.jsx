export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="absolute bottom-0 w-full text-center h-10">
      <p className="text-black font-bold"> "HARIKESH" Copyright ⓒ {year}</p>
    </footer>
  );
}

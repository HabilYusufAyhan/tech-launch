export default function Footer() {
  return (
    <footer className="bg-gray-800 p-4 fixed bottom-0 w-full">
      <div className="container mx-auto text-center text-gray-300">
        &copy; {new Date().getFullYear()} Tech Launch. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}

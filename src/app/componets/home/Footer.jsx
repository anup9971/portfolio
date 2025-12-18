export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-sm text-gray-600">
        
        <p className="font-semibold text-gray-900 mb-2">Perfect Global Consultancy</p>
        
        <p className="mb-2">&copy; {new Date().getFullYear()}</p>
        
        {/* <p>For reference and evaluation purposes only.</p> */}
        
      </div>
    </footer>
  );
}
